---
number: 4.2
title: Demand, elasticity, and the // business cycle for auditors
subtitle: Would you believe this forecast?
bear: balloons
links: Understanding the Entity and Its Environment: the chapter, practice questions, and a simulation
question: MCQ-AUD-00200
---

## Would you believe it? (hook)

```screen
# Bear will raise the price, and lose nobody
[left 42]
image shelf 4:3 ;; A camper in an outdoor shop holding the price tag of one tent, and looking over at a cheaper tent beside it
[right]
table  | Year 1 | Year 2 forecast
- @p Price | $200 | $220
- @u Tents | 10,000 | 10,000
- (total) @r Sales | $2,000,000 | $2,200,000
```

Bear Co. makes tents. Last year, it sold 10,000 of them, at $200 each. [p] This year, it wants to charge $220. [u] And it says that it'll still sell 10,000. [r] So its forecast has sales going up by 10%. Bear's bank is reading that forecast. And so are you, because you're Bear's auditor. Do you believe it? [title] In this video, we'll use a little economics to answer that. What happens to a client's numbers when a price changes, when people have less money, and when the whole economy turns?

## Along the curve (curve)

```screen
# At a higher price, fewer people buy
chart h=640 x=6..12 y=180..240:20 $ xt="6 6 thousand, 8 8 thousand, 10 10 thousand, 12 12 thousand" right=130
- @line line dark 6,240 12,180 dur=2 at=6.5,194 ;; What buyers do
- @d1 dot dark 10,200 at=10.15,203 ;; $200: 10,000 tents
- @fc dot dark 10,220 at=10.15,222 ;; Bear's forecast
- @d2 dot green 8,220 at=8.15,223 ;; $220: 8,000 tents
```

Every sales forecast is really a guess about this line. [line] It's called a demand curve, and it says how many tents people will buy at each price. [d1] At $200, they buy 10,000. That was last year. What does Bear think will happen at $220? [fc] It goes straight up, as if nobody would look at the price tag. [d2] But buyers move along the line. At $220, they buy 8,000. Nobody stopped liking tents. Some people bought a cheaper one, and some are going to use the old one for another summer.

## How strongly do they respond? (elastic)

```screen
# Price elasticity: how strongly do buyers respond?
eq @n 20% fewer tents | @d ÷ 10% higher price | @e **= 2**
table  | Tent | Repair kit
- Elasticity | @el1 2, elastic | @in1 0.5, inelastic
- @pr Price | +10% | +10%
- Tents or kits sold | @un1 -20% | @un2 -5%
- (total) @rv Sales | @rv1 -12% | @rv2 +4.5%
```

How far do they move? That's what price elasticity of demand tells you. [n] The number of tents went down by 20%. [d] The price went up by 10%. [e] Divide, and you get 2. You can ignore the minus sign. [el1] Anything over 1 is elastic, which means that buyers respond strongly. [in1] Under 1 is inelastic. Think of the little kit that you patch a tent with. If there's a hole in your tent, and it's going to rain, you'll pay an extra dollar. [pr] So raise both prices by 10%. [un1] The tents drop by 20%, [un2] and the kits by only 5%. [rv] And now look at the sales. [rv1] The tents bring in 12% less money, [rv2] and the kits bring in 4.5% more. The same price increase helps one product, and hurts the other.

## Challenge the forecast (forecast)

```screen
# We would expect $440,000 less
[left 64]
columns h=480 $
- @y1 Year 1 | 2,000,000
- @bf Bear says | 2,200,000
- @of green We expect | 1,760,000
[right]
note @ask Ask Bear ;; What happened the last time it raised a price?
note @wh Look in the warehouse ;; If it makes 10,000 tents, 2,000 will still be there
```

