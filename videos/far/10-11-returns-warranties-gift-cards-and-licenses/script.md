---
number: 10.11
title: Returns, warranties, // gift cards, and licenses
subtitle: What do you still owe after the sale?
bear: coffee
voice: Gillian
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## The customer has paid, and you still owe (hook)

```screen
# When is a sale __@ti1=yellow not finished__?
cards h=260
- @h1 ![phone-return] A return ;; It __@h1+0.6 may come back__
- @h2 ![gift-card] A gift card ;; It __@h2+0.6 isn't used__ yet
- @h3 ![gym-weights] A joining fee ;; __@h3+1.4 Before__ any training
- @h4 ![uniform] A brand ;; Licensed __@h4+1 for years__
--- @sb
# What happens to money __@ti2 on a Starbucks card__?
logo starbucks
[left 38]
image hot-coffee 1:1 w=480
[right]
big @b1 Cards and rewards, fiscal 2026
list plain
- @b2 About __@b2+0.5 $15.1 billion__ went in
- @b3 At year-end, it still owed __@b3+1 $1.7 billion__
- @b4 Some of it __@b4+0.4* will never be spent__
small Starbucks' Form 10-K for fiscal 2026
```

This video is about sales that look done, but [ti1] the company isn't finished. [h1] The goods may come back. [h2] A gift card isn't used yet. [h3] Somebody pays to join a gym, and the training comes later. [h4] Or a brand is licensed for years. So how much is revenue today? [sb] Take Starbucks. When you put money [ti2] on its card, you haven't bought any coffee yet, so it isn't revenue. [b1] In its 2026 fiscal year, [b2] about $15.1 billion went in through cards and rewards. [b3] At the end of the year, Starbucks still owed $1.7 billion. [b4] And some of that will never be spent. [title] In this video, we'll find the revenue when [returns] goods can come back, [extras] a warranty or points come with a sale, [cards keep] a gift card isn't all used, [fees] a customer pays to join, and [licenses royalty] a patent or a brand is licensed.

## Some of the goods will come back (returns)

```screen
# Five of these __@ti1 will come back__
svg h=390
<many picture="speaker" count="100" across="20" x="0" y="10" size="60" step="77" gone="96 97 98 99 100" data-at="r2" />
text @r0 100 speakers at $200 each, and customers __@r0b can send them back__
eq @r3 Revenue: 95 × $200 = ((@r3+1.2 $19,000))
--- @j0
# The sale: __@ti2 a refund liability__
[left 40]
image speaker-back 1:1 w=500
[right]
journal The sale
- @j1 Dr Accounts receivable | 20,000
- @j2 Cr Sales revenue | 19,000
- @j3 Cr Refund liability | 1,000
--- @c0
# The cost: __@ti3 a right of return asset__
journal The cost, at $120 each
- @c1 Dr Cost of goods sold | 11,400
- @c2 Dr Right of return asset | 600
- @c3 Cr Inventory | 12,000
text @c1 95 speakers at $120: $11,400
text @c2b The other five: __@c2b+0.4 $600__
--- @c4
# Don't __@c4+0.3=yellow net the two__
buckets h=190
- @c4b ![cash] Refund liability
  - @c4b+0.3 $1,000, at __@c4b+1.4 the selling price__
- @c5 ![packages] Right of return asset
  - @c5+0.3 $600, at __@c5+1.4 cost__
text @c6 Two lines __@c6+0.7 on the balance sheet__, and not one
--- @nk
# Nike has __@nk+0.4 one of each__
logo nike
[left 38]
image sneakers 1:1 w=480
[right]
table May 31, 2026 | Amount
- @n1 Reserve for returns: a liability | ((@n1+0.9 $1.1 billion))
- @n2 Cost of goods expected back: an asset | ((@n2+2.2 $0.5 billion))
small Nike's Form 10-K for fiscal 2026
```

