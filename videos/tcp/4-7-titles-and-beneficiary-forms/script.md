---
number: 4.7
title: Insurance, titles, // and beneficiary forms
subtitle: The papers that can overrule a will
bear: lantern
voice: Wren
spoken: shine
links: Personal Financial Planning: the chapter, its practice questions, and a simulation
---

## Which paper wins (hook)

```screen
# Who gets __@ti1 what somebody owned__?
cards h=230
- @h1 ![form] __@h1b* A beneficiary form__ ;; On an account, // or a policy
- @h2 ![deed] __@h2b* A title__ ;; Says who owns // the property
- @h3 ![will] The will ;; __@h3b=yellow* Gets what is left__
--- @mi
# Milo has __@ti2 a will, and a lot more__
[left 38]
image polar-portrait 1:1 w=430
[right]
big @m0 His will: __@m0b everything to his niece, Ada__
list plain
- @m1 A 401(k), an IRA, and life insurance
- @m2 A beach house, with his sister, Rosa
- @m3 A home of his own
- @m4 Ada __@m4b=yellow won't get all of it__
--- @two
# Ask __@ti3 two questions__ about each thing
cards h=240
- @q1 ![handover] __@q1b* Who gets it?__
- @q2 ![estate] __@q2b* Does it count // for the estate tax?__
```

When somebody dies, who gets [ti1] what they owned? You might say, whoever's in the will. But two other papers come first. [h1] One is [h1b] a beneficiary form. You fill it in at work, or at the bank, and it names who gets that account when you die. [h2] The other is [h2b] a title, the paper that says who owns a house, or an account. [h3] The will only gets [h3b] what's left. [mi] Take Milo. He has [ti2] a will, and a lot more. [m0] The will leaves [m0b] everything to his niece, Ada. [m1] But he also has a 401(k), an IRA, and life insurance. [m2] He owns a beach house with his sister, Rosa. [m3] And he has a home of his own. [m4] Ada [m4b] won't get all of it. [two] So for each thing, we'll ask [ti3] two questions. [q1] [q1b] Who gets it? [q2] And [q2b] does it count for the estate tax? [title] In this video, we'll see [form] what an old form can do, and [map] what's left for the will. Then we'll look at [owners] sharing a house, and [comm] a couple's stock. After that, [ira] Ada inherits an account. And we'll finish with life insurance, [life] first on Milo, [company] and then on the owner of a company.

## The will and the form (form)

```screen
# Two papers, pointing at __@ti1 the same account__
[left 50]
doc Milo's will ;; Signed in 2026
- @w Everything I own goes to | __@wb Ada__
[right]
doc 401(k) beneficiary form ;; Signed in 2009
- @f When I die, pay it to | __@gone=yellow My wife__
[full]
cards h=190
- @who ![piggybank] His 401(k): __@who+0.4 $900,000__ ;; The will says Ada, but __@win* the form wins__
--- @why
# The form __@ti2* beats the will__
[left 38]
image old-name-on-the-form 1:1 w=460
[right]
big @y1 The plan pays // __@y1b whoever is on its form__
list plain
- @y2 It does not look at the will
- @y3 So __@y3b=yellow his ex-wife__ gets the $900,000
- @y4 And Ada gets none of it
--- @law
# A divorce __@ti3=yellow doesn't always__ cancel the form
table Where the form is | After the divorce
- @p1 __@p1+0.2 A plan at work__ | __@p1b=yellow* The form still controls__
- @p2 __@p2+0.2 An IRA, or life insurance__ | __@p2b Many states cancel it__
text @p3 Nobody should __@p3b=yellow count on that__
--- @new
# So when life changes, __@ti4* sign a new form__
cards h=230
- @n1 ![torn-contract] __@n1+0.2 A divorce__
- @n3 ![childcare] __@n3+0.2 A new child__
- @n2 ![wedding] __@n2+0.2 A wedding__ ;; The spouse gets the 401(k), // __@n4=yellow unless they sign__
```

