---
number: 3.3
title: Netting passive activities, // and the rental that // turns against you
subtitle: Which loss waits, and why your own rent cannot help it
bear: knitting
voice: Tegan
spoken: shine
links: At-risk and passive losses: the chapter, practice questions, and simulations
---

## A clever plan (hook)

```screen
# Vince has __@ti1 passive losses__ that he can't use
[left 42]
image print-shop 1:1 w=500
[right]
cap @vi This is Vince
text @h1 He runs __@h1b a print shop__, full time
text @h2 He also owns __@h2b its building__
big @h3 What if the shop __@h3b* pays him rent__?
--- @plan
# Could his rent __@ti2 soak up the losses__?
[left 62]
table Vince's plan for 2026 | Amount
- @w Passive losses that are stuck | __@wb $70,000__
- @r Rental income from his shop | __@rb (50,000)__
- (total) @l Still stuck, he hopes | ((@lb $20,000))
text @m There is __@mb=yellow* a rule__ that stops this plan
[right]
image rents-to-itself 1:1 w=390
```

[vi] This is Vince, and he has a plan. [ti1] He's stuck with some passive losses, and he has nothing to use them against. [h1] He also runs [h1b] a print shop, full time, [h2] and he owns [h2b] the building that it's in. [h3] So why not have the shop [h3b] pay him rent? [plan] The shop would deduct the rent, and he'd have rental income. In REG, you learned that rental income is usually passive. [w] So he has [wb] $70,000 of losses that are stuck. [r] The rent would bring in [rb] $50,000, [ti2] and that would use up most of them. [l] Only [lb] $20,000 would be left. It's such a good plan [m] that [mb] there's a rule written just to stop it. [title] In this video, you'll see [net] where that $70,000 comes from, and [split] which of his investments it belongs to. Then we'll see [rent] what the law does to the rent, and [oneway] how far that rule goes. And at the end, there's [house] a rental that does get some help.

## Three investments (net)

```screen
# He put money into __@ti1 three businesses__
[left 38]
image three-folders 1:1 w=450
[right]
list plain
- @a1 __@a1b A car wash__
- @a2 __@a2b Storage units__, as a limited partner
- @a3 __@a3b A brewery__
text @a4 Other people run them, so all three are __@a4b* passive__
text @a5 Both losses have got past __@a5b basis and at risk__
--- @pile
# All three go __@ti2 into one pile__
svg h=560
<path d="M0 180H1560" stroke="var(--text)" stroke-width="3" />
<g data-at="a"><column x="40" y="72" width="250" height="108" class="green" /><text x="165" y="52" text-anchor="middle" font-weight="500" hl="ab">$30,000</text><text class="ax" x="165" y="232" text-anchor="middle">Car wash</text></g>
<text class="ax" x="165" y="278" text-anchor="middle" data-at="cw!" data-fx="fade" hl="cwb">Not taxed</text>
<g data-at="b"><rect x="440" y="182" width="250" height="216" fill="var(--track)" /><rect x="440" y="398" width="250" height="5" fill="var(--quiet)" /><text class="ax" x="565" y="150" text-anchor="middle">Storage units</text><text x="565" y="456" text-anchor="middle" font-weight="500" hl="bb">-$60,000</text></g>
<g data-at="c"><rect x="840" y="182" width="250" height="144" fill="var(--track)" /><rect x="840" y="326" width="250" height="5" fill="var(--quiet)" /><text class="ax" x="965" y="150" text-anchor="middle">Brewery</text><text x="965" y="384" text-anchor="middle" font-weight="500" hl="cb">-$40,000</text></g>
<g data-at="n!"><rect x="1270" y="182" width="250" height="252" fill="var(--tint)" /><rect x="1270" y="434" width="250" height="5" fill="var(--green)" /><text x="1395" y="150" text-anchor="middle" font-weight="500">All together</text><text x="1395" y="492" text-anchor="middle" font-weight="500" ring="nb">-$70,000</text><text class="ax" x="1395" y="550" text-anchor="middle" data-at="wa" hl="wab*">Waits</text></g>
```

