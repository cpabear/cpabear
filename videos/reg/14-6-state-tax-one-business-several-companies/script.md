---
number: 14.6
title: State tax: one business, // several companies
subtitle: Combined reporting, state taxable income, and pass-through entity tax
bear: bicycle
voice: Boyd
spoken: shine
links: State and Local Taxation: the chapter, its practice questions, and a simulation
---

## Two companies, one business (hook)

```screen
# Two companies, and __@ti1* one business__
svg h=590
<g data-at="h1"><picture name="chair-factory" x="340" y="390" width="440" height="380" /><text x="340" y="468" text-anchor="middle" font-weight="500">Grizzly Manufacturing Inc.</text><text class="ax" x="340" y="520" text-anchor="middle" hl="h1b">State M: it makes the chairs</text></g>
<road y="230" from="610" to="960" data-at="h2" />
<g data-at="h2"><picture name="chair-shop" x="1240" y="390" width="440" height="380" /><text x="1240" y="468" text-anchor="middle" font-weight="500">Grizzly Sales Inc.</text><text class="ax" x="1240" y="520" text-anchor="middle" hl="h2b">State N: it sells them</text></g>
--- @pr
# Most of the profit is __@ti2=yellow in State N__
stack max=2000000 Grizzly Manufacturing Inc., in State M
- @p1 green 250000 __@p1b $250,000__
stack max=2000000 Grizzly Sales Inc., in State N
- @p2 gray 1750000 __@p2b $1,750,000__
text @p3 State N has __@p3b=yellow no income tax__
```

One business can be split into several companies, and a state may still tax them [ti1] as one. [h1] Say that Grizzly Manufacturing makes chairs at a factory in [h1b] State M. [h2] It sells all of them to its sister company, Grizzly Sales, in [h2b] State N, and Grizzly Sales sells them to the customers. [pr] This year, the two companies made $2 million. [p1] But only [p1b] $250,000 of that is on Grizzly Manufacturing's books. [p2] The other [p2b] $1,750,000 is on its sister's books, [ti2] in State N, [p3] and State N has [p3b] no income tax. So is that small part all that State M can tax? [title] In this video, we'll see [unit] what makes two companies one business, [comb] and how a state can tax them as one. Then we'll go through [steps] the five steps to a state's taxable income. [ptet] And last, we'll see why a partnership or an S corporation may want to pay its owners' state tax.

## What makes them one business (unit)

```screen
# A __@ti1* unitary business__
[left 38]
image company-behind-company 1:1 w=490
[right]
big Several companies // that __@a0 work as one__
list plain
- @a1 __@a1b The same owner__ controls them all, // usually with more than half of each
- @a2 They __@a2b work together__, // and depend on each other
--- @sig
# Three signs that they __@ti2 work together__
cards h=250
- @s1 ![chair-factory] One needs the other ;; One makes the chairs, // and one sells them
- @s2 ![boss] The same people decide ;; One head office // runs both
- @s3 ![materials-labor-overhead] They share the costs ;; They buy supplies // together
--- @ben
# Owning shares __@ti3=yellow is not enough__
[left 38]
image depletion-mine-fleet 1:1 w=500
[right]
big Bendix made parts // for cars and airplanes
list plain
- @b2 It bought 20.6% of __@b2b a mining company__
- @b3 It sold the shares in 1981. // Its gain: __@b3b $211.5 million__
--- @nj
# So New Jersey __@b4b* could not tax a share__
[left 38]
image judge 1:1 w=480
[right]
list plain
- @b4 Bendix worked in New Jersey, and // the state __@b4a wanted a part__ of the gain
- @b5 But the two companies had __@b5b=yellow nothing to do // with each other's business__
small Allied-Signal v. Director, Division of Taxation, U.S. Supreme Court, 1992
```