Polar Co. makes wireless speakers. [r0] It sells 100 of them for $200 each, and customers [r0b] can send them back for a refund. [r2] From experience, Polar expects that [ti1] five will come back. [r3] So its revenue is 95 times $200, or $19,000. [j0] What about the other $1,000? [j1] Customers owe the full $20,000. [j2] Only $19,000 is sales revenue. [j3] Polar expects to give the rest back, so it's [ti2] a refund liability. [c0] The cost splits the same way. Each speaker cost $120. [c1] Cost of goods sold is for 95 speakers, $11,400. [c2] The other five cost [c2b] $600. Polar expects to get them back, so that's an asset, called [ti3] a right of return asset. [c3] And all 100 speakers leave inventory. [c4] Don't net the two against each other. [c4b] The refund is a liability, at the selling price. [c5] The speakers that come back are an asset, at cost. [c6] So they're two lines on the balance sheet, and not one. [nk] Nike has one of each. In May 2026, [n1] it had a reserve of $1.1 billion for returns. [n2] And for the cost of the goods it expects back, it had an asset of about half a billion dollars.

## A warranty or points with the sale (extras)

```screen
# Is the warranty __@ti1 a second promise__?
buckets h=190
- @w1 ![warranty-fix] Standard: assurance-type
  - @w1b It only says // __@w1b+0.5 the speaker works__
  - @w2 __@w2+0.3=yellow No__: accrue its cost // at the sale
- @w3 ![calendar] Extended: service-type
  - @w3b Customers __@w3b+0.5 buy it separately__
  - @w4 __@w4+0.3 Yes__: spread its revenue // over the coverage
--- @m0
# It's __@ti2 earned month by month__
stack max=2400 50 warranties at $48, sold October 1: __@m0b $2,400__
- @m2 green 300 __@m2+1 $300__ ;; Year 1
- @m3 gray 1200 $1,200 ;; Year 2
- @m3+0.3 gray 900 $900 ;; Year 3
eq @m1 A month: $2,400 ÷ 24 = ((@m1+0.8=black $100))
text @m3+0.6 At December 31, Year 1, $2,100 is still __@m4 a contract liability__
--- @p0
# When are __@ti3 points__ a second promise?
[left 40]
image stamp-card 1:1 w=480
[right]
big @p1 When they give a material right
list plain
- @p2 A benefit that the customer // __@p2+0.8* wouldn't get without this sale__
- @p3 A discount that everybody gets // __@p3+0.6=yellow isn't one__
--- @q0
# Then __@ti4 split the price__
table A $400 sale, with points | Alone | Share | Revenue
- @q1 Speakers | $400 | @q3 80% | ((@q4 $320)) ;; now
- @q2 Points | 100 | @q3 20% | ((@q5=black $80)) ;; later
- (total) @q3 Total | $500 | 100% | $400
text @q6 The $80 waits until the points are __@q6+0.8 used or expire__
```

Now, is a warranty [ti1] a second promise? [w1] A standard warranty, called assurance-type, [w1b] only says that the speaker works. [w2] That's not a separate promise, so Polar accrues the expected cost at the sale. [w3] An extended warranty, called service-type, does more, [w3b] and customers buy it separately. [w4] That is a separate promise, so its revenue is spread over the coverage. [m0] Say that 50 customers each pay $48 for two years of it. [m0b] That's $2,400, and it's [ti2] earned month by month: [m1] $100 a month. [m2] If they buy it on October 1, Year 1 gets $300. [m3] The other $2,100 is still [m4] a contract liability. [p0] What about [ti3] points? [p1] They're a separate promise only if they give the customer a material right. [p2] That's a benefit the customer wouldn't get without this sale. [p3] If everybody gets the same discount, it isn't one. [q0] So say that a customer buys $400 of speakers and gets points. [q1] Alone, the speakers sell for $400. [q2] The points are worth $100, after leaving out the ones that will never be used. [ti4] Split the price [q3] in that proportion, 80 to 20. [q4] $320 is revenue now, [q5] and $80 is for later. [q6] It becomes revenue when the points are used, or when they expire.

## A gift card that isn't all used (cards)

