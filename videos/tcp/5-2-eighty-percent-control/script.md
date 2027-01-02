---
number: 5.2
title: The 80% test, // and stock for services
subtitle: Whose shares do you count?
bear: pie
voice: Wren
spoken: shine
links: C Corporations: the chapter, its practice questions, and a simulation
---

## One more share (hook)

```screen
# __@ti1* Section 351__ comes with a test
[left 40]
image four-of-five-blocks 4:3 w=540
[right]
list plain
- @x1 You put property into a corporation, // and __@x1b take its stock__
- @x2 The tax on your gain __@x2b can wait__
- @x3 But the people who put in property // need __@x3b* at least 80%__ of the stock
--- @case
# Marisol brings land, and Otis __@ti2 brings his work__
cards h=250
- @m ![empty-lot] Marisol, __@m3 200 shares__ ;; Land worth __@m1 $200,000__ // that cost her __@m2 $60,000__
- @o ![tools-into-the-company] Otis, __@o2 50 shares__ ;; __@o1 The work__ that he did // to set up the company
--- @ask
# Then Otis asks for __@ti3 one more share__
[left 38]
image shares 1:1 w=440
[right]
table What the share would do | Amount
- @w What it is worth | ((@w1 $1,000))
- @h What Marisol would be taxed on | ((@h1=yellow $140,000))
```

[ti1] Section 351 is good news for somebody who starts a company. [x1] You put in property, and [x1b] you take stock for it, [x2] and the tax on your gain [x2b] can wait. [x3] But there's a test. The people who put in property need [x3b] at least 80% of the stock. So whose shares do you count? [case] [m] Here's Marisol again, with the same land. It's worth [m1] $200,000, and it cost her [m2] $60,000. She's giving it to Polar for [m3] 200 shares of stock. There's no cash this time, and no mortgage. [o] Otis will run the company. He isn't putting in any money, so he gets [o2] 50 shares for [ti2] [o1] the work that he's done to set it up. [ask] And then, the day before they sign, he asks for [ti3] one more share. [w] It's worth [w1] $1,000. What's the harm? [h] Well, that share would make Marisol pay tax on [h1] $140,000. [title] In this video, we'll see [count] whose shares count, and [fail] what that one share does. Then [group] a third person joins them, [later] and a year goes by, [token] and somebody tries to do her a favor. At the end, we'll look at [loss] property that has lost value, [cash] and at adding cash later on.

## Whose shares count? (count)

```screen
# When Marisol was __@ti0 the only owner__
[left 38]
image brown-portrait 1:1 w=420
[right]
list plain
- @g1 She had __@g1b 100%__ of Polar Inc. // right after the trade
- @g2 So she had control, // and her gain __@g2b could wait__
- @g3 Now there are __@g3b two owners__
--- @who
# The rule asks about __@ti1 everybody who puts in property__
cards h=250
- @a ![empty-lot] Land ;; Marisol's shares __@a1* count__
- @b ![cash] Cash ;; It is property, // so these shares __@b1 count, too__
- @c ![tools-into-the-company] Work ;; It isn't property, so // Otis's shares __@c1=yellow don't count__
--- @bar
# __@ti2 Exactly 80%__ is enough
svg h=300
<text x="0" y="40" style="font-size:1.22em">All of Polar Inc.'s shares, right after the trade</text>
<bar x="0" y="90" width="1250" lines="70" class="green" data-at="m" />
<g data-at="m+0.35"><text x="0" y="220" font-weight="500" hl="l2">Marisol: 80%</text><text class="ax" x="0" y="268" hl="m2">200 shares of 250</text></g>
<bar x="1280" y="90" width="300" lines="17" class="gray" data-at="o" />
<g data-at="o+0.35"><text x="1280" y="220" font-weight="500">Otis: 20%</text><text class="ax" x="1280" y="268">50 of 250</text></g>
<g data-at="l"><path d="M1265 74V166" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1265" y="56" text-anchor="middle">80%</text></g>
text @e The rule says __@e1 at least 80%__, so she passes
--- @cls
# With two kinds of stock, __@ti3 test each one__
table The people with property need | Share
- @v Of all the votes | ((@v1 80%))
- @k Of each kind with no vote | ((@k1 80%))
text @z If Otis has __@z1=yellow every share with no vote__, // Marisol fails, even with all of the votes
```