Vince put money into [ti1] three businesses. [a1] There's [a1b] a car wash. [a2] There are [a2b] some storage units, where he's a limited partner. [a3] And there's [a3b] a brewery. [a4] Other people run all three of them, so they're [a4b] passive for him. [a5] And the losses have already got past [a5b] the first two limits, basis and at risk. [pile] So how do you work out the limit when there are three businesses? You put them [ti2] all in one pile, and add them up. That's called netting. [a] In 2026, his share of the car wash is [ab] $30,000 of income. [b] His share of the storage units is [bb] a $60,000 loss. [c] And his share of the brewery is [cb] a $40,000 loss. [n] Put them together, and he's [nb] $70,000 below zero. [cw] So the car wash's income [cwb] isn't taxed this year, because the losses cover it. [wa] And the $70,000 waits. It [wab] can't touch what he earns at the print shop, because he works there, so that income isn't passive.

## Whose loss is it? (split)

```screen
# __@ti1 Which loss__ is waiting?
[left 60]
table Who lost the $100,000 | Loss | Share
- @p1 Storage units | __@p1b $60,000__ | __@p1c 60%__
- @p2 Brewery | __@p2b 40,000__ | __@p2c 40%__
- @p3 Car wash | __@p3b=yellow no loss__ | none
text @p4 When he sells one of them, // __@p4b* only that one's loss__ comes free
[right]
image signpost 1:1 w=380
--- @cut
# Each loss gets __@ti2 its share of the help__
svg h=520
<g data-at="s1"><text x="0" y="36" font-weight="500">Storage units: 60% of the $30,000</text></g>
<bar x="0" y="62" width="428" class="gray" data-at="s1" />
<bar x="450" y="62" width="1000" class="gray" data-at="s1" />
<bar x="0" y="62" width="428" class="green" data-at="s2!" />
<g data-at="s2+0.4"><text x="0" y="190" font-weight="500" hl="s2b">$18,000</text><text class="ax" x="0" y="234">Covered</text></g>
<g data-at="s3"><text x="454" y="190" font-weight="500" ring="s3b">$42,000</text><text class="ax" x="454" y="234">Waits</text></g>
<g data-at="s4"><text x="0" y="318" font-weight="500">Brewery: 40% of the $30,000</text></g>
<bar x="0" y="344" width="285" class="gray" data-at="s4" />
<bar x="307" y="344" width="667" class="gray" data-at="s4" />
<bar x="0" y="344" width="285" class="green" data-at="s5!" />
<g data-at="s5+0.4"><text x="0" y="472" font-weight="500" hl="s5b">$12,000</text><text class="ax" x="0" y="516">Covered</text></g>
<g data-at="s6"><text x="311" y="472" font-weight="500" ring="s6b">$28,000</text><text class="ax" x="311" y="516">Waits</text></g>
--- @fast
# The __@ti3 faster way__ gives the same answer
table What waits: $70,000 | Share | Its loss that waits
- @f1 Storage units | __@f1b 60%__ | __@f1c $42,000__
- @f2 Brewery | __@f2b 40%__ | __@f2c 28,000__
--- @ny
# Next year, both go __@ti4 back into the pile__
table __@y0 Say the car wash makes $35,000__ | Storage units | Brewery
- @y1 Loss from 2026 | __@y1b $42,000__ | __@y1c $28,000__
- @y2 Covered: 60% and 40% of $35,000 | __@y2b (21,000)__ | __@y2c (14,000)__
- (total) @y3 Still waiting | __@y3b $21,000__ | __@y3c $14,000__
text @y4 It can go on like this __@y4b* for as long as he owns them__
```