So let's go back to the forecast. [y1] Last year was $2,000,000. [bf] Bear says $2,200,000. [of] We'd say $220 times 8,000 tents, and that's $1,760,000. That's a long way from Bear's number. So what do you do with it? [ask] You ask. How did customers react the last time that it raised a price? Is there anything to show that they won't leave this time? [wh] And don't stop at sales. If Bear makes 10,000 tents, and sells 8,000, the rest will be sitting in the warehouse. They may be worth less than they cost.

## Now a price cut (try)

```screen
# Now Bear wants to cut the price by 5%
[left 58]
table tight  | Year 1 | New forecast
- @f1 Price | $200 | $190
- @f2 Tents sold | 10,000 | 10,000
- (total) @f3 Sales | $2,000,000 | $1,900,000
text @f4 The elasticity is still 2
[right]
countdown What do you expect?
--- @done
# A lower price can bring in more money
table  | Year 1 | Bear's forecast | What we expect
- Price | $200 | $190 | $190
- Tents sold | 10,000 | 10,000 | @g1 11,000
- (total) Sales | $2,000,000 | $1,900,000 | @g2 [g:$2,090,000]
text @g3 5% × 2 = 10% more tents
```

Now you try one. Bear thinks it over, and it goes the other way. [f1] It'll cut the price by 5%, to $190. [f2] It still says 10,000 tents, [f3] so now it expects sales to fall. [f4] It's the same tent, and the elasticity is still 2. What would you expect? [stop] Stop the video here, and work it out. [pause 8] [done] The price goes down by 5%. [g3] With an elasticity of 2, the number of tents goes up by twice that, 10%. [g1] So Bear sells 11,000, [g2] and at $190 each, that's $2,090,000. Sales go up, and not down. Bear made the same mistake both times. It changed the price, and forgot about the buyers.

## When people have less money (income)

```screen
# With less money, people buy less at every price
[left 62]
chart h=600 x=6..12 y=180..240:20 $ xt="6 6, 8 8, 10 10, 12 12 thousand" right=120
- line dark 6,240 12,180
- dot dark 10,200 at=10.15,203 ;; 10,000
- @sh line green 6,228 10.8,180 dur=2
- @q2 dot green 8.8,200 at=7.65,190 ;; 8,800
[right]
note @ie Income elasticity ;; Change in units ÷ change in income
eq @i1 4% | @i2 × 3 | @i3 **= 12%**
```

What if Bear leaves the price alone, but its customers have less money? [sh] Then the whole line moves to the left. People buy fewer tents at every price. [ie] How far it moves is the income elasticity. It's the change in the number sold, divided by the change in buyers' income. For Bear's tents, let's say it's 3. [i1] If incomes fall by 4%, [i2] tents fall by three times that, [i3] or 12%. [q2] So at $200, Bear sells 8,800. And it can only sell all 10,000 if it cuts the price.

## Read the sign (signs)

```screen
# Income elasticity tells you what kind of product it is
svg h=330
<path d="M0 150H1680" stroke="var(--text)" stroke-width="4" />
<path d="M560 134V166M980 134V166" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="560" y="214" text-anchor="middle">0</text><text class="ax" x="980" y="214" text-anchor="middle">1</text>
<text data-at="inf" x="280" y="96" text-anchor="middle" font-weight="500">Inferior</text><text data-at="inf" class="ax" x="280" y="214" text-anchor="middle">Store-brand groceries</text>
<text data-at="norm" x="770" y="96" text-anchor="middle" font-weight="500">Normal</text><text data-at="norm" class="ax" x="770" y="214" text-anchor="middle">Most products</text>
<circle data-at="lux" cx="1470" cy="150" r="14" fill="var(--green)" /><text data-at="lux" x="1330" y="96" text-anchor="middle" font-weight="500">Luxury</text><text data-at="lux" class="ax" x="1470" y="214" text-anchor="middle">Bear's tents: 3</text>
note @rec A recession can help an inferior good ;; And it hurts a luxury
--- @cross
# Another product's price matters, too
svg h=330
<path d="M0 150H1680" stroke="var(--text)" stroke-width="4" />
<path d="M840 134V166" stroke="var(--text)" stroke-width="4" />
<text class="ax" x="840" y="214" text-anchor="middle">0</text>
<text data-at="com" x="400" y="96" text-anchor="middle" font-weight="500">Complements</text><text data-at="com" class="ax" x="400" y="214" text-anchor="middle">Tents and sleeping bags</text>
<text data-at="sub" x="1280" y="96" text-anchor="middle" font-weight="500">Substitutes</text><text data-at="sub" class="ax" x="1280" y="214" text-anchor="middle">Bear's tent and a rival's</text>
note @bag Bear's own price increase may cost it sleeping bags ;; Look at that forecast, too
```