In the last video, Marisol was [ti0] the only owner. [g1] She had [g1b] 100% of Polar right after the trade. [g2] That's what the law calls control, so her gain [g2b] could wait. [g3] But now there are [g3b] two owners. [who] And the rule doesn't ask about one person. It asks about [ti1] everybody who puts in property. So who are they? [a] Marisol puts in land, so her shares [a1] count. [b] They'd count if she put in cash, too, because [b1] cash is property. [c] Otis puts in his work, and work isn't property. So his shares are part of the total, but [c1] they don't help her. [bar] Now add them up. [m] She has [m2] 200 shares out of 250, [o] and Otis has the other 50. [l] Now draw a line at 80%. She's [l2] right on it. Is [ti2] exactly 80% enough? Yes. [e] The rule says [e1] at least 80%. [cls] And what if there are two kinds of stock? Then [ti3] you test each one. [v] The people with property need [v1] 80% of the votes. [k] And if there's a kind of stock with no vote, they need [k1] 80% of those shares, too. [z] So if Otis had [z1] every share with no vote, she'd fail, even with all of the votes.

## What one share does (fail)

```screen
# One more share, and she is __@ti1=yellow under the line__
svg h=300
<text x="0" y="40" style="font-size:1.22em">With 51 shares for Otis</text>
<bar x="0" y="90" width="1246" lines="70" class="green" data-at="m1" />
<g data-at="m1+0.35"><text x="0" y="220" font-weight="500" hl="m2">Marisol: 79.7%</text><text class="ax" x="0" y="268">200 shares of 251</text></g>
<bar x="1276" y="90" width="304" lines="17" class="gray" />
<g><text x="1276" y="220" font-weight="500">Otis: 20.3%</text><text class="ax" x="1276" y="268">51 of 251</text></g>
<path d="M1265 74V166" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1265" y="56" text-anchor="middle">80%</text>
text @d She has __@d1 no control__, so the gain __@d2=yellow can't wait__
--- @res
# So what happens to __@ti2 each of them__?
table | Otis has 50 | Otis has 51
- @g Marisol is taxed on | $0 | @g1 ((@g2=yellow $140,000))
- @b The basis of her stock | $60,000 | @b1 ((@b2 $200,000))
- @i Otis is taxed on | @i1 ((@i1b $50,000)) | @i2 ((@i2b 51,000))
text @s Stock for work is __@s1* ordinary income__, // whether she passes or fails
```

Now give Otis his extra share. [m1] Marisol has 200 out of 251. That's [m2] 79.7%. You can hardly see the difference, but the tax law can. [ti1] She's under the line, so [d] she has [d1] no control, and the gain [d2] can't wait anymore. [res] So what happens to [ti2] each of them? [g] It's as if she'd sold the land. [g1] She's taxed on [g2] all $140,000, and nobody gave her any cash to pay for it. [b] The only good news is her stock. [b1] Its basis is [b2] $200,000 now, since the gain has been taxed. [i] And what about Otis? He got paid for his work, and he got paid in stock. [s] So he has [s1] ordinary income for what the stock is worth. [i1] That's [i1b] $50,000 if she passes, [i2] and it's [i2b] $51,000 if she doesn't.

## Reed joins in (group)

```screen
# Otis wants 60 shares, and she __@ti1=yellow isn't close__
svg h=300
<text x="0" y="40" style="font-size:1.22em">With 60 shares for Otis</text>
<bar x="0" y="90" width="1192" lines="67" class="green" data-at="a" />
<g data-at="a+0.35"><text x="0" y="220" font-weight="500" hl="a1">Marisol: 76.9%</text><text class="ax" x="0" y="268">200 shares of 260</text></g>
<bar x="1222" y="90" width="358" lines="20" class="gray" data-at="a2" />
<g data-at="a2+0.35"><text x="1222" y="220" font-weight="500">Otis: 23.1%</text><text class="ax" x="1222" y="268">60 of 260</text></g>
<path d="M1265 74V166" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1265" y="56" text-anchor="middle">80%</text>
--- @rd
# Then Reed puts in __@ti2 $100,000 of cash__
svg h=300
<text x="0" y="40" style="font-size:1.22em">With Reed's 100 shares</text>
<bar x="0" y="90" width="852" lines="48" class="green" data-at="b" />
<g data-at="b+0.35"><text x="0" y="220" font-weight="500" hl="p1">Marisol: 55.6%</text><text class="ax" x="0" y="268">200 shares of 360</text></g>
<bar x="882" y="90" width="410" lines="23" class="green" data-at="r" />
<g data-at="r+0.35"><text x="882" y="220" font-weight="500">Reed: 27.8%</text><text class="ax" x="882" y="268">100 of 360</text></g>
<bar x="1322" y="90" width="258" lines="15" class="gray" data-at="o3" />
<g data-at="o3+0.35"><text x="1322" y="220" font-weight="500">Otis: 16.7%</text><text class="ax" x="1322" y="268">60 of 360</text></g>
<path d="M1249 74V166" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1249" y="56" text-anchor="middle">80%</text>
text @t Marisol and Reed: 300 of 360 shares, or ((@t1 83%))
text @al __@al1* Nobody needs 80% alone__
```

