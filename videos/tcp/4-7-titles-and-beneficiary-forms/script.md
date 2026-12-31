---
number: 4.7
title: Insurance, titles, // and beneficiary forms
subtitle: The papers that can overrule a will
bear: lantern
---

## Connelly (hook)

```screen
# Does the life insurance count?
[left 42]
image hardware-shop 1:1 w=430
[right]
table In millions | The estate | The IRS
- @c The company | $3.86 | $3.86
- @l Life insurance | @l1 0 | @l2 3.00
- (total) @t Total value | @t1 $3.86 | @t2 $6.86
- @s His 77.18% | @s1 $3.0 | @s2 $5.3
text @ct The Supreme Court: ==@ct2 it counts==
```

Michael Connelly and his brother owned a building supply company, [c] and they wanted it to stay in the family. So the company bought life insurance on both of them. When Michael died, it used $3 million of that insurance to buy back his shares. [l] What were those shares worth? [l1] [t] [t1] [s] [s1] His estate left the insurance out, because the company had to spend it on the shares. [l2] [t2] [s2] The IRS counted it. [ct] In 2024, the Supreme Court [ct2] agreed with the IRS, so the estate didn't get back the extra $889,914 of tax that it had paid. The Court said that this came from how the brothers had set up their agreement. [title] In this video, we'll look at the papers that decide who gets what when somebody dies, and how much of it is taxed.

## The will and the form (form)

```screen
# Two papers, pointing at the same account
[left 50]
doc Milo's will ;; Signed in 2026
- @w Everything I own goes to | Ada
[right]
doc 401(k) beneficiary form ;; Signed in 2009
- @f When I die, pay it to | ==@gone My wife==
[full]
svg h=205
<arrow x="0" y="10" width="540" class="gray" data-at="w" text="The will says Ada" />
<icon name="piggy-bank" x="840" y="14" size="76" />
<text x="840" y="148" text-anchor="middle">His 401(k)</text><text class="ax" x="840" y="192" text-anchor="middle">$900,000</text>
<arrow x="1140" y="10" width="540" way="back" class="green" data-at="win!" text="The form wins" />
--- @law
# A divorce doesn't always cancel the form
[left 68]
table The form still names an ex-spouse | After the divorce
- @p1 401(k) at work | The form still controls
- @p2 IRA, or life insurance | Many states cancel it
text @new What Milo should do: ==@new2 sign a new form==
[right]
image roth-trad-buckets 1:1 w=360
```

Let's go back to Milo. [w] His new will leaves everything to his niece, Ada. But years ago, when he was married, [f] he filled in a form at work. It named his wife, and [gone] they've been divorced for ten years. He never changed the form. So when Milo dies, who gets the $900,000 in his 401(k)? [pause 1.5] [win] His ex-wife does. A beneficiary form beats the will. [law] Doesn't the divorce cancel it? [p1] For a plan at work, federal law says to follow the form. [p2] For an IRA or life insurance, many states do cancel an ex-spouse automatically, but nobody should count on that. [new] After a divorce, a wedding, or a new baby, [new2] sign a new form. On the exam, look for the one that somebody forgot.

## What the will controls (map)

```screen
# The will only gets what's left
[left 68]
table tight What Milo owns | What decides who gets it
- @a 401(k) and IRA | The form at the plan or the bank
- @b Life insurance | The form on the policy
- @c Bank account, brokerage account | @d A name on file: POD or TOD
- @e Beach house, with Rosa | Rosa is the survivor
- @h His home, in his name alone | ==@h2 The will==
text @pr Skipping probate ==@pr2 doesn't keep it out of his estate==
[right]
image ira-shares 1:1 w=360
```

So what does the will control? Let's go down the list. [a] Retirement accounts go by the form, [b] and so does life insurance. [c] A bank account can have a payable-on-death name on it, [d] and a brokerage account can have a transfer-on-death name. [e] He owns a beach house with his sister, Rosa, and the title says that the survivor gets all of it. [h] That leaves his home. It's in his name alone, [h2] so it's the only thing here that the will decides, and the only one that goes through probate. [pr] Now here's a trap that the exam loves. Skipping probate only means skipping the court. [pr2] For the estate tax, everything on this list still counts.