The sign tells you what kind of product you've got. [norm] If it's positive, people buy more as they earn more, and that's most things. They're called normal goods. [lux] Over 1, it's a luxury, and sales swing more than paychecks do. A $200 tent is one of those. [inf] If it's negative, people buy less as they earn more. That's an inferior good, like store-brand groceries. [rec] So a recession can be good for the company that makes them. [cross] And then there's cross-price elasticity. That's what happens to your sales when the price of something else changes. [sub] Say that a rival makes its tent cheaper. Your customers go over there. Its price went down, and so did your sales. They move the same way, so it's positive, and the two are substitutes. [com] Tents and sleeping bags are the opposite. People use them together, so if one costs more, they buy less of the other. That's negative, and they're complements. [bag] So if Bear raises the price of its tents, look at the forecast for its sleeping bags.

## The business cycle (cycle)

```screen
# Tent sales swing more than the economy does
svg h=470
<path data-at="eco" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000 1000" d="M0 284.5L18 283.1L36 281.2L54 278.8L72 276.0L91 272.8L109 269.2L127 265.3L145 261.1L163 256.6L181 251.9L199 247.1L218 242.2L236 237.2L254 232.3L272 227.4L290 222.7L308 218.1L326 213.8L344 209.7L362 206.0L381 202.6L399 199.7L417 197.2L435 195.1L453 193.5L471 192.4L489 191.7L508 191.6L526 192.0L544 192.8L562 194.1L580 195.8L598 197.9L616 200.3L634 203.1L652 206.2L671 209.5L689 213.0L707 216.6L725 220.2L743 223.9L761 227.6L779 231.1L798 234.5L816 237.7L834 240.7L852 243.3L870 245.6L888 247.6L906 249.1L924 250.1L942 250.8L961 250.9L979 250.5L997 249.7L1015 248.4L1033 246.5L1051 244.3L1069 241.5L1088 238.4L1106 234.9L1124 231.0L1142 226.8L1160 222.4L1178 217.7L1196 212.9L1214 208.0L1232 203.1L1251 198.1L1269 193.2L1287 188.5L1305 183.9L1323 179.5L1341 175.4L1359 171.6L1378 168.2L1396 165.2L1414 162.6L1432 160.4L1450 158.7" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" />
<path data-at="ten" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000 1000" d="M0 370.8L18 367.6L36 362.8L54 356.5L72 348.7L91 339.6L109 329.3L127 317.8L145 305.4L163 292.1L181 278.1L199 263.7L218 249.0L236 234.1L254 219.3L272 204.8L290 190.6L308 177.1L326 164.3L344 152.5L362 141.7L381 132.1L399 123.8L417 116.9L435 111.5L453 107.7L471 105.5L489 104.9L508 105.9L526 108.5L544 112.7L562 118.3L580 125.4L598 133.7L616 143.3L634 153.9L652 165.5L671 177.8L689 190.7L707 204.0L725 217.5L743 231.1L761 244.5L779 257.7L798 270.3L816 282.3L834 293.5L852 303.6L870 312.7L888 320.5L906 326.9L924 331.9L942 335.4L961 337.3L979 337.5L997 336.2L1015 333.3L1033 328.7L1051 322.7L1069 315.2L1088 306.3L1106 296.1L1124 284.9L1142 272.6L1160 259.4L1178 245.6L1196 231.2L1214 216.5L1232 201.7L1251 186.9L1269 172.3L1287 158.0L1305 144.4L1323 131.5L1341 119.4L1359 108.4L1378 98.6L1396 90.1L1414 83.0L1432 77.4L1450 73.3" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" />
<text data-at="eco" x="1474" y="172.72308447230984">Economy</text>
<text data-at="ten" x="1474" y="87.26409365891392">Tent sales</text>
<path data-at="pk" d="M480 208V404" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 9" /><circle data-at="pk" cx="480" cy="192.0" r="12" fill="var(--text)" /><path data-at="tr" d="M980 266V404" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 9" /><circle data-at="tr" cx="980" cy="250.5" r="12" fill="var(--text)" />
<text data-at="ex" x="230" y="456" text-anchor="middle" font-weight="500">Expansion</text><text data-at="pk" x="480" y="456" text-anchor="middle" font-weight="500">Peak</text><text data-at="rc" x="730" y="456" text-anchor="middle" font-weight="500">Recession</text><text data-at="tr" x="980" y="456" text-anchor="middle" font-weight="500">Trough</text><text data-at="ex2" x="1230" y="456" text-anchor="middle" font-weight="500">Expansion</text>
--- @look
# In a recession, look here first
table At Bear | What could go wrong
- @r1 Receivables | Shops cannot pay for last year's tents
- @r2 Inventory | Tents sell for less than they cost
- @r3 Factory | It earns too little, and may be impaired
- @r4 Bank loan | Bear breaks a covenant
- @r5 Bear itself | Can it stay in business?
```