Otis isn't done. [a2] Now he wants 60 shares. [a] That would leave Marisol with 200 out of 260, [a1] and that's only 76.9%. [ti1] She isn't close. Can they save this deal? [rd] Here's Reed. He puts in [ti2] $100,000 of cash, [r] and he gets 100 shares. Cash is property, so his shares count, [b] and you add them to hers. [t] The two of them have 300 out of 360. [t1] That's 83%, so they pass, and her gain can wait. [o3] Otis still has his 60 shares, and he's still taxed on them. But look at Marisol's part. It went down, [p1] to 55.6%. By herself, she's nowhere near the line, and it doesn't matter. [al] [al1] Nobody needs 80% alone.

## A year later (later)

```screen
# A year later, __@ti1 the test starts over__
[left 38]
image warehouse 1:1 w=450
[right]
list plain
- @w Marisol has a warehouse // worth __@w1 $140,000__
- @w2 She gives it to Polar Inc. // for __@w3 140 new shares__
- @w4 __@w5 Nobody else__ puts anything in
--- @cn
# Who puts in property __@ti2 this time__?
table | Shares | Do they count?
- @m Marisol | __@m0 200 + 140__ | @m1! __@m2 Yes, old and new__
- @r Reed | 100 | @r1! __@r2=yellow No, he puts in nothing__
- @o Otis | 60 | @o1! __@o2=yellow No, he puts in nothing__
- (total) @t All of the shares | ((@t0=black 500)) | @t1! 340 is only __@t2=yellow 68%__
--- @trp
# The trap: a company that is __@ti3 already running__
[left 42]
image shareholders 1:1 w=500
[right]
list plain
- @tr Old owners __@tr0=yellow don't count__ // just for being there
- @trb They count only by // __@tr1* putting something in, too__
```

The test comes back every time that somebody trades property for stock. [ti1] It starts over. Say that it's a year later. [w] Marisol has a warehouse that's worth [w1] $140,000, [w2] and she gives it to Polar for [w3] 140 new shares. [w4] [w5] Nobody else puts anything in. [cn] [m] So she has the 200 from before, [m0] and 140 more. [r] Reed has his 100, [o] and Otis has his 60. [t] That's [t0] 500 in all. Does her gain on the warehouse wait? Ask who puts in property [ti2] this time. [m1] Marisol does, so [m2] you count all of her shares, the old ones and the new ones. [r1] But Reed [r2] isn't in this deal. He was in the last one, and that doesn't help. [o1] Neither [o2] is Otis. [t1] So it's 340 out of 500, and that's [t2] 68%. She fails, and she's taxed on whatever gain is in that warehouse. [trp] This is the trap with a company that's [ti3] already running. [tr] The other owners' shares [tr0] don't count just because they're there. [trb] They count only if the owners [tr1] put something in, too.

## Is it only a favor? (token)