```screen
# A gift card is __@ti1 money in advance__
[left 38]
image gift-card 1:1 w=460
[right]
journal Polar Co. sells gift cards
- @g1 Dr Cash | 50,000
- @g2 Cr Contract liability | 50,000
text @g3 __@g3+0.4=yellow No revenue__ yet: Polar Co. // still owes the speakers
--- @d0
# Some of it will __@ti2 never be used__
[left 38]
image card-drawer 1:1 w=480
[right]
big @d1 That part is called breakage
list plain
- @d2 Expected to be used: __@d2+1.6 $45,000__
- @d3 Expected breakage: __@d3+0.4 $5,000__
- @d4 On the day of the sale: __@d4+0.5=yellow not revenue yet__
--- @e0
# Breakage __@ti3 follows the cards that are used__
svg h=420
<text x="0" y="34" font-weight="500">Expected to be used: $45,000</text>
<g data-at="e1"><bar x="0" y="62" width="632" class="green" /><bar x="648" y="62" width="932" class="gray" /></g>
<text x="0" y="176" data-at="e1" hl="e1b">$18,000 used</text><text x="632" y="176" text-anchor="end" data-at="e2" hl="e2" font-weight="500">40%</text>
<text x="0" y="280" font-weight="500">Expected breakage: $5,000</text>
<g data-at="e3"><bar x="0" y="308" width="632" class="green" /><bar x="648" y="308" width="932" class="gray" /></g>
<text x="0" y="422" data-at="e3b" hl="e3b">$2,000 recognized</text><text x="632" y="422" text-anchor="end" data-at="e3" hl="e3" font-weight="500">40%</text>
eq @e4 Revenue: $18,000 + $2,000 = ((@e4+1.6 $20,000))
--- @x0
# What do you __@ti4 divide by__?
table $18,000 of cards used | Share | Breakage
- @x1 ÷ all the cards, $50,000 | 36% | __@x2=yellow $1,800__
- @x3 ÷ the cards that will be used, $45,000 | 40% | ((@x4 $2,000))
--- @y0
# What does Polar Co. __@y0+0.4 still owe__?
tacct Contract liability
- @y1 right Cards sold | 50,000
- @y2 left Cards used | 18,000
- @y3 left Breakage | 2,000
- @y4 right (total) Ending | ((@y4+0.5 30,000))
--- @yy
# What about __@ti5 next year__?
table | Used | Share of $45,000 | Breakage | Revenue
- @yy1 Year 1 | $18,000 | 40% | $2,000 | $20,000
- @yy2 Year 2 | ((@yy2+0.8=black 13,500)) | ((@yy3 30%)) | ((@yy4 1,500)) | ((@yy5 15,000))
text @yy6 The other 30% __@yy6+0.6 comes later__, with the last of the cards
```

Next, a gift card. It's [ti1] money in advance. [g1] Polar sells $50,000 of them, [g2] and all of it is a contract liability. [g3] There's no revenue, because Polar still owes the speakers. [d0] But some of that money will [ti2] never be used. Maybe the card is in a drawer. [d1] That part is called breakage. [d2] Of the $50,000, Polar expects customers to use $45,000. [d3] The other $5,000 is breakage. When is it revenue? [d4] Not on the day of the sale. [e0] Breakage [ti3] follows the cards that are used. [e1] This year, customers use [e1b] $18,000. [e2] That's 40% of what Polar expects them to use. So it recognizes [e3] 40% of the breakage, too, which is [e3b] $2,000. [e4] The revenue is $18,000 plus $2,000, or $20,000. [x0] The hard part is what to [ti4] divide by. [x1] If you divide by all the cards sold, you get 36%, [x2] and only $1,800. That's the common mistake. [x3] Divide by the cards that will be used, [x4] and it's $2,000. [y0] So what does Polar still owe? [y1] Start with $50,000. [y2] Take out what was used, [y3] and the breakage, [y4] and $30,000 is left. [yy] What about [ti5] next year? [yy1] So far, 40% is done. [yy2] In Year 2, customers use $13,500 more. [yy3] That's 30% of the $45,000, [yy4] so 30% of the breakage is $1,500, [yy5] and the revenue is $15,000. [yy6] The last 30% comes with the rest of the cards.

## Can you keep the unused money? (keep)