Now put the whole economy on the screen. [eco] It goes up and down, and there are four phases. [ex] In an expansion, it grows, [pk] until it gets to a peak. [rc] Then it shrinks, and that's a recession, [tr] until it hits the bottom, which is called the trough. [ex2] After that, it starts to grow again. [ten] And because a tent is a luxury, Bear's sales go higher than the economy, and they fall farther. [look] So what does a recession mean for you? A lot of risks show up at once. [r1] The shops that owe Bear money may not pay. [r2] It may have to sell tents for less than they cost. [r3] The factory may be impaired. [r4] Bear may break a promise that it made to its bank. [r5] And in the worst case, you'll be asking if it can stay in business at all.

## What moves first? (indicators)

```screen
# Some numbers turn before the economy does
svg h=490
<path data-at="line" data-fx="draw" pathLength="1000" style="stroke-dasharray:1000 1000" d="M0 43.7L18 44.4L36 45.2L54 46.0L72 47.0L90 48.1L108 49.4L126 50.8L144 52.4L162 54.1L180 56.1L198 58.3L216 60.7L234 63.3L252 66.2L270 69.3L288 72.7L306 76.4L324 80.3L342 84.5L360 88.9L378 93.6L396 98.5L414 103.7L432 109.1L450 114.7L468 120.4L486 126.3L504 132.3L522 138.4L540 144.5L558 150.6L576 156.6L594 162.5L612 168.3L630 173.9L648 179.3L666 184.3L684 189.0L702 193.4L720 197.3L738 200.7L756 203.6L774 206.0L792 207.9L810 209.2L828 209.9L846 210.0L864 209.5L882 208.4L900 206.7L918 204.5L936 201.7L954 198.5L972 194.7L990 190.5L1008 185.9L1026 181.0L1044 175.7L1062 170.2L1080 164.5L1098 158.6L1116 152.6L1134 146.5L1152 140.4L1170 134.3L1188 128.3L1206 122.4L1224 116.6L1242 110.9L1260 105.5L1278 100.2L1296 95.2L1314 90.4L1332 85.9L1350 81.6L1368 77.6L1386 73.9L1404 70.4L1422 67.2L1440 64.3" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" />
<text data-at="line" x="1462" y="78.25930025545247">Economy</text>
<path data-at="lead" d="M330 100V286" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 9" /><circle data-at="lead" cx="330" cy="81.6" r="13" fill="var(--green)" /><text data-at="lead" x="330" y="336" text-anchor="middle" font-weight="500">Leading: before</text><text data-at="lead" class="ax" x="330" y="386" text-anchor="middle">New orders</text><text data-at="lead" class="ax" x="330" y="430" text-anchor="middle">Building permits</text><text data-at="lead" class="ax" x="330" y="474" text-anchor="middle">Stock prices</text>
<path data-at="co" d="M840 228V286" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 9" /><circle data-at="co" cx="840" cy="210.0" r="13" fill="var(--text)" /><text data-at="co" x="840" y="336" text-anchor="middle" font-weight="500">Coincident: with it</text><text data-at="co" class="ax" x="840" y="386" text-anchor="middle">GDP</text><text data-at="co" class="ax" x="840" y="430" text-anchor="middle">Personal income</text><text data-at="co" class="ax" x="840" y="474" text-anchor="middle">Payroll employment</text>
<path data-at="lag" d="M1330 104V286" stroke="var(--quiet)" stroke-width="3" stroke-dasharray="4 9" /><circle data-at="lag" cx="1330" cy="86.4" r="13" fill="var(--text)" /><text data-at="lag" x="1330" y="336" text-anchor="middle" font-weight="500">Lagging: after</text><text data-at="lag" class="ax" x="1330" y="386" text-anchor="middle">Unemployment rate</text><text data-at="lag" class="ax" x="1330" y="430" text-anchor="middle">Consumer prices</text><text data-at="lag" class="ax" x="1330" y="474" text-anchor="middle">Prime rate</text>
```