Two companies like these are called [ti1] a unitary business. That means several companies that [a0] work as one. It takes two things. [a1] First, [a1b] the same owner controls them all, which usually means more than half of each one. [a2] Second, they [a2b] work together, and they depend on each other. [sig] How can you tell that they [ti2] work together? [s1] One needs the other, as when one makes the chairs, and one sells them. [s2] The same people decide, so one head office runs both. [s3] And they share the costs, like buying their supplies together. [ben] Just owning some shares [ti3] isn't enough. Bendix made parts for cars and airplanes, [b2] and it bought 20.6% of [b2b] a mining company. [b3] In 1981, it sold the shares, and its gain was [b3b] $211.5 million. [nj] [b4] Bendix also worked in New Jersey, and the state [b4a] wanted to tax a part of that gain. [b5] But the two companies had [b5b] nothing to do with each other's business. So in 1992, the Supreme Court said that New Jersey [b4b] couldn't tax a share.

## How a state taxes them as one (comb)

```screen
# Why is so little of the profit __@ti0 in State M__?
table One chair | Costs it | Sells it for | Its profit
- @z1 Grizzly Manufacturing Inc. | __@z1a $35__ | __@z1b $40__ | __@z1c=yellow* $5__
- @z2 Grizzly Sales Inc. | __@z2a $40__ | __@z2b $75__ | __@z2c* $35__
text @z3 The two sisters choose __@z3b the $40__ between themselves
--- @sep
# One at a time, State M gets __@ti1=yellow very little__
[left 38]
image tax-return 1:1 w=470
[right]
big In some states, each company // files __@c0 on its own__
list plain
- @c1 State M taxes the factory's company: // __@c1b $250,000__
- @c2 The other only __@c2b ships chairs there__, // so it may owe State M __@c2c=yellow nothing__
--- @tog
# With __@ti2* combined reporting__, it starts from all of it
[left 38]
image one-return-many-companies 1:1 w=490
[right]
eq @d1 $250,000 + $1,750,000 | @d2 = ((@d2b $2,000,000))
list plain
- @d3 State M cannot tax __@d3b=yellow the whole $2,000,000__
- @d4 It taxes __@d4b* its share__ of it
--- @ic
# Their sales to each other __@ti3=yellow do not count__
svg h=560
<g data-at="e1"><picture name="chair-factory" x="220" y="380" width="360" height="320" /><text x="220" y="456" text-anchor="middle" font-weight="500">Grizzly Manufacturing Inc.</text></g>
<road y="220" from="430" to="600" data-at="e2" />
<g data-at="e2"><text class="ax" x="515" y="300" text-anchor="middle" hl="e2b=yellow">Left out</text></g>
<g data-at="e2"><picture name="chair-shop" x="800" y="380" width="360" height="320" /><text x="800" y="456" text-anchor="middle" font-weight="500">Grizzly Sales Inc.</text></g>
<road y="220" from="1010" to="1180" data-at="e3" />
<g data-at="e3"><text class="ax" x="1095" y="300" text-anchor="middle" hl="e3b">Counts</text></g>
<g data-at="e3"><picture name="waiting-line" x="1380" y="380" width="360" height="320" /><text x="1380" y="456" text-anchor="middle" font-weight="500">The customers</text></g>
--- @fac
# Use the factors of __@ti4* the whole group__
table Of everything that both companies have | In State M
- @f1 Property | __@f1b 60%__
- @f2 Payroll | __@f2b 40%__
- @f3 Sales to customers | __@f3b 30%__
text @f4 State M __@f4b counts sales twice__
--- @avg
# State M's share is __@ti5* 40%__
eq @g1 60% + 40% + 30% + 30% | @g2 = ((@g2b=black 160%))
eq @g3 160% ÷ 4 | @g4 = ((@g4b=black 40%))
eq @g5 $2,000,000 × 40% | @g6 = ((@g6b* $800,000))
--- @cmp
# State M taxes __@ti6 more than three times as much__
columns h=350 $
- (legend) green Income that State M can tax
- @k1 Each on // its own | ((@k1b=black 250000))
- @k2 Combined | ((@k2b* 800000))
text @k3 If one of them had a loss, it could tax __@k3b=yellow less__
--- @con
# It is not __@ti7 a consolidated return__
table | Federal // consolidated return | State // combined report
- @l1 How much is owned? | __@l1b At least 80%__ | __@l1c Usually more than half__
- @l2 Do they work together? | __@l2b=yellow* They do not have to__ | __@l2c* They have to__
```