```screen
# Starbucks __@ti1 doesn't wait__
logo starbucks
[left 38]
image barista 1:1 w=500
[right]
big @s1 $222 million of breakage
list plain
- @s1b __@s1b+0.4 Revenue__, in fiscal 2026
- @s2 In proportion to __@s2+0.6 what customers use__
- @s3 "__@s3+0.8=line the majority of stored value cards__ // __@s3+2.4=line are redeemed within one year__"
small Starbucks' Form 10-K for fiscal 2026
--- @f0
# Does Polar Co. __@ti2 get to keep it__?
stairs
- @f1 Is it free of // state claims? | @f1+2.2 No > A liability, not revenue
- @f2 Does it expect // to keep some? | @f2+1.6 No > Wait until use is remote
- @f3 (end) Follow the // cards used
--- @v0
# The same $18,000 of cards, __@ti3 two answers__
table | Revenue | Still owed
- @v1 Polar Co. keeps the unused money | ((@v1+0.8=black $20,000)) | $30,000
- @v2 A state gets the unused money | ((@v2+2.4 $18,000)) | ((@v3 $32,000))
text @v3 Some of the $32,000 is owed __@v3+0.9 to the state__
```

Starbucks works the same way. [ti1] It doesn't wait for a card to expire. [s1] It recognized about $222 million of breakage [s1b] as revenue in fiscal 2026, [s2] in proportion to what customers do use. [s3] It says that historically, "the majority of stored value cards are redeemed within one year." [f0] But does Polar [ti2] get to keep the unused money? There are two questions. [f1] First, is it free of state claims? Some laws send unclaimed money to the state. Then it's a liability, and never revenue. [f2] Second, does Polar expect to keep some of it? If not, it waits until there's only a remote chance that the cards will be used. [f3] If both answers are yes, the breakage follows the cards that are used. [v0] So the same $18,000 of cards can have [ti3] two answers. [v1] If Polar keeps the unused money, the revenue is $20,000. [v2] If a state gets it, there's no breakage revenue, so it's $18,000. [v3] Then Polar still owes $32,000, and some of that is owed to the state.

## A fee for joining (fees)

```screen
# Is a joining fee __@ti1 revenue on day one__?
[left 40]
image gym-desk 1:1 w=500
[right]
big @a1 A form, and a new account
list plain
- @a2 Signing up usually gives // the customer __@a2+1.2=yellow nothing by itself__
- @a3 So the fee is __@a3+0.4* an advance__ // for what comes later
--- @pf
# Planet Fitness __@ti2 spreads its joining fee__
logo planet-fitness
[left 38]
image gym-weights 1:1 w=480
[right]
big @pf1 At the clubs that it owns
text @pf2 The fee becomes revenue // over the time that __@pf2b it expects // a member to stay__
text @pf3 That is __@pf3+0.5=line "generally two years"__
small Planet Fitness's Form 10-K for 2025
--- @u0
# Does a renewal cost __@ti3 the fee again__?
[left 38]
image signing 1:1 w=480
[right]
list
- @ua Yes ;; Spread it over __@ua+0.9 the contract__
- @ub No ;; Spread it over the time // that you __@ub+0.9 expect them to stay__
- @uc But only if skipping the fee // is __@uc+1 a material right__
--- @ud
# A __@ud+0.6 $600 setup fee__, and $100 a month
table Does a renewal cost the fee again? | Spread over | Fee | Month
- @u1 Yes: a one-year contract | 12 months | $50 | ((@u2 $150))
- @u3 No: customers stay two years | 24 months | $25 | ((@u4 $125))
```

A new customer often pays a fee to join, and can't get it back. Is that [ti1] revenue on day one? [a1] Somebody fills in a form, and opens an account. [a2] That usually gives the customer nothing by itself. [a3] So the fee is an advance for what comes later. [pf] Planet Fitness [ti2] spreads its fee. [pf1] At the clubs that it owns, [pf2] it recognizes the fee over the time that [pf2b] it expects a member to stay, [pf3] which is "generally two years." [u0] How do you know how long? Ask if a renewal costs [ti3] the fee again. [ua] If it does, spread the fee over the contract. [ub] If it doesn't, spread it over the time that you expect customers to stay, [uc] as long as skipping the fee is a material right, like the points. [ud] Say that Polar plays music in shops, for a $600 setup fee and $100 a month. [u1] If every one-year renewal costs the fee again, that's 12 months, at $50. [u2] So a month's revenue is $150. [u3] If renewals skip the fee, and customers stay two years, it's 24 months, at $25. [u4] Then a month is $125.