```screen
# Reed already has __@ti1 $100,000 of stock__
table If he puts in | Of his old stock | Does he count?
- @a ((@a0=black $1,000)) | @a1 ((@a1b=black 1%)) | @a2 __@a3=yellow No, it's only a favor__
- @b ((@b0 $10,000)) | @b1 ((@b1b 10%)) | @b2 __@b3 Yes, with all of his shares__
text @g The guideline is __@g1* at least 10%__ of the stock he has
--- @bar
# With Reed's $10,000, __@ti2 they pass__
svg h=300
<text x="0" y="40" style="font-size:1.22em">510 shares in all</text>
<bar x="0" y="90" width="1030" lines="58" class="green" data-at="c1" />
<g data-at="c1+0.35"><text x="0" y="220" font-weight="500" hl="c1+0.4">Marisol: 66.7%</text><text class="ax" x="0" y="268">340 of 510</text></g>
<bar x="1060" y="90" width="330" lines="19" class="green" data-at="c2" />
<g data-at="c2+0.35"><text x="1060" y="220" font-weight="500" hl="c2+0.4">Reed: 21.6%</text><text class="ax" x="1060" y="268">110 of 510</text></g>
<bar x="1420" y="90" width="160" lines="9" class="gray" data-at="c3" />
<g data-at="c3+0.35"><text x="1420" y="220" font-weight="500">Otis: 11.8%</text><text class="ax" x="1420" y="268">60 of 510</text></g>
<path d="M1249 74V166" stroke="var(--text)" stroke-width="5" stroke-dasharray="12 8" /><text x="1249" y="56" text-anchor="middle">80%</text>
text @c4 Together: 450 of 510 shares, or ((@c5 88%))
--- @sm
# And it has to be __@sm1 in the same deal__
cards h=260
- @sa ![warehouse] __@sa1 Today__ ;; Her warehouse and // Reed's $10,000: __@sa2* he counts__
- @sb ![calendar] __@sb1 A year later__ ;; Reed's $10,000, by itself: // __@sm2=yellow too late__ to help her
--- @ot
# Otis could have done __@ti3 the same__
[left 38]
image tools-into-the-company 1:1 w=450
[right]
table What Otis gets stock for | Amount
- @p His work | ((@p1=black $50,000))
- @q Cash that he adds | ((@q1 $5,000))
text @u That is 10%, so __@u1 all of his shares count__
text @y His work is __@y1 still taxed__
```

So could Reed do her a favor, and put something in at the same time? He could. But how much? He already has [ti1] $100,000 of stock. [a] Say that he puts in [a0] $1,000, and takes one share. [a1] That's [a1b] 1% of what he has. [a2] It isn't an investment. He's only doing it [a3] to get her past the test, and a small amount like that doesn't count. [g] The IRS has a guideline, and it's [g1] at least 10%. [b] So [b0] $10,000 will do, [b1] since that's [b1b] 10%. [b2] Now he's really in the deal, and [b3] all of his shares count, the old ones, too. [bar] Add it up again. [c1] Marisol has 340, [c2] and Reed has 110. [c3] Otis has his 60. [c4] [ti2] The two of them have 450 out of 510, [c5] or 88%. [sm] And it has to be [sm1] in the same deal. [sa] If Reed puts in his money [sa1] today, along with her warehouse, [sa2] he counts. [sb] But what if he waits, and puts it in [sb1] a year later, with nothing agreed to today? Then [sm2] it's too late to help her. [ot] And remember Otis, at the start? He could have done [ti3] the same. [p] He was getting [p1] $50,000 of stock for his work. [q] If he'd added [q1] $5,000 of cash, [u] that's 10%, so [u1] all of his shares would've counted. [y] He'd still be [y1] taxed on the stock for his work.

## Property that has lost value (loss)

```screen
# Now Marisol has a truck with __@ti1=yellow a loss in it__
[left 32]
image cheap-truck 4:3 w=400
[right]
table Worth $50,000, with a basis of $70,000 | The $20,000 loss
- @a She trades it for stock | @a1 __@a2 It waits in her stock__
- @b She sells it to Polar Inc. | @b1 __@b2=yellow She never deducts it__
- @c She sells it to a stranger | @c1 __@c2* She deducts it now__
text @d You can't deduct a loss on a sale to a company // if you own __@d1 more than half__ of it
--- @two
# So it depends on __@ti2 what is in the property__
cards h=250
- @y1 ![land-with-old-price] A gain ;; __@y1b* Pass the test__, // and let the tax wait
- @y2 ![cheap-truck] A loss ;; __@y2b* Sell it outside__, // and deduct it now
```