Why is so little of the profit [ti0] in State M? Look at one chair. [z1] It costs Grizzly Manufacturing [z1a] $35 to make, and it sells the chair to its sister for [z1b] $40. So its profit is only [z1c] $5. [z2] For Grizzly Sales, the chair costs [z2a] $40, and a customer pays [z2b] $75, so its profit is [z2c] $35. [z3] The two sisters chose [z3b] that $40 themselves, and it puts most of the profit where there's no tax. [sep] In some states, each company files [c0] on its own. [c1] Then State M taxes Grizzly Manufacturing, on its [c1b] $250,000. [c2] Its sister has no people and no property there. It only [c2b] ships chairs into the state, so it may owe State M [c2c] nothing. That's [ti1] very little, for the state where every chair is made. [tog] But many states use [ti2] combined reporting. They treat the two companies as one. [d1] So you add the two incomes, [d2] and you start from [d2b] $2 million. [d3] State M can't tax [d3b] the whole $2 million. [d4] It can only tax [d4b] its share. [ic] Before we find that share, there's one thing to leave out. [e1] Grizzly Manufacturing [e2] sells its chairs to its sister. Inside one business, that's like moving them from one room to another, so [e2b] [ti3] leave it out. [e3] Only the sale to the customers [e3b] counts. [fac] Now, the share. Use the factors of [ti4] the whole group, and not just one company. [f1] State M has [f1b] 60% of the group's property, [f2] [f2b] 40% of its payroll, [f3] and [f3b] 30% of its sales. [f4] And State M [f4b] counts sales twice. [avg] [g1] So add 60, 40, 30, and 30 again, [g2] and you get [g2b] 160. [g3] Divide by four, [g4] and State M's share is [g4b] [ti5] 40%. [g5] 40% of $2 million [g6] is [g6b] $800,000. [cmp] So look at what combined reporting did. [k1] On its own return, the factory's company had [k1b] $250,000. [k2] Combined, State M can tax [k2b] $800,000. That's [ti6] more than three times as much. [k3] It can go the other way, too. If one of the companies had a loss, State M could end up with [k3b] less. [con] Don't mix this up with [ti7] a consolidated return, which is federal. [l1] For that one, a parent has to own [l1b] at least 80% of each company. For a combined report, it's [l1c] usually more than half. [l2] The companies on a consolidated return [l2b] don't have to work together. Here, [l2c] they do.

## Five steps to a state's taxable income (steps)

```screen
# From federal income to __@ti1 state income__
list numbers
- @m1 Start with __@m1b federal taxable income__
- @m2 Make __@m2b the state's changes__
- @m3 Take out __@m3b nonbusiness income__
- @m4 __@m4b Apportion__ what is left
- @m5 Add __@m5b this state's__ nonbusiness income
--- @mod
# Steps 1 and 2: __@ti2 three changes__
table On the federal return | In State M
- @o1 State income tax __@o1b was deducted__ | __@o1c* Add it back__
- @o2 Other states' bond interest __@o2b was left out__ | __@o2c* Add it__
- @o3 Treasury interest __@o3b was taxed__ | __@o3c=yellow* Take it off__
--- @br
# State M starts from __@ti8* $3,000,000__
bridge h=420 $
- (start) @n1 Federal | ((@n1b=black 2900000))
- @n2 State // income tax | +120000
- @n3 Other states' // bonds | +30000
- @n4 Treasury // interest | -50000
- (total) @n5 After the // changes | ((@n5b* 3000000))
--- @out
# Step 3: take out __@ti3 what is not from chairs__
table Nonbusiness income | Amount | Goes to
- @q1 Gain on empty land | __@q1b $200,000__ | __@q1c* State M__, where the land is
- @q2 Dividends on shares | __@q2b $100,000__ | __@q2c=yellow* State H__, the head office
eq @q3 $3,000,000 - $300,000 | @q4 = ((@q4b $2,700,000))
--- @fin
# Steps 4 and 5: __@ti4 apportion, then add__
eq @r1 $2,700,000 × 40% | @r2 = ((@r2b=black $1,080,000))
eq @r3 $1,080,000 + $200,000 | @r4 = ((@r4b* $1,280,000))
list plain
- @r5 State M's own land gain __@r5b is added in full__
- @r6 The dividends __@r6b=yellow are not State M's__
--- @bad
# Skip a step, and __@ti5=yellow the answer is wrong__
table What you skipped | What you would get
- @t1 Step 2, the state's changes | __@t1b=yellow $1,240,000__
- @t2 Step 3, taking out nonbusiness income | __@t2b=yellow $1,200,000__
- @t3 Step 5, adding the land gain | __@t3b=yellow $1,080,000__
- (total) @t4 All five steps | __@t4b* $1,280,000__
```