But [ti1] which loss is waiting? Is it the storage units, or the brewery? It matters. [p4] One day he'll sell one of them, and then [p4b] only that one's loss comes free. So the law splits it by the size of each loss. [p1] The storage units lost [p1b] $60,000 of the $100,000, [p1c] so their share is 60%. [p2] The brewery lost [p2b] the other $40,000, [p2c] so its share is 40%. [p3] The car wash [p3b] didn't lose anything, so it gets no part of what waits. [cut] Now [ti2] share out the help. [s1] The storage units get 60% of the car wash's $30,000. [s2] So [s2b] $18,000 of their loss is covered, [s3] and [s3b] $42,000 waits. [s4] The brewery gets 40%. [s5] That covers [s5b] $12,000, [s6] and [s6b] $28,000 waits. [fast] There's [ti3] a faster way, too. Start with the $70,000 that waits. [f1] [f1b] 60% of that is [f1c] $42,000, [f2] and [f2b] 40% is [f2c] $28,000. [ny] And then? Next year, each of these goes [ti4] back into the pile. Say that [y0] the car wash makes $35,000 in 2027, and the other two break even. [y1] The [y1b] $42,000 [y1c] and the $28,000 are this year's losses now. [y2] The storage units get 60% of the help, and that's [y2b] $21,000. [y2c] The brewery gets $14,000. [y3] So half of each loss has been used, [y3b] $21,000 waits for one, [y3c] and $14,000 for the other. [y4] And it can go on like this [y4b] for as long as he owns them.

## The rent from his shop (rent)

```screen
# Who is on __@ti1 both sides__ of this lease?
svg h=520
<picture name="print-shop" x="230" y="330" width="330" height="320" />
<text x="230" y="404" text-anchor="middle" font-weight="500">The print shop</text>
<text class="ax" x="230" y="452" text-anchor="middle" data-at="g1" hl="g1b">Vince runs it</text>
<arrow x="490" y="120" width="480" text="Rent" data-at="g2" />
<picture name="rents-to-itself" x="1230" y="330" width="330" height="320" />
<text x="1230" y="404" text-anchor="middle" font-weight="500">The building</text>
<text class="ax" x="1230" y="452" text-anchor="middle" data-at="g3" hl="g3b">Vince owns it</text>
<text data-at="g4" x="730" y="290" text-anchor="middle" font-weight="500" hl="g4b=yellow">He sets the rent</text>
--- @self
# This is __@ti2 the self-rental rule__
[left 64]
text @d1 He rents property to __@d1b a business__
text @d2 And he __@d2b materially participates__ in that business
big @d3 Then his net rental income __@d3b=yellow* isn't passive__
text @d4 It can be a corporation, a partnership, or just him
[right]
image law-scale 1:1 w=370
--- @sum
# So all __@ti3 $70,000 still waits__
table Passive in 2026 | Vince's plan | The law
- @t1 Car wash | $30,000 | $30,000
- @t2 Rent from his own shop | __@t2b 50,000__ | __@t2c=yellow 0__
- @t3 Storage units | (60,000) | (60,000)
- @t4 Brewery | (40,000) | (40,000)
- (total) @t5 Losses that wait | __@t5b ($20,000)__ | ((@t5c ($70,000)))
--- @wash
# Does the rent __@ti4 hurt__ him?
[left 62]
table The same rent | What happens to it
- @z1 In the shop | __@z1b It is deducted__
- @z2 On Vince's return | __@z2b It is income__
- (total) @z3 Together | __@z3b* It washes out__
text @z4 It does no harm, but it __@z4b=yellow* frees no passive loss__
[right]
image scale 1:1 w=380
```

Now, back to the plan. Who's on [ti1] both sides of this lease? [g1] [g1b] Vince runs the shop, [g2] and it pays the rent. [g3] And [g3b] Vince owns the building, so he gets the rent. [g4] That means that [g4b] he can set it as high as he likes. Whenever he had a loss to use, he could just make some passive income. So the law has [self] an answer to that. It's called [ti2] the self-rental rule. [d1] If you rent property to [d1b] a business, [d2] and you [d2b] materially participate in that business, [d3] then your net income from the rent [d3b] isn't passive. [d4] It doesn't matter if the business is a corporation, or a partnership, or just you. [sum] So let's see what that does to him. [t1] The car wash is still in the pile. [t2] In his plan, [t2b] the rent was, too. [t2c] By law, it isn't. [t3] The storage units [t4] and the brewery don't change. [t5] So he hoped for [t5b] $20,000. What he gets is [t5c] [ti3] the same $70,000, all of it still waiting. [wash] Does that mean that the rent [ti4] hurts him? Not really. [z1] The shop [z1b] deducts the rent, [z2] and he [z2b] reports the same rent as income. [z3] So together, [z3b] it washes out, and there can be good reasons to own the building himself. [z4] But it [z4b] doesn't free any passive loss.

## It only cuts one way (oneway)