## The beach house (title)

```screen
# With a sister, it depends on who paid
[left 66]
stack max=400 What the beach house cost: $400,000
- @p1 dark 300 $300,000 ;; Milo paid 75%
- @p2 gray 100 $100,000 ;; Rosa paid 25%
stack max=1200 What it's worth when Milo dies: $1,200,000
- @v1 green 900 $900,000 ;; In his estate
- @v2 gray 300 $300,000 ;; Not in his estate
[right]
image gift-estate-vault 1:1 w=370
--- @alt
# Change the owners, and the amount changes
table Milo owned it with | Title | In his estate | Goes to
- @j His sister | Joint, with survivorship | $900,000 | Rosa
- @m A wife | Joint, with survivorship | @m1 $600,000 | The wife
- @t His sister | In common, half each | @t1 $600,000 | @t2 His will
```

But how much of the beach house counts? They bought it for $400,000. [p1] Milo paid $300,000, [p2] and Rosa paid $100,000. It's worth $1,200,000 when he dies. With joint tenants who aren't married, you look at who paid. [v1] He paid 75% of the price, so 75% of the value is in his estate. [v2] That's $900,000. [alt] [j] Now change one fact. [m] If he'd owned it with a wife, it would be half, [m1] no matter who paid. [t] And what if he and Rosa were tenants in common, with half each? [t1] Then his half counts, [t2] and there's no survivor rule. His half goes wherever the will says.

## A couple's stock (comm)

```screen
# Community property resets both halves
table Gil dies, and Rosa sells the stock | Joint tenants | Community property
- @r Basis of Rosa's half | @r1 $50,000 | @r2 $350,000
- @g Basis of Gil's half | @g1 350,000 | @g2 350,000
- (total) @b Rosa's basis | @b1 $400,000 | @b2 $700,000
- @n Her gain, at $700,000 | @n1 $300,000 | @n2 $0
```

The title matters for income tax, too. Say that Rosa and Gil bought some stock together for $100,000, and it's worth $700,000 when Gil dies. [g] [g1] His half is in his estate, so it gets a new basis, $350,000. [r] [r1] Rosa's half keeps its old basis, $50,000. [b] [b1] So if she sells everything, [n] [n1] she has a gain of $300,000. But if they'd lived in a community property state, [g2] [r2] both halves would get the new basis, even though only Gil's half is in his estate. [b2] [n2] She could sell it all the next day, and have no gain.

## Ada and the IRA (ira)

```screen
# Ada has 10 years to empty the IRA
timeline 0..12
- @d 0.6 Milo dies
- @e 10.6 w=380 End of year 10 ;; The account must be empty
- @s span green 0.6..10.6 Ada takes it out, and pays income tax
text @no The extra 10% ==@no2 never applies==
--- @long
# Some people can take longer
[left 68]
table tight Who inherits it | How long
- @k1 Most people | 10 years
- @k2 A spouse | Life expectancy, or roll it over
- @k3 His own child under 21 | Until 21, then 10 years
- @k4 Somebody disabled or chronically ill | Life expectancy
- @k5 No more than 10 years younger | Life expectancy
[right]
image gift 1:1 w=360
```

Milo also has a traditional IRA, and this time, the form names Ada. [d] When he dies, she can't leave the money in there forever. [e] She has to empty it by the end of the tenth year after his death, [s] and she'll pay income tax on what she takes. If Milo had already started his required withdrawals, she has to take some every year. [no] But there's never an extra 10%, [no2] whatever her age is. [long] [k1] That's the rule for most people. [k2] A spouse can go by life expectancy, or roll it into an IRA of their own. [k3] His own child could wait until 21, and then the 10 years would start. It has to be a child, not a grandchild. [k4] Somebody who's disabled, or chronically ill, can use life expectancy. [k5] So can anybody who's no more than 10 years younger than he was. That would work for Rosa, but not for Ada.

## Who owns the policy (life)