That was a simple year, because all of the income came from chairs. Most years, there are [ti1] five steps. [m1] You start with [m1b] federal taxable income. [m2] You make [m2b] the state's own changes. [m3] You take out [m3b] nonbusiness income, which doesn't come from the group's business. [m4] You [m4b] apportion what's left, which means using the state's formula. [m5] And you add the nonbusiness income that belongs to [m5b] this state. [mod] Let's do it for the next year, and begin with State M's [ti2] three changes. [o1] The group [o1b] deducted its state income tax on the federal return. State M doesn't allow that, [o1c] so you add it back. [o2] Interest on other states' bonds [o2b] was left out of federal income. State M taxes it, [o2c] so you add it. [o3] And interest on Treasury bonds [o3b] was in federal income. State M doesn't tax it, [o3c] so you take it off. [br] Now put in the amounts. [n1] The group's federal taxable income is [n1b] $2.9 million. [n2] Add back $120,000 of state income tax, [n3] add $30,000 of interest on other states' bonds, [n4] and take off $50,000 of Treasury interest. [n5] State M starts from [n5b] [ti8] $3 million. [out] In step three, you take out [ti3] what didn't come from chairs. [q1] The group sold some empty land, which it only held as an investment. The gain was [q1b] $200,000, and it belongs to [q1c] State M, where the land is. [q2] It also got [q2b] $100,000 of dividends, on shares that have nothing to do with its business. Those go to [q2c] State H, where the head office is. [q3] Take both out, [q4] and [q4b] $2.7 million is left. [fin] In step four, you [ti4] apportion it. [r1] State M's share is 40% again, [r2] so that's [r2b] $1,080,000. [r3] In step five, [r5] you add the land gain, [r5b] all of it, [r4] and you get [r4b] $1,280,000. [r6] You don't add the dividends, because they [r6b] aren't State M's. [bad] What if you [ti5] skip a step? [t1] Without the state's changes, you'd get [t1b] $1,240,000. [t2] If you apportion everything, and never take out the nonbusiness income, it's [t2b] $1,200,000. [t3] And if you forget to add the land gain, it's [t3b] $1,080,000. [t4] Do all five, and it's [t4b] $1,280,000.

## When a business pays its owners' tax (ptet)

```screen
# Usually, __@ti1 the owner__ pays the state tax
[left 38]
image partners 1:1 w=500
[right]
big Maya owns 60% of a bakery, // and it is __@u0 an S corporation__
list plain
- @u1 The bakery's profit: __@u1b $500,000__
- @u2 Her share of it: __@u2b $300,000__
- @u3 The state tax on her share: __@u3b $18,000__
--- @cap
# Her deduction for it has __@ti2=yellow a cap__
table Who pays the state tax | A cap? | Deducted, of her $18,000
- @v1 Maya, on her own return | __@v1b=yellow* Yes__ | __@v1c=yellow* $0__
- @v2 The bakery, on its return | __@v2b* No__ | __@v2c* $18,000__
text @v3 A tax that the business pays is // a __@v3b* pass-through entity tax__
--- @ex
# The bakery pays __@ti3 $30,000__
table The bakery's year | Maya pays | The bakery pays
- @w1 Its profit | $500,000 | $500,000
- @w2 State tax that it pays | $0 | __@w2b ($30,000)__
- @w3 What is left | $500,000 | __@w3b $470,000__
- (total) @w4 Maya's 60% | __@w4b $300,000__ | __@w4c* $282,000__
text @w5 The __@w5b* $18,000__ was deducted after all
--- @own
# Nothing is __@ti4 counted twice__
[left 38]
image entity-pays-state-tax 1:1 w=490
[right]
list plain
- @x1 Maya's state gives her __@x1b a credit__, // or does not tax that income again
- @x2 She __@x2b=yellow does not deduct__ the $18,000 herself
--- @who
# Who can __@ti5 choose__ to do this?
list ticks
- (v@y1) @y1 __@y1b* A partnership__
- (v@y2) @y2 __@y2b* An S corporation__
- (x@y3) @y3 A __@y3b=yellow C corporation__, which pays its own tax
- (x@y4) @y4 A __@y4b=yellow sole proprietorship__, which is not separate from its owner
```