Start with the 401(k). [w] Milo's new will leaves everything [wb] to Ada. But years ago, [f] he filled in a form at work. It names [gone] his wife, and they've been divorced for ten years. So two papers point at [ti1] [who] the same account, with $900,000 in it. Who gets the money? [win] His ex-wife does. [why] The form [ti2] beats the will, [y1] because the plan has to pay [y1b] whoever is on its form. [y2] It doesn't look at the will at all. [y3] So [y3b] his ex-wife gets the $900,000, [y4] and Ada gets none of it. [law] But doesn't a divorce cancel the form? [ti3] Not always. [p1] For a plan at work, federal law says [p1b] the form still controls. [p2] For an IRA, or life insurance, [p2b] many states do cancel an ex-spouse's name. [p3] But nobody should [p3b] count on that. [new] So when your life changes, [ti4] sign a new form. [n1] After a divorce, [n3] or a new child. [n2] A wedding is a little different. Your new husband or wife gets your 401(k) by law, [n4] unless they sign a paper that gives it up.

## What the will controls (map)

```screen
# The will __@ti1 only gets what's left__
table What Milo owns | What decides who gets it
- @a __@a+0.2 His 401(k) and his IRA__ | __@a2 The form__ at the plan, or the bank
- @b __@b+0.2 His life insurance__ | __@b2 The form__ on the policy
- @c __@c+0.2 His bank account__ | A __@c2 payable-on-death__ name
- @d __@d+0.2 His brokerage account__ | A __@d2 transfer-on-death__ name
- @e __@e+0.2 The beach house__, with Rosa | __@e2 The title__: the survivor gets it
- @h __@h+0.2 His home__, in his name alone | __@h2* The will__
--- @es
# One name to __@ti2=yellow stay away from__
[left 50]
doc IRA beneficiary form
- @es1 When I die, pay it to | __@es1b=yellow My estate__
[right]
list plain
- @es2 The IRA now goes __@es2b through the will__
- @es3 It often has to be __@es3b emptied faster__
- @es4 Name __@es4b* a person__ instead
--- @pr
# Probate and the estate tax are __@ti3* not the same thing__
buckets h=230
- @pr1 ![courthouse] __@pr1+0.2 Probate__
  - @pr2 The court that __@pr2b carries out a will__
  - @pr3 Here, __@pr3b only his home__
- @pr4 ![estate] __@pr4+0.2 The estate tax__
  - @pr5 Counts __@pr5b* everything on the list__
  - @pr6 __@pr6b=yellow Even what skips the court__
```

So what does the will control? [ti1] Only what's left. [a] Milo's retirement accounts go by [a2] the form, [b] and so does [b2] his life insurance. [c] His bank account has [c2] a payable-on-death name on it. [d] For a brokerage account, that's called [d2] a transfer-on-death name. [e] He owns the beach house with Rosa, and [e2] the title says that whoever lives longer gets all of it. [h] That leaves his home. It's in his name alone, so it's the only thing here that goes by [h2] the will. [es] There's one name to [ti2] stay away from on a form. [es1] Some people write [es1b] "my estate". [es2] Then the IRA goes [es2b] through the will after all. [es3] And it often has to be [es3b] emptied faster than a person would have to. [es4] So name [es4b] a person instead. [pr] Now, it's easy to mix up two things here. Probate and the estate tax are [ti3] not the same. [pr1] Probate is [pr2] the court process that [pr2b] carries out a will. [pr3] Here, [pr3b] only Milo's home goes through it. [pr4] The estate tax [pr5] counts [pr5b] everything on the list, [pr6] [pr6b] even what skips the court.

## Who owns the beach house (owners)