```screen
# What if the shop's rent __@ti1 loses money__?
table Who rents the building | The year | The result is
- @o1 His own shop | It makes $50,000 | __@p1 Not passive__
- @o2 His own shop | It loses $10,000 | __@p2=yellow Still passive__
text @o3 He __@o3b=yellow* loses both ways__
--- @den
# What if __@ti2 a dentist__ rents it?
[left 40]
image dentist-chair 1:1 w=450
[right]
text @q1 Vince __@q1b doesn't work__ for the dentist
text @q2 So the $50,000 __@q2b is passive__
eq @q3 $70,000 | @q4 - $50,000 | @q5 = ((@q5+0.4 $20,000))
text @q6 Before you call rent passive, // __@q6b* look at the tenant__
```

How far does that rule go? Let's change the facts. [o1] His own shop rents the building, and he makes money on it. [p1] That's not passive. [o2] What if he [ti1] loses money on it, say $10,000, because of a new roof and repairs? You'd expect the rule to turn around, too. [p2] It doesn't. A loss is still an ordinary rental loss, so it's passive, and it goes into the pile. [o3] He [o3b] loses both ways. [den] Now say that [ti2] a dentist rents the building, for the same money. [q1] Vince [q1b] doesn't work for the dentist, so this isn't self-rental. [q2] The $50,000 [q2b] is passive. [q3] So it goes into the pile, against the $70,000. [q4] It covers $50,000 of his losses, [q5] and only $20,000 waits. It's the same building, and the same rent. So before you call any rent passive, [q6] [q6b] look at the tenant, and ask what the owner does there.

## A rental that gets help (house)

```screen
# Carmen __@ti1 helps to manage__ her rental house
[left 40]
image rental-house-repair 1:1 w=490
[right]
cap @ca This is Carmen
text @k1 She picks the tenants, and __@k1b sets the rent__
text @k2 That's called __@k2b* active participation__
cap @k3 She can use up to __@k3b $25,000__ // of the loss against any income
text @k4 It shrinks with __@k4b her income__, // before any passive losses
--- @ch
# The allowance is __@ti6=yellow gone at $150,000__
chart h=440 x=80..170 y=0..30000:10000 $ xt="100 $100, 114 $114, 150 $150" right=30
- line green 80,25000 100,25000 150,0 170,0
- @c1 note 82,26800 ;; $25,000
- @c3 note 127,16200 ;; 50 cents less for each dollar
- @c2 dot dark 114,18000 at=101,14500 ;; Carmen
small Modified adjusted gross income, in thousands
--- @fx
# How much can she take off __@ti2 her salary__?
[left 62]
table Carmen, who is single, in 2026 | Amount
- @f1 Loss on the house | __@f1b $40,000__
- @f2 Passive income from a partnership | __@f2b $12,000__
- @f3 Modified adjusted gross income | __@f3b $114,000__
[right]
image wallet 1:1 w=370
--- @one
# First, __@ti3 net the pile__
[left 62]
table Her loss | Amount
- @w1 The house | __@w1b $40,000__
- @w2 Covered by the partnership's income | __@w2b (12,000)__
- (total) @w3 What is left | ((@w3b $28,000))
[right]
image puzzle-fit 1:1 w=360
--- @alw
# Then work out __@ti4 her allowance__
table Her allowance | Amount
- @w4 The most it can be | __@w4b $25,000__
- @w5 Half of the $14,000 over $100,000 | __@w5b (7,000)__
- (total) @w6 Her allowance | ((@w6b $18,000))
--- @bar
# The __@ti5 $40,000__ goes three ways
stack max=40000 Her loss on the house
- @x1 gray 12000 __@x1b $12,000__ ;; Against passive income
- @x2 green 18000 __@x2b* $18,000__ ;; Off her salary
- @x3 (hatch) 10000 __@x3b $10,000__ ;; Waits
text @x4 The $12,000 comes off __@x4b the loss__, // __@x4c=yellow* never off the allowance__
--- @more
# What if __@ti7 her income__ were higher?
table Her income | Left after the pile | Off her salary | Waits
- $114,000 | $28,000 | $18,000 | $10,000
- @v1 __@v1b $140,000__ | $28,000 | $5,000 | __@v1c $23,000__
- @v2 __@v2b $160,000__ | $28,000 | $0 | __@v2c=yellow* $28,000__
```