## A patent, or a brand (licenses)

```screen
# What does the customer __@ti1 get with a license__?
buckets h=190
- @l1 ![film-crew] Functional
  - @l1b Software, patents, films
  - @l2 It works __@l2+0.4 as it is__
  - @l3 Revenue __@l3+0.4 when they can use it__
- @l4 ![brand-cap] Symbolic
  - @l4b Brands, logos, franchises
  - @l5 You __@l5+0.3 keep supporting it__
  - @l6 Revenue __@l6+0.3 over the license__
--- @k0
# Two five-year licenses, at __@ti2 $50,000 each__
svg h=480
<rect x="0" y="400" width="700" height="3" style="fill:var(--text)" /><rect x="860" y="400" width="700" height="3" style="fill:var(--text)" />
<text x="0" y="36" font-weight="500" data-at="k1">The patent</text><g data-at="k1b"><column x="0" y="120" width="116" height="280" class="green" /><text x="0" y="98" hl="k1b">$50,000</text></g>
<text x="860" y="36" font-weight="500" data-at="k2">The brand name</text><g data-at="k2b"><column x="860" y="344" width="116" height="56" class="green" /><column x="1006" y="344" width="116" height="56" class="green" /><column x="1152" y="344" width="116" height="56" class="green" /><column x="1298" y="344" width="116" height="56" class="green" /><column x="1444" y="344" width="116" height="56" class="green" /><text x="860" y="322" hl="k2b">$10,000</text></g>
<text class="ax" x="58" y="456" text-anchor="middle">Year 1</text><text class="ax" x="204" y="456" text-anchor="middle">Year 2</text><text class="ax" x="350" y="456" text-anchor="middle">Year 3</text><text class="ax" x="496" y="456" text-anchor="middle">Year 4</text><text class="ax" x="642" y="456" text-anchor="middle">Year 5</text>
<text class="ax" x="918" y="456" text-anchor="middle">Year 1</text><text class="ax" x="1064" y="456" text-anchor="middle">Year 2</text><text class="ax" x="1210" y="456" text-anchor="middle">Year 3</text><text class="ax" x="1356" y="456" text-anchor="middle">Year 4</text><text class="ax" x="1502" y="456" text-anchor="middle">Year 5</text>
text @k3 Renewed early? That revenue waits until __@k3+3.2 the new term begins__
--- @di
# When is __@ti3 a film__ revenue for Disney?
logo disney
[left 38]
image projector 1:1 w=480
[right]
big @di1 A broadcaster pays a fixed fee
text @di2 Revenue "when the content is // __@di3=line available for use by the licensee__"
text @di4 The licensee is __@di4+0.6 the broadcaster__
small Disney's Form 10-K for fiscal 2026
```

A license lets somebody use what you've created. When is it revenue? It depends on what [ti1] the customer gets. [l1] Functional property is something like [l1b] software, a patent, or a film. [l2] It works as it is. [l3] So the revenue comes at once, when the customer can first use it. [l4] Symbolic property is [l4b] a brand, a logo, or a franchise. [l5] It has value because you keep supporting it. [l6] So the revenue is spread over the license. [k0] Say that Polar licenses a patent and its brand name for five years, at [ti2] $50,000 each. [k1] The patent is [k1b] $50,000 of revenue in Year 1, and nothing after that. [k2] The brand is [k2b] $10,000 a year. [k3] And if somebody renews a license early, that revenue waits until the new term begins. [di] What about [ti3] a film? [di1] When a broadcaster pays Disney a fixed fee to show one, [di2] Disney's report says it's revenue when the film is [di3] "available for use by the licensee." [di4] The licensee is the customer, so here, that's the broadcaster.

## A share of the customer's sales (royalty)