```screen
# Milo and Rosa are __@ti1* joint tenants__
[left 38]
image two-names-on-the-door 1:1 w=450
[right]
big @j1 With __@j1b* right of survivorship__
list plain
- @j2 When Milo dies, __@j2b Rosa gets all of it__
- @j3 No court, and no will
- @j4 But how much counts // in __@j4b Milo's estate__?
--- @pay
# They aren't married, so ask __@ti2* who paid__
stack max=1200000 What the beach house cost: $400,000
- @p1 dark 300000 __@p1b $300,000__ ;; Milo paid 75%
- @p2 gray 100000 __@p2b $100,000__ ;; Rosa paid 25%
stack @v0 max=1200000 What it is worth when he dies: $1,200,000
- @v1 green 900000 ((@v1b $900,000)) ;; In his estate: 75%
- @v2 gray 300000 __@v2b $300,000__ ;; Not in his estate
--- @wife
# What if the other owner were __@ti3 his wife__?
[left 38]
image wedding 1:1 w=430
[right]
eq @m1 $1,200,000 | @m1+0.4 × 50% | @m2 = ((@m2+0.3 $600,000))
list plain
- @m3 For a couple, it is __@m3b* always half__
- @m4 It __@m4b=yellow doesn't matter__ who paid
--- @com
# What if they were __@ti4* tenants in common__?
buckets h=220
- @t1 ![split-share] Each owns a share
  - @t2 Milo's half: ((@t2b $600,000))
  - @t3 That is what counts in his estate
- @t4 ![will] __@t4b=yellow* No right of survivorship__
  - @t5 Rosa keeps only her own half
  - @t6 His half goes by the will, __@t6b to Ada__
```

Look more closely at the beach house. Milo and Rosa own it as [ti1] joint tenants, [j1] with [j1b] right of survivorship. [j2] When Milo dies, [j2b] Rosa gets all of it, [j3] with no court and no will. [j4] But how much of it counts [j4b] in Milo's estate? [pay] They aren't married, so you ask [ti2] who paid. They bought it for $400,000. [p1] Milo paid [p1b] $300,000 of that, or 75%, [p2] and Rosa paid [p2b] $100,000. [v0] When he dies, it's worth $1,200,000, [v1] and 75% of that is [v1b] $900,000. That's what counts in his estate. [v2] The other [v2b] $300,000 doesn't. [wife] Now change one fact. What if the other owner were [ti3] his wife? [m1] Then you take half, [m2] and that's $600,000. [m3] For a married couple, it's [m3b] always half. [m4] It [m4b] doesn't matter who paid. [com] And what if Milo and Rosa were [ti4] tenants in common? [t1] Then each one owns a share. Say that it's half. [t2] Milo's half is worth [t2b] $600,000, [t3] and that's what counts. [t4] But there's [t4b] no right of survivorship. [t5] Rosa keeps her own half, and nothing more. [t6] Milo's half goes by his will, [t6b] to Ada.

## A couple's stock (comm)

```screen
# A title can change __@ti1 the income tax__, too
[left 38]
image shares 1:1 w=430
[right]
big @s1 Rosa and her husband, Gil, // paid __@s1b $100,000__ for some stock
list plain
- @s2 When Gil dies, it is worth __@s2b $700,000__
- @s3 What somebody inherits gets // __@s3b* a new basis__: its value at death
- @s4 So __@s4b which part__ did Rosa inherit?
--- @jt
# As joint tenants, __@ti2* only Gil's half__ gets a new basis
table Rosa's basis | Before | After Gil dies
- @g1 Gil's half | $50,000 | ((@g1b $350,000))
- @r1 Rosa's half | 50,000 | ((@r1b=black 50,000))
- @b1 (total) Total basis | $100,000 | __@b1b $400,000__
- @n1 Her gain, if she sells for $700,000 | | ((@n1b=black $300,000))
--- @cp
# As community property, __@ti3* both halves__ do
table Rosa's basis | Joint tenants | Community property
- @g2 Gil's half | $350,000 | $350,000
- @r2 Rosa's half | 50,000 | ((@r2b 350,000))
- @b2 (total) Total basis | $400,000 | __@b2b $700,000__
- @n2 Her gain, at $700,000 | $300,000 | ((@n2b $0))
--- @five
# Who gets it, and __@ti4 how much counts__
table The title | How much counts | Who gets it
- @k1 One name alone | All of it | The will decides
- @k2 Joint, not married | __@k2b By who paid__ | __@k2c The survivor__
- @k3 Joint, married | __@k3b Half__ | __@k3c The survivor__
- @k4 Tenants in common | __@k4b Their share__ | __@k4c The will decides__
- @k5 Community property | __@k5b Half__ | __@k5c The will decides__
```