What about property that has lost value? [ti1] Say that Marisol has a truck. It's worth $50,000, and her basis is $70,000. [a] If she trades it for stock, and passes the test, [a1] the loss [a2] waits in her stock. She'd rather have it now. [b] So could she sell the truck to Polar, and deduct the loss? No. [d] When you own [d1] more than half of a company, [b1] you [b2] can't deduct a loss on a sale to it. [c] So what should she do? Sell the truck to a stranger, [c1] and [c2] deduct the $20,000 now. Then she can put the cash into Polar. [two] So it all depends on [ti2] what's in the property. [y1] If there's a gain, she wants to [y1b] pass the test, and let the tax wait. [y2] If there's a loss, she wants to [y2b] sell it to somebody outside, and deduct the loss now.

## Cash that comes in later (cash)

```screen
# Later, she adds __@ti1 $20,000 of cash__
[left 36]
image failed-store 1:1 w=430
[right]
list plain
- @n1 Cash has __@n1b no gain in it__
- @n2 But what if Polar Inc. __@n2b=yellow fails__?
- @n3 A capital loss: __@n3b $3,000 a year__, // with no gains to use it on
- @n4 An ordinary loss is __@n4b* much better__
--- @how
# What kind of loss __@ti2 would she have__?
table She adds the money, and takes | If Polar Inc. fails
- @a New shares | @a1 __@a2* An ordinary loss__
- @b Nothing for it | @b1 __@b2=yellow A capital loss__
- @c A note, as a lender | @c1 __@c2=yellow Usually a capital loss__
--- @lim
# The ordinary loss comes from __@ti3 Section 1244__
table What it asks | Limit
- @e Ordinary loss in a year | ((@e1 $50,000))
- @e0 On a joint return | ((@e2 $100,000))
- @f What the company has taken in for stock | ((@f1=black $1,000,000))
text @z So when you add money, __@z1* ask for shares__
```

One more thing. A year later, Polar needs money, and Marisol adds [ti1] $20,000 of cash. [n1] There's [n1b] no gain in cash, so there's nothing to tax. Does it matter how she adds it? [n2] It does if the company [n2b] fails. [n3] With no gains to use it on, a capital loss goes slowly, [n3b] $3,000 a year. [n4] An ordinary loss [n4b] is much better. [how] So which one [ti2] would she have? [a] If she takes new shares for her money, [a1] they can give her [a2] an ordinary loss. [b] If she just adds the money, and takes nothing for it, [b1] that part is [b2] a capital loss. [c] And if it's a loan, [c1] it's a capital loss, too, [c2] most of the time. [lim] The ordinary loss comes from [ti3] Section 1244. [e] It's good for [e1] up to $50,000 a year, [e0] or [e2] $100,000 on a joint return. [f] And it's for small companies, ones that have taken in [f1] no more than $1,000,000 for their stock. [z] So when you add money, [z1] ask for shares.

## The whole thing on one screen (recap)

```screen
# Go through the owners, __@ti1 one at a time__
recap
- @r1 :land-plot: Property in this deal | @r1b Their shares __@r1c* count, old and new__
- @r2 :hammer: Only work | @r2b Their shares __@r2c* don't count__
- @r3 :hand-heart: An old owner | @r3b Puts in __@r3c* at least 10%__
- @r4 :chart-pie: Together | @r4b __@r4c* 80% or more__, and the gain waits
- @r5 :circle-alert: Less than 80% | @r5b __@r5c* All of the gain__ is taxed
- @r6 :user-round: Paid in stock | @r6b Ordinary income, __@r6c* either way__
```

So here's how to work one of these. Go through the owners, [ti1] one at a time. [r1] If they put in property in this deal, [r1b] their shares count, [r1c] old and new. [r2] If all they put in is work, [r2b] leave out [r2c] their shares. [r3] If an old owner joins in, [r3b] go by [r3c] the 10%. [r4] Then add up what you have. [r4b] At [r4c] 80% or more, the gain waits. [r5] If it's less, [r5b] then [r5c] all of the gain is taxed. [r6] And if somebody was paid in stock, [r6b] they have ordinary income, [r6c] whatever the answer is.

## Where to go next (outro)

[links] So before Otis gets that extra share, somebody should count. [next] In the next video, a company has made some money, and we'll find out how much of it the tax law thinks it could pay out. It isn't its taxable income. [date] Make a guess before then.