```screen
# Do you __@ti1 estimate a royalty__?
[left 40]
image toys 1:1 w=480
[right]
big @o1 __@o1+0.3=yellow No__, wait for the sale
list plain
- @o2 It's __@o2+0.6 a share of the customer's sales__
- @o3 That's different from a bonus
- @o4 If the license starts later, // __@o4+1.2 wait for that, too__
--- @t0
# The brand's revenue in __@ti2 Year 1__
bridge h=380 $
- @t1 (start) $50,000 ÷ 5 | 10000
- @t2 5% × $200,000 | +10000
- @t3 (total) Year 1 | ((@t3+0.5 20000))
text @t2b The customer sells $200,000 of goods __@t2c with the brand on them__
--- @z0
# What if the money comes __@ti3 in January__?
timeline pad=0 6..14
- @z0 year gray 6..12 Year 1
- @z0 year gray 12..14 Year 2
- @z1 span green 9..12 __@z1+0.5 $60,000 of sales__
- @z2 13 January 30 ;; The royalty is paid
eq @z3 5% × $60,000 = ((@z3+0.5 $3,000))
text @z4 Revenue in __@z4+0.2* Year 1__, and __@z5 a receivable__ until January
--- @gg
# What if some of it __@ti4 is guaranteed__?
[left 38]
image handshake 1:1 w=480
[right]
big @gg1 At least __@gg1b $25,000__ over the five years
list plain
- @gg2 That part is __@gg2b* a fixed fee__
- @gg3 A brand: __@gg3b $5,000 a year__
- @gg4 A patent: __@gg4b all at once__
- @gg5 Only the rest __@gg5b waits for the sales__
```

A license can also pay a royalty. [ti1] Do you estimate it? [o1] No, you wait for the sale, [o2] because a royalty is a share of what the customer sells. [o3] That's different from a bonus, which you do estimate. [o4] And if the license hasn't started yet, wait for that, too. [t0] So go back to the brand. What's the revenue in [ti2] Year 1? [t1] The fixed fee is $10,000. [t2b] The customer also sells $200,000 of goods [t2c] with the brand on them, and pays 5%. [t2] That's another $10,000. [t3] The total is $20,000. [z0] What if some of the money comes [ti3] in January? [z1] In the last three months of Year 1, the customer sells $60,000. [z2] It pays that royalty on January 30. [z3] The $3,000 is still revenue [z4] in Year 1, because that's when the sales happened. Until January, it's [z5] a receivable. [gg] One more twist. What if some of the royalty is [ti4] guaranteed? [gg1] Say that the customer promises to pay [gg1b] at least $25,000 of royalties over the five years, whatever it sells. [gg2] Then that part doesn't depend on sales. It's [gg2b] a fixed fee, so it follows the license. [gg3] For a brand, that's [gg3b] $5,000 a year. [gg4] For a patent, it's [gg4b] all at once. [gg5] Only what comes on top of that [gg5b] waits for the customer's sales.

## All of it on one screen (recap)

```screen
# What's __@ti1 revenue today__?
recap
- @y5 :undo-2: Goods can come back | @y5b What you __@y5b+0.5* expect to keep__
- @y6 :shield-check: Extended warranty | @y6b __@y6b+0.4* Over the coverage__
- @y7 :gift: Unused gift cards | @y7b __@y7b+0.4* As the others are used__
- @y8 :user-plus: A joining fee | @y8b __@y8b+0.4* Over the contract__, // or the time they stay
- @y9 :cog: A patent or a film | @y9b __@y9b+0.4* At once__
- @ya :award: A brand | @yb __@yb+0.4 Over the license__, plus royalties // as the customer sells
```

So [ti1] what's revenue today? [y5] When goods can come back, it's [y5b] what you expect to keep. [y6] For an extended warranty, spread it [y6b] over the coverage. [y7] For the unused part of gift cards, [y7b] go by how much the others are used. [y8] For a joining fee, use [y8b] the contract, or the time that customers stay. [y9] A patent or a film is revenue [y9b] at once. [ya] And a brand is revenue [yb] over the license, with royalties as the customer sells.

## Where to go next (outro)

[links] Whenever a customer pays, ask what you still owe, and the revenue is what's left. [next] In the next video, we'll follow two long-term contracts, year by year, and one of them will lose money.