A title can change [ti1] the income tax, too. Take Rosa and her husband, Gil. [s1] They paid [s1b] $100,000 for some stock. [s2] When Gil dies, it's worth [s2b] $700,000. [s3] What you inherit gets [s3b] a new basis, its value at the death, so the old gain on it is never taxed. [s4] But [s4b] which part of the stock did Rosa inherit? [jt] If they were joint tenants, [ti2] only Gil's half. [g1] That half goes from $50,000 up to [g1b] $350,000. [r1] Rosa's own half keeps [r1b] its old basis, $50,000. [b1] So her total is [b1b] $400,000. [n1] If she sells it all for $700,000, she has a gain of [n1b] $300,000. [cp] But in a community property state, what a couple buys while they're married belongs to both of them, and [ti3] both halves get a new basis. [g2] Gil's half does, [r2] and [r2b] so does Rosa's. [b2] Her basis is [b2b] $700,000, [n2] so she could sell it all the next day with [n2b] no gain. [five] So here are the five titles side by side, with [ti4] how much counts. [k1] With one name alone, all of it counts, and the will decides. [k2] Joint owners who aren't married go [k2b] by who paid, [k2c] and the survivor gets it. [k3] For a married couple, it's [k3b] half, [k3c] and again, the survivor gets it. [k4] With tenants in common, it's [k4b] their share, [k4c] and the will decides. [k5] And with community property, it's [k5b] half, [k5c] and that half goes by the will.

## Ada inherits the IRA (ira)

```screen
# Ada has __@ti1* 10 years__ to empty the IRA
timeline 2027..2039 pad=60
- @d 2027.5 w=300 June 2027 ;; Milo dies
- @s span green 2027.5..2038 Ada takes it out
- @e 2038 w=420 __@eb December 31, 2037__ ;; It must be empty
text @tx What she takes out is __@txb ordinary income__
list plain
- @rb If Milo had started his required withdrawals, // she also takes __@rbb some every year__
- @no The extra 10% for being young __@nob=yellow* never applies__
--- @long
# Five kinds of people __@ti2 can take longer__
[left 34]
image ten-year-emptying-jar 1:1 w=400
[right]
list numbers
- @k1 __@k1+0.2 His wife or husband__
- @k2 __@k2+0.2 His own child until 21__, __@k2b=yellow* not a grandchild__
- @k3 __@k3+0.2 Somebody disabled__
- @k4 __@k4+0.2 Somebody chronically ill__
- @k5 __@k5+0.2 Somebody no more than // 10 years younger__, __@k5b* like his sister__
--- @sp
# A husband or a wife __@ti4 has a choice__
buckets h=210
- @o1 ![ira-shares] __@o1+0.2 Move it into // their own IRA__
  - @o2 Can __@o2b wait longer__ to take money out
  - @o3 But before 59½, // __@o3b=yellow* the extra 10% applies__
- @o4 ![piggybank] __@o4+0.2 Keep it as // an inherited IRA__
  - @o5 __@o5b* No extra 10%__, at any age
  - @o6 Good for somebody young // who __@o6b needs the money soon__
```