Bear will tell you that things will be better next year. How would you know? [line] You look at economic indicators, and the exam wants you to know which ones move first. [lead] Leading indicators turn before the economy does. Companies place orders, and builders get permits, before anybody does the work. [co] Coincident indicators move along with it, like {GDP|G D P}. [lag] And lagging indicators come later. Unemployment is the famous one. Companies wait until business is really better before they hire. So if you're testing a forecast, you want the ones that lead.

## Four questions for a forecast (recap)

```screen
# Ask what changed, and who it changes
recap
- @r1 The client's own price? | Price elasticity: over 1, or under?
- @r2 Its customers' income? | Income elasticity: over 1 for a luxury
- @r3 Another product's price? | Is it a substitute, or a complement?
- @r4 The whole economy? | Leading indicators move first
```

So the next time you get a forecast, ask what changed. [r1] If it's the client's own price, find the price elasticity. When it's over 1, a higher price brings in less money. [r2] If it's the customers' income, watch out for luxuries. [r3] If it's the price of something else, ask if people use it instead of your client's product, or together with it. [r4] And if it's the whole economy, look at the numbers that move first.

## Lumber (question)

Here's one from the book. Polar sells lumber, and its forecast counts on a recovery next year. The auditor wants an indicator that moves before the economy does. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one turns before the economy?
[left 50]
table Indicator | It moves
- (hl@a2) @a Building permits | Before
- @b GDP | With it
- @c Unemployment | After
- @d Consumer prices | After
[right]
answers
- @ok Building permits issued
- @x1 Gross domestic product ;; Moves with it
- @x2 The unemployment rate ;; Employers hire late
- @x3 The consumer price index ;; Lags, too
```

The auditor needs something that moves early. [a] Before anybody can build a house, they need a permit. [a2] So permits come first, and then the lumber, and then the house. [ok] And it's also about Polar's own customers, which makes it even better evidence. [b] {GDP|G D P} measures what the economy is doing right now, [x1] so it can tell you that a recovery has started, but not that one is coming. [c] Unemployment falls late, [x2] since companies wait to hire. [d] And consumer prices lag, too. [x3] They also don't say much about building.

## Where to go next (outro)

So before you believe a forecast, ask what the buyers will do. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation about a company in a changing economy. [next] In the next video, we'll go inside a company, read a page of facts about it, and turn them into risks. [date] See you there.