The last part is about partnerships and S corporations. Say that Maya owns 60% of a bakery, and it's [u0] an S corporation. [u1] Its profit is [u1b] $500,000, [u2] so her share is [u2b] $300,000. [u3] Her state wants [u3b] $18,000 of tax on that, and usually, [ti1] the owner is the one who pays it. [cap] So who should pay? [v1] If Maya does, she can deduct it on her federal return, but that deduction [ti2] has [v1b] a cap. Say that her property tax already uses it up. Then she can deduct [v1c] nothing for the $18,000. [v2] If the bakery pays, [v2b] there's no cap, so [v2c] all of it is deducted. [v3] So many states let the business choose to pay, and that's called a [v3b] pass-through entity tax. [ex] Say that the bakery chooses it, and pays [ti3] $30,000 for all of its owners. [w1] The profit is still $500,000. [w2] But now it deducts [w2b] the $30,000, [w3] and [w3b] $470,000 is left. [w4] Maya's 60% was [w4b] $300,000, and now it's [w4c] $282,000. [w5] So the [w5b] $18,000 was deducted after all. [own] And nothing is [ti4] counted twice. [x1] Maya's state gives her [x1b] a credit for the tax, or it doesn't tax that income again. [x2] And she [x2b] doesn't deduct the $18,000 herself, because the bakery already did. [who] Who can [ti5] choose this? [y1] [y1b] A partnership can, [y2] and so can [y2b] an S corporation. [y3] A [y3b] C corporation can't, because it pays its own tax anyway. [y4] And a [y4b] sole proprietorship can't, because it isn't separate from its owner.

## All of it on one screen (recap)

```screen
# State tax, when __@ti1 one business__ is several
recap
- @ca :users: Unitary business | @ca2 __@ca3* Same owner__, and __@ca4* they work together__
- @cb :layers: Combined reporting | @cb2 Add the incomes, and __@cb3* take a share__
- @cc :percent: The factors | @cc2 __@cc3* The whole group's__
- @cd :repeat: Sales to each other | @cd2 __@cd3=yellow* Left out__
- @ce :list-ordered: Five steps | @ce2 Change, take out, __@ce3* apportion__, and add
- @cf :store: Pass-through entity tax | @cf2 The business deducts it, __@cf3* with no cap__
```

Let's put it all together. [ca] A unitary business is several companies with [ca2] [ca3] the same owner, [ca4] and they work together. [cb] With combined reporting, [cb2] you add up their incomes, [cb3] and the state takes its share. [cc] For that share, use the factors of [cc2] [cc3] the whole group, [cd] and [cd2] [cd3] leave out what the companies sell to each other. [ti1] [ce] There are five steps. [ce2] Start with federal income, make the state's changes, take out nonbusiness income, [ce3] apportion, and add this state's own. [cf] And with a pass-through entity tax, [cf2] the business deducts the state tax [cf3] with no cap.

## The end of the REG series (outro)

[links] And that's the last video in the REG series. We started with who may speak to the IRS for a client, and we've ended with two companies that a state can tax as one. If one of these topics still feels hard, go back and watch it again. It gets easier every time. [date] Thank you for studying with us, and good luck on the exam.