Milo also has a traditional IRA, and this form does name Ada. She has [ti1] 10 years. [d] Say that he dies in June 2027. [s] She can take the money out as she likes, [e] but by [eb] December 31, 2037, the account has to be empty. That's the end of the tenth year after he died. [tx] What she takes out is [txb] ordinary income. [rb] If Milo had already started his required withdrawals, she also has to take [rbb] some every year. [no] But the extra 10% for taking money out young [nob] never applies to her. [long] Five kinds of people [ti2] can take longer, over their own life expectancy. [k1] His wife, or husband. [k2] His own child, until the child is 21, [k2b] but not a grandchild. [k3] Somebody who's disabled. [k4] Somebody who's chronically ill. [k5] And anybody who's no more than 10 years younger than he was. [k5b] Rosa is only a little younger, so she'd count. Ada is much younger, so she doesn't. [sp] And a husband or a wife [ti4] has a choice. [o1] They can move the money into their own IRA. [o2] Then they can [o2b] wait longer before they have to take any out. [o3] But before {59½|59 and a half}, [o3b] the extra 10% applies. [o4] Or they can keep it as an inherited IRA, [o5] with [o5b] no extra 10%. [o6] That's better for somebody young who [o6b] needs the money soon.

## Who owns the policy (life)

```screen
# Life insurance can be __@ti1 taxed in the estate__
[left 38]
image insurance 1:1 w=450
[right]
big @a1 Milo's policy pays Ada __@a1b $1,000,000__
list plain
- @a2 She pays __@a2b* no income tax__ on it
- @a3 But he has __@a3b used up his exclusion__
- @a4 So what is in his estate // is taxed __@a4b at 40%__
--- @ow
# __@ti2* The owner__ of the policy decides
stack max=1000000 Milo owns it
- @o1 dark 400000 ((@o1b=black $400,000)) ;; Estate tax, at 40%
- @o2 gray 600000 __@o2b $600,000__ ;; Left for Ada
stack @t0 max=1000000 An irrevocable trust owns it
- @t1 green 1000000 __@t1b $1,000,000__ ;; All of it is left for Ada
--- @co
# Owning it means __@ti3* any control__ over it
[left 38]
image key-not-handed-over 1:1 w=450
[right]
big @c0 It is still his if he can
list plain
- @c1 __@c1b Change__ who gets the money
- @c2 __@c2b Borrow__ against the policy
- @c3 So the trust has to be __@c3b* irrevocable__: // he can't take it back
--- @yr
# And he has to __@ti4* live for 3 more years__
timeline 2026..2032 pad=60
- @y0 2027 ^ w=360 2027 ;; He gives the policy to the trust
- @y1 span green 2027..2030 3 years
- @y2 2029 w=340 2029 ;; Dies: __@y2b=yellow taxed after all__
- @y3 2031 w=340 2031 ;; Dies: __@y3b it is out__
```

Then there's his life insurance. [a1] The policy pays Ada [a1b] $1,000,000. [a2] She pays [a2b] no income tax on that. But it can still be [ti1] taxed in the estate. [a3] Say that Milo has already [a3b] used up his exclusion, with gifts. [a4] So whatever's in his estate is taxed [a4b] at 40%. [ow] Is the policy in his estate? That depends on [ti2] the owner. [o1] If Milo owns it, [o1b] $400,000 goes to estate tax, [o2] and [o2b] $600,000 is left for Ada. [t0] If an irrevocable trust owns it, [t1] [t1b] all of it is left for her. [co] And owning it means having [ti3] any control over it. [c0] It's still his if he can [c1] [c1b] change who gets the money, [c2] or [c2b] borrow against the policy. [c3] That's why the trust has to be [c3b] irrevocable. He can't take it back. [yr] And there's a catch. He has to [ti4] live for 3 more years. [y0] Say that he gives the policy to the trust in 2027. [y1] Then count 3 years. [y2] If he dies in 2029, the money is [y2b] taxed after all. [y3] If he dies in 2031, [y3b] it's out.

## When a company owns the policy (company)