I said that there's a rental that gets some help. [ca] Carmen owns one. [k1] It's a house, and she picks the tenants, and [k1b] sets the rent. [ti1] She doesn't have to do the repairs herself. [k2] Just making those decisions is called [k2b] active participation, and it's much easier than material participation. [k3] She has an allowance. She can take up to [k3b] $25,000 of the rental's loss off any income that she has. [k4] But it shrinks as [k4b] her income goes up. [ch] It's measured by modified adjusted gross income, which is her income before any passive losses. [c1] Up to $100,000, she gets the whole $25,000. After that, [c3] she loses 50 cents for each dollar more, [ti6] and at $150,000, it's gone. [c2] We'll see that Carmen is here, at $114,000. [fx] You learned that part in REG. What's new in TCP is the pile, so which one comes first? Here are her numbers. [f1] The house loses [f1b] $40,000. [f2] She also has [f2b] $12,000 of passive income, from a partnership. [f3] And her modified adjusted gross income is [f3b] $114,000. So how much can she take off [ti2] her salary? [one] The pile [ti3] comes first. [w1] There's the [w1b] $40,000, [w2] and the partnership's income covers [w2b] $12,000 of it. [w3] So [w3b] $28,000 is left. [alw] Only then do you look at [ti4] the allowance. [w4] It's [w4b] $25,000 at most, [w5] and she loses half of whatever she has over $100,000. She's $14,000 over, so that's [w5b] $7,000. [w6] Her allowance is [w6b] $18,000. [bar] So [ti5] her loss goes three ways. [x1] [x1b] $12,000 went against her passive income. [x2] [x2b] $18,000 comes off her salary. [x3] And [x3b] $10,000 waits. [x4] Be careful with the $12,000. It comes off [x4b] the loss. If you take it [x4c] off the allowance, you get $6,000, and that's wrong. [more] What if [ti7] her income were higher? It's the same house, and the same $28,000 is left. [v1] At [v1b] $140,000, her allowance is only $5,000, [v1c] so $23,000 waits. [v2] At [v2b] $160,000, there's no allowance, [v2c] and all $28,000 waits.

## Who gets no allowance (who)

```screen
# Some owners get __@ti1=yellow no allowance at all__
list
- @n1 __@n1b A limited partner__ ;; Even with a large share
- @n2 Anybody who owns __@n2b less than 10%__ ;; However much they help
- @n3 Anybody with __@n3b $150,000__ of income or more ;; Because half of $50,000 is the whole $25,000
- @n4 A married person who __@n4b files separately__ ;; Unless they lived apart all year: then it's half
```

And some owners get [ti1] no allowance at all. [n1] [n1b] A limited partner doesn't, even with a large share. So Vince could never use it for the storage units. [n2] Anybody who owns [n2b] less than 10% doesn't, however much they help. [n3] By [n3b] $150,000 of income, it's gone for everybody. [n4] And a married person who [n4b] files separately usually gets nothing. If they lived apart all year, they get half.

## Four steps (recap)

```screen
# __@ti1 Net the pile__, then split what is left
recap
- @r1 :store: Look at the tenant | @r1b Net rent from your own business __@r1c=yellow* stays out__
- @r2 :layers: Net everything passive | @r2b __@r2c* Income__ covers losses
- @r3 :house: Use the allowance, if any | @r3b On __@r3c* what is left__
- @r4 :chart-pie: Split the rest | @r4b By __@r4c* the size of each loss__
```

So here's [ti1] the order. [r1] First, look at who's renting. [r1b] Net rent from your own business [r1c] stays out of the pile. [r2] Then net everything that's passive, [r2b] so [r2c] the income covers the losses. [r3] If there's a rental that the owner helps to manage, use the allowance, [r3b] on [r3c] what's left. [r4] And split the rest [r4b] by [r4c] the size of each loss. An activity that made money never gets a share.

## Where to go next (outro)

[links] So the next time a rental looks like an easy way out, ask who the tenant is. [next] In the next video, somebody has already done all of this for you, and they've done some of it wrong. We'll check a return through all four limits, and see what's left at the end.