```screen
# The owner of the policy decides the tax
[left 66]
stack max=1000 Milo owns the $1,000,000 policy
- @o1 gray 600 $600,000 ;; Left for Ada
- @o2 dark 400 $400,000 ;; Estate tax, at 40%
stack max=1000 A trust owns it
- @t1 green 1000 $1,000,000 ;; All for Ada
text @y Milo has to ==@y2 live 3 years== after he gives it to the trust
[right]
image banker 1:1 w=370
```

Then there's his life insurance, $1 million, for Ada. She won't pay income tax on it. But Milo's estate is far over the exclusion. [o2] If he owns the policy, or he can still change who gets it, it's in his estate, and that costs $400,000. [o1] [t1] If he gives the policy to an irrevocable trust, and keeps no control, it's out. [y] There's a catch, though. [y2] He has to live for 3 years after the transfer. And what about two owners of a business, like the Connellys? If each one buys the insurance on the other, the money never belongs to the company, so it doesn't add to the company's value.

## The other policies (other)

```screen
# Three more policies, and how they're taxed
table tight Policy | What it's for | Tax
- @d Disability | Part of the pay you've lost | @d2 Depends on who paid
- @l Long-term care | A nursing home, or help at home | @l2 Tax-free, up to a limit
- @u Umbrella | Lawsuits above your other policies | @u2 No deduction
stack @x max=36 Ada's disability benefits: $36,000
- @x1 dark 27 $27,000 ;; Her employer paid 75%: taxed
- @x2 green 9 $9,000 ;; She paid 25%: tax-free
```

A few other policies come up on the exam. [d] Disability insurance replaces part of your pay if you can't work. [d2] Whether it's taxed depends on who paid the premiums. [x] Say that Ada gets $36,000 of benefits. [x1] Her employer paid 75% of the premiums, and that was never in her income, so 75% of the benefits is taxed. [x2] She paid the other 25% with after-tax money, so that part is tax-free. [l] Long-term care insurance pays for a nursing home, or for help at home. [l2] The benefits are generally tax-free, up to a limit, and the premiums can count as a medical expense. [u] And an umbrella policy adds to your home and car insurance, in case of a big lawsuit. [u2] You can't deduct it.

## Two questions (recap)

```screen
# Ask two separate questions
[left 66]
recap
- @r1 Who gets it? | @r1b The form or the title first, then the will
- @r2 Is it in the estate? | @r2b Yes, even without probate
- @r3 Joint, not married | @r3b By who paid
- @r4 Joint, married | @r4b Half
[right]
image will 1:1 w=360
```

So keep two questions apart. [r1] Who gets it? [r1b] Look at the form and the title first, and the will last. [r2] Then, is it in the estate? [r2b] Skipping probate doesn't matter there. [r3] For joint owners who aren't married, [r3b] look at who paid. [r4] For a married couple, [r4b] it's half.

## One from the book (question)

Try this one from the chapter. Kai and a brother own some land together, and Kai dies. You know how the title works, so look at who they are, and who paid. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Kai paid for all of it
[left 52]
table Kai's estate | The land
- @a Value at death | $800,000
- @b Kai's part of the price | × 100%
- (total) @c In the estate | $800,000
[right]
answers
- @x0 $0 ;; Mixes up probate and the estate
- @x2 $200,000 ;; Uses the cost
- @x4 $400,000 ;; Uses the rule for spouses
- @ok $800,000
```

Kai and the brother aren't married, so it goes by who paid. [a] The land is worth $800,000, [b] and Kai paid the whole price, [c] [ok] so all $800,000 is in the estate. [x0] If you said $0, you were thinking of probate. It skips that, but not the estate tax. [x2] $200,000 is what Kai paid, and an estate uses the value at death. [x4] And $400,000 is the rule for a married couple.

## Where to go next (outro)

So before you read the will, read the forms. [links] The full chapter is free on cpabear.com, along with more practice questions, and a simulation on emergency savings, insurance, and retirement. That's the end of this unit. [next] In the next video, somebody puts land into a new corporation, and gets back stock, some cash, and a company that takes over the mortgage. One of those isn't taxed, and one of them is. [date] See you there.