```screen
# A real case: __@ti1 two brothers and their company__
[left 38]
image hardware-shop 1:1 w=450
[right]
big @b1 The company insured __@b1b both of them__
list plain
- @b2 If one died, it had to // __@b2b buy back his shares__
- @b3 Michael Connelly owned __@b3b 77.18%__
- @b4 When he died, it used __@b4b $3 million__ // of the insurance to buy them
small Connelly v. United States, 2024
--- @ta
# What were his shares __@ti2 worth__?
table In millions | His estate said | The IRS said
- @x1 The company | $3.86 | $3.86
- @x2 The life insurance | @x3 __@x3b 0__ | @x4 __@x4b 3.00__
- (total) @x5 The whole company | $3.86 | ((@x5b=black $6.86))
- @x6 His 77.18% | @x7 ((@x7b=black $3.0)) | @x8 ((@x8b $5.3))
--- @sc
# The Supreme Court __@ti3* counted the insurance__
[left 38]
image gavel 1:1 w=430
[right]
big @z1 Having to buy the shares // __@z1b=yellow doesn't cancel the money__
list plain
- @z2 The extra estate tax: __@z2b $889,914__
small Connelly v. United States, 2024
--- @fx
# What could they have __@ti4 done instead__?
buckets h=210
- @f1 ![company-buys-its-shares] __@f1+0.2 The company buys the shares__
  - @f2 The company gets the insurance
  - @f3 So __@f3b=yellow it is worth more__
- @f4 ![handshake] __@f4+0.2* A cross-purchase agreement__
  - @f5 Each brother insures __@f5b the other__
  - @f6 __@f6b* The company never has the money__
```

One more kind of policy, and it's from [ti1] a real case. Two brothers owned a building supply company, [b1] and the company bought life insurance on [b1b] both of them. [b2] If one died, it had to [b2b] buy back his shares. [b3] Michael Connelly owned [b3b] 77.18% of it. [b4] When he died, the company used [b4b] $3 million of the insurance to buy his shares. [ta] So what were those shares [ti2] worth? [x1] Without the insurance, the company was worth $3.86 million. [x2] [x3] His estate counted the insurance [x3b] as zero, because the company had to spend it on the shares. [x4] The IRS counted [x4b] all $3 million of it. [x5] That made the company worth [x5b] $6.86 million. [x6] So were his shares worth [x7] [x7b] $3 million, or [x8] [x8b] $5.3 million? [sc] In 2024, the Supreme Court agreed with the IRS, and [ti3] counted the insurance. [z1] Having to buy the shares [z1b] doesn't cancel the money that comes in. [z2] It cost the estate [z2b] $889,914 more in tax. [fx] What could they have [ti4] done instead? [f1] In their plan, the company bought the shares, [f2] so the company got the insurance, [f3] and [f3b] was worth more. [f4] The other way is a cross-purchase agreement. [f5] Each brother insures [f5b] the other, and buys the shares himself. [f6] Then [f6b] the company never has the money, so it's worth no more than before.

## The papers on one screen (recap)

```screen
# Read __@ti1 the forms and the titles__ first
recap
- @r1 :file-pen: Who gets it? | @r1b __@r1c* The form or the title__, and the will last
- @r2 :landmark: Does it count? | @r2b Yes, __@r2c* even without probate__
- @r3 :house: A shared title | @r3b Married: __@r3c* half__. Not married: __@r3d* who paid__
- @r4 :chart-line: A new basis | @r4b Community property: __@r4c* both halves__
- @r5 :piggy-bank: An inherited IRA | @r5b __@r5c* 10 years__, with five exceptions
- @r6 :umbrella: Life insurance | @r6b Taxed in the estate of __@r6c* whoever controls it__
```

Here it is on one screen. [ti1] Read the forms and the titles first. [r1] Who gets it? [r1b] [r1c] The form or the title decides, and the will goes last. [r2] Does it count for the estate tax? [r2b] Yes, [r2c] even if it skips probate. [r3] For joint owners, [r3b] a married couple counts [r3c] half, and anybody else looks at [r3d] who paid. [r4] Community property [r4b] gives [r4c] both halves a new basis. [r5] An inherited IRA [r5b] has to be empty in [r5c] 10 years, with five exceptions. [r6] And life insurance [r6b] counts in the estate of [r6c] whoever controls the policy.

## Where to go next (outro)

[links] So a will is only as good as the forms around it. [next] In the next video, a couple gives away some money, and a piece of a bakery. We'll see how much of it the gift tax counts, and why it's less than you'd think. [date] And if you have a form like Milo's, go and check the name on it.
