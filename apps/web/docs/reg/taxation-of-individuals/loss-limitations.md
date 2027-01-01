---
uid: reg-loss-limitations
description: "Capital losses, basis, at-risk, and passive limits, hobby losses, wash sales, and NOLs. Free REG chapter with practice questions."
---

# Loss Limitations

<Picture name="share-drop" />

The tax law generally lets taxpayers deduct losses, but it does not let them shelter other income with losses they have not truly borne, with losses from activities they do not run, or with losses from activities that are not really businesses. Several separate regimes enforce that idea: the capital loss limit, the basis, at-risk, passive activity, and excess business loss rules for business losses, the hobby loss rules, the wash sale rule, and the bar on losses from personal-use property.

This chapter takes them in that order. The four-step ordering for losses from partnerships and S corporations is one of the highest-yield topics in REG, because a single question can require all four steps. [Review Exercise: Form 1040](./reviewing-form-1040.md) applies these limits to a prepared return.

---

## Capital Loss Limitations {/* #capital-loss-limitations */}

### Netting Capital Gains and Losses {/* #netting-capital-gains-and-losses */}

Capital gains and losses are first netted within each holding-period group, then across groups:

1. Net all **short-term** gains and losses to get a net short-term capital gain or loss.
2. Net all **long-term** gains and losses to get a net long-term capital gain or loss.
3. If one group shows a net gain and the other a net loss, offset them.

> **Example:** Pat has a short-term gain of \$8,000, a short-term loss of \$3,000, a long-term gain of \$2,000, and a long-term loss of \$10,000. Net short-term is a \$5,000 gain, and net long-term is an \$8,000 loss. Offsetting them leaves a **\$3,000 net capital loss** (long-term in character).

```drawing
id: FIG-REG-00159
# Pat's short-term gain cancels part of the long-term loss
text: Two bars. Pat's net short-term gain of $5,000 is canceled by $5,000 of the $8,000 net long-term loss. The other $3,000 of the loss is left, and it is long-term.
slide: reg/6.6/groups/2
stack max=8000 Net short-term: a $5,000 gain
- (hatch) 5000 $5,000 ;; Canceled
stack max=8000 Net long-term: an $8,000 loss
- (hatch) 5000 $5,000 ;; Canceled
- dark 3000 $3,000 ;; A long-term loss
```

<MultipleChoice id="MCQ-REG-00521">

In 2026, Jules, who files single, earns \$85,000 of wages and has the following capital gains and losses: a short-term gain of \$9,000, a short-term loss of \$12,000, a long-term gain of \$15,000, and a long-term loss of \$4,000. After netting, what is Jules's net capital gain or loss for 2026?

- \$3,000 net short-term capital loss
  > This stops after netting the short-term group. When one group ends with a net gain and the other with a net loss, the two are offset against each other.
- [o] \$8,000 net long-term capital gain
  > Net short-term is a \$3,000 loss and net long-term an \$11,000 gain. Offsetting them leaves an \$8,000 gain, long-term in character.
- \$8,000 net short-term capital gain
  > This gets the amount right but not the character. The net short-term loss reduces the net long-term gain, so what remains is long-term.
- \$11,000 net long-term capital gain
  > This leaves out the net short-term loss. The third step offsets it against the net long-term gain.

Netting within each group first: short-term, \$9,000 - \$12,000 = a \$3,000 net loss; long-term, \$15,000 - \$4,000 = an \$11,000 net gain. Because one group ends with a gain and the other with a loss, they are offset, leaving an \$8,000 net long-term capital gain, taxed at the 0%, 15%, or 20% rates. The wages do not enter the netting at all.

```drawing
id: FIG-REG-00342
# Two groups first, and then one against the other
text: A table. Gains, Short-term: $9,000; Long-term: $15,000. Losses, Short-term: (12,000); Long-term: (4,000). Net, Short-term: ($3,000); Long-term: $11,000. $11,000 - $3,000 = an $8,000 net long-term gain.
table | Short-term | Long-term
- Gains | $9,000 | $15,000
- Losses | (12,000) | (4,000)
- (total) Net | ($3,000) | $11,000
small $11,000 - $3,000 = an $8,000 net long-term gain.
```

</MultipleChoice>

### Annual Deduction Limit and Carryforward {/* #annual-deduction-limit-and-carryforward */}

<Picture name="finn-sack" />

An individual may deduct up to **\$3,000** of net capital loss against ordinary income each year (**\$1,500** for MFS). The limit is fixed by statute. Any excess carries forward **indefinitely** and keeps its short-term or long-term character; individuals cannot carry capital losses back. In a later year, the carryforward simply joins that year's netting.

When both groups end in a loss, the annual deduction comes out of the **net short-term loss first**, so the short-term part of the carryforward shrinks before the long-term part does. The carryforward therefore has a short-term part only if the net short-term loss is larger than the year's deduction.

> **Example:** Jo, who files single, has a net short-term capital loss of \$2,000 and a net long-term capital loss of \$6,000. She deducts \$3,000: the whole \$2,000 short-term loss and \$1,000 of the long-term loss. Her \$5,000 carryforward is all long-term.

See [Gains and Losses](../property-transactions/gains-and-losses.md) for the rate groups within long-term gains and the order in which a net short-term loss offsets them.

That chapter also follows [one person's losses for three years](../property-transactions/gains-and-losses.md#three-years-of-losses-step-by-step) and explains [who gets the carryforward](../property-transactions/gains-and-losses.md#who-gets-the-carryforward) when a couple files separately or a taxpayer dies.

<MultipleChoice id="MCQ-REG-00522">

Dana is married and files separately for 2026. She has \$70,000 of wages, a \$1,000 short-term capital gain, a \$3,000 short-term capital loss, and a \$6,000 long-term capital loss. She has no capital loss carryovers from earlier years. What is Dana's capital loss carryover to 2027?

- \$5,000, all long-term
  > This deducts \$3,000, the limit for other filers. A married taxpayer filing separately may deduct only \$1,500 of net capital loss a year.
- [o] \$6,500, of which \$500 is short-term
  > Dana deducts \$1,500 of her \$8,000 net capital loss, taken first from the \$2,000 net short-term loss, so \$500 short-term and \$6,000 long-term carry forward.
- \$6,500, of which \$2,000 is short-term
  > This takes the \$1,500 deduction from the long-term loss. The deduction absorbs the net short-term loss first.
- \$8,000, of which \$2,000 is short-term
  > This carries forward the whole net capital loss. Dana first deducts \$1,500 of it against her wages in 2026.

Netting within each group gives a \$2,000 net short-term loss (\$1,000 - \$3,000) and a \$6,000 net long-term loss, an \$8,000 net capital loss. As a married taxpayer filing separately, Dana deducts only \$1,500 against ordinary income. The deduction reduces the short-term loss first, leaving \$500 of short-term carryforward, and the \$6,000 long-term loss carries forward untouched: \$6,500 in all, carried indefinitely with its character.

```drawing
id: FIG-REG-00343
# The $1,500 comes out of the short-term loss
text: Bars to compare. Net short-term loss: $2,000: $1,500 (deducted) and $500 (carried). Net long-term loss: $6,000: $6,000 (carried).
stack max=6000 Net short-term loss: $2,000
- gray 1500 $1,500 ;; Deducted
- green 500 $500 ;; Carried
stack max=6000 Net long-term loss: $6,000
- green 6000 $6,000 ;; Carried
```

</MultipleChoice>

---

## Pass-Through Losses: The Four Hurdles {/* #pass-through-losses-the-four-hurdles */}

A loss allocated from a partnership or S corporation must clear **four hurdles, in order**, before it can reduce the owner's other income. A loss stopped at one hurdle never reaches the next one in that year; it is suspended and tested again in a later year.

```mermaid
%% FIG-REG-00160
flowchart TD
    A["Loss on Schedule K-1"] --> B{"1. Basis"}
    B -->|Excess| B2["Suspended until<br/>basis is restored"]
    B -->|Allowed| C{"2. At risk"}
    C -->|Excess| C2["Suspended until<br/>at-risk amount grows"]
    C -->|Allowed| D{"3. Passive<br/>activity"}
    D -->|Excess| D2["Suspended until passive<br/>income or disposition"]
    D -->|Allowed| E{"4. Excess<br/>business loss"}
    E -->|Excess| E2["NOL carryforward"]
    E -->|Allowed| F["Deductible on<br/>Form 1040"]
```

<MultipleChoice id="MCQ-REG-00523">

Kai is a limited partner in Polar Partners and does not participate in its business. Before Kai's \$60,000 share of Polar's 2026 ordinary loss, Kai has a basis of \$40,000 in the partnership interest and an amount at risk of \$25,000. Kai also has \$10,000 of passive income from another activity and \$120,000 of wages. What amount of the loss is suspended under the passive activity rules for 2026?

- [o] \$15,000
  > Of the \$60,000 loss, \$40,000 clears basis and \$25,000 clears at risk. The passive rules allow \$10,000 of that \$25,000 against passive income and suspend the other \$15,000.
- \$20,000
  > This is the part of the loss that the basis hurdle stops (\$60,000 - \$40,000). Only the \$25,000 that clears both basis and at risk reaches the passive activity test.
- \$30,000
  > This skips the at-risk hurdle and applies the passive limit to the \$40,000 that clears basis. The at-risk rules stop \$15,000 of it first.
- \$50,000
  > This applies the passive limit to the whole loss. The basis and at-risk hurdles come first, and a loss they stop never reaches the passive test that year.

The hurdles apply in order. Basis allows \$40,000 of the \$60,000 loss and suspends \$20,000. The amount at risk allows \$25,000 of that \$40,000 and suspends \$15,000. The passive activity rules then let the \$25,000 offset only passive income, so \$10,000 is deductible and \$15,000 is suspended as a passive loss; the wages cannot absorb it. Each suspended layer (\$20,000 + \$15,000 + \$15,000 = \$50,000) is tested again in a later year under the hurdle that stopped it.

```drawing
id: FIG-REG-00344
# Each hurdle stops a piece of Kai's loss
text: A running total: Loss, $60,000; over basis, minus $20,000; over the amount at risk, minus $15,000; over passive income, minus $15,000; deducted, $10,000.
bridge h=400 $
- (start) Loss | 60000
- Over basis | -20000
- Over the // amount at risk | -15000
- Over passive // income | -15000
- (total) Deducted | 10000
[phone]
table | Amount
- Loss | $60,000
- Over basis | (20,000)
- Over the amount at risk | (15,000)
- Over passive income | (15,000)
- (total) Deducted | $10,000
```

</MultipleChoice>

### Hurdle 1: Basis {/* #hurdle-1-basis */}

An owner cannot deduct losses greater than his or her **tax basis** in the entity, and basis cannot go below zero.

| Entity | What Basis Includes |
|---|---|
| **S corporation** | Stock basis (investment, plus income, less distributions and losses) **plus debt basis** from loans the shareholder made directly to the corporation |
| **Partnership** | Outside basis (built the same way) **plus** the partner's share of **all partnership liabilities**, recourse and nonrecourse |

<Picture name="hurdles" />

The difference in the second column is a favorite exam point. A partner's share of a bank loan to the partnership increases basis; an S corporation shareholder gets basis only from his or her own direct loans to the corporation, not from the corporation's borrowing, even if the shareholder guarantees it.

Two owners of an S corporation had each put in \$10,000. The corporation borrowed \$300,000 from a bank, the owners guaranteed the loan, and the two deducted more than \$10,000 each. In 1989, a [federal appeals court](https://law.resource.org/pub/us/case/reporter/F2/875/875.F2d.420.88-3129.html) held that they could not. "The guarantee is merely a promise to pay in the future if certain unfortunate events should occur," it said, and they had not paid anything on it.

> **Example:** Lee invested \$50,000 in an S corporation and has received no distributions. The corporation allocates a \$70,000 loss to Lee, who has made no loans to it. Lee may deduct only **\$50,000**. The other \$20,000 is suspended and carries forward indefinitely until Lee has new basis.

<MultipleChoice id="MCQ-REG-00524">

Eli has a 25% interest in Panda Partners, a general partnership, and works full time in its business. Panda's only liabilities are a \$60,000 bank loan for which the partners are personally liable and a \$20,000 nonrecourse loan secured by equipment, and Eli's share of each is 25%. Not counting liabilities, Eli's basis before the 2026 loss is \$10,000. Eli's share of Panda's 2026 ordinary loss is \$50,000. What amount of Eli's loss is suspended under the basis limitation?

- \$0
  > This adds all \$80,000 of partnership liabilities to Eli's basis. A partner's basis includes only his share of the liabilities, here 25%.
- [o] \$20,000
  > Eli's basis is \$10,000 plus his 25% share of both loans, \$15,000 + \$5,000, or \$30,000, so \$20,000 of the \$50,000 loss is suspended.
- \$25,000
  > This counts only Eli's share of the recourse loan. Nonrecourse debt is left out of the amount at risk, the next hurdle, but a partner's share of it is part of basis.
- \$40,000
  > This counts no liabilities, which is the rule for an S corporation shareholder who has made no loans. A partner's basis includes his share of all partnership liabilities.

A partner's basis includes his share of all partnership liabilities, recourse and nonrecourse: \$10,000 + 25% × \$60,000 + 25% × \$20,000 = \$30,000. Eli may deduct \$30,000 of the loss as far as the basis limit goes, and the other \$20,000 is suspended until he has new basis. The next hurdle then trims the \$30,000: his share of the nonrecourse loan is not at risk, so only \$25,000 clears the at-risk rules.

```drawing
id: FIG-REG-00345
# His share of both loans counts as basis
text: Bars to compare. Eli's basis: $30,000: $10,000 (before loans), $15,000 (bank loan, 25%) and $5,000 (equipment loan, 25%). Eli's share of the loss: $50,000: $30,000 (within basis) and $20,000 (suspended).
stack max=50000 Eli's basis: $30,000
- gray 10000 $10,000 ;; Before loans
- dark 15000 $15,000 ;; Bank loan, 25%
- dark 5000 $5,000 ;; Equipment loan, 25%
stack max=50000 Eli's share of the loss: $50,000
- gray 30000 $30,000 ;; Within basis
- green 20000 __$20,000__ ;; Suspended
```

</MultipleChoice>

### Hurdle 2: At Risk {/* #hurdle-2-at-risk-465 */}

<Picture name="loan" />

A loss that passes the basis test is next limited to the amount the taxpayer has **at risk** in the activity. The at-risk amount generally includes:

- Cash and the adjusted basis of property contributed
- Amounts borrowed for the activity for which the taxpayer is **personally liable**
- Amounts borrowed and secured by property **not used in the activity**
- **Qualified nonrecourse financing** for real estate (generally a commercial lender's loan secured by the real property)

Other **nonrecourse** debt does not count. That is the usual gap between basis and at risk: a partner's share of the partnership's nonrecourse debt adds to basis but not to the amount at risk.

> **Example:** Nora contributes \$20,000 cash to Grizzly Partners, which buys equipment with a nonrecourse loan; Nora's share of the loan is \$30,000. Her basis is \$50,000, but she has only \$20,000 at risk. If the partnership allocates her a \$35,000 loss, all of it clears the basis hurdle, but the at-risk rule allows only **\$20,000**. The other \$15,000 is suspended until her amount at risk increases.

```drawing
id: FIG-REG-00161
# Nora has $50,000 of basis, but only $20,000 at risk
text: Two bars on one scale. Nora's $50,000 basis is $20,000 of cash and $30,000 of nonrecourse debt, and only the cash is at risk. Of her $35,000 loss, the first $20,000 is deducted, and the other $15,000 waits.
slide: reg/9.8/risk/2
stack max=50000 Her basis: $50,000
- dark 20000 $20,000 ;; Cash, at risk
- gray 30000 $30,000 ;; Nonrecourse, not at risk
stack max=50000 Her loss: $35,000
- green 20000 $20,000 ;; Allowed
- (hatch) 15000 $15,000 ;; Waits
```

<MultipleChoice id="MCQ-REG-00525">

At the start of 2026, Rory contributes \$30,000 of cash to Polar Partners for a 25% interest. Rory's share of its liabilities is \$20,000 of recourse debt, for which Rory is personally liable, and \$40,000 of nonrecourse debt that is not qualified nonrecourse financing. Polar allocates Rory a \$100,000 ordinary loss for 2026. Rory materially participates, and the excess business loss limit does not apply. What amount of the loss may Rory deduct for 2026?

- \$30,000
  > This counts only the cash contributed. Rory is also at risk for the \$20,000 of recourse debt for which Rory is personally liable.
- [o] \$50,000
  > Rory's \$90,000 basis allows the first \$90,000 of the loss, but only \$50,000 (the cash plus the recourse debt) is at risk, so \$50,000 is deductible.
- \$90,000
  > This stops at the basis limit. A partner's share of ordinary nonrecourse debt adds to basis but not to the amount at risk.
- \$100,000
  > This deducts the whole loss. The loss is limited first to Rory's basis (\$90,000) and then to the amount at risk (\$50,000).

Rory's basis is the \$30,000 contribution plus the share of all partnership liabilities, \$20,000 + \$40,000, or \$90,000, so \$90,000 of the loss clears the basis hurdle and \$10,000 is suspended. The amount at risk counts cash and debt for which Rory is personally liable, but not ordinary nonrecourse debt: \$30,000 + \$20,000 = \$50,000. Rory deducts \$50,000, and the other \$40,000 that cleared the basis hurdle is suspended under the at-risk rules until the amount at risk increases. Because Rory materially participates, the passive activity rules do not limit the loss.

```drawing
id: FIG-REG-00346
# Nonrecourse debt is basis, but it is not at risk
text: Bars to compare. Rory's basis: $90,000: $30,000 (cash), $20,000 (recourse debt) and $40,000 (nonrecourse: not at risk). Rory's loss: $100,000: $50,000 (deducted), $40,000 (not at risk) and $10,000 (no basis).
stack max=100000 Rory's basis: $90,000
- dark 30000 $30,000 ;; Cash
- dark 20000 $20,000 ;; Recourse debt
- gray 40000 $40,000 ;; Nonrecourse: not at risk
stack max=100000 Rory's loss: $100,000
- green 50000 __$50,000__ ;; Deducted
- (hatch) 40000 $40,000 ;; Not at risk
- (hatch) 10000 $10,000 ;; No basis
```

</MultipleChoice>

### Hurdle 3: Passive Activity Losses {/* #hurdle-3-passive-activity-losses-469 */}

A **passive activity** is a trade or business in which the taxpayer does not **materially participate**, plus (generally) any rental activity. Losses from passive activities can offset only **passive income**. Unused passive losses are suspended and carried forward.

#### Material Participation {/* #material-participation */}

A taxpayer materially participates in an activity by meeting **any one** of seven tests:

| Test | Description |
|---|---|
| 1 | More than **500 hours** of participation during the year |
| 2 | The taxpayer's participation is **substantially all** of the participation by anyone |
| 3 | More than **100 hours**, and no less than any other individual |
| 4 | The activity is a significant participation activity (over 100 hours), and total participation in all such activities exceeds 500 hours |
| 5 | Material participation in **any 5 of the prior 10** years |
| 6 | For a personal service activity, material participation in **any 3 prior years** |
| 7 | Based on all the facts, participation on a **regular, continuous, and substantial** basis (more than 100 hours) |

The 500-hour test is the one most often tested. A question that says the taxpayer "worked full time" in the business or "devoted 600 hours" to it is telling you the taxpayer materially participates. A limited partner can generally meet only tests 1, 5, and 6.

The tests apply to a trade or business. A **rental activity** is passive however many hours the owner puts in, unless the owner is a **real estate professional**: someone who spends more than half of his or her working hours, and more than 750 hours, in real property businesses in which he or she materially participates. Someone with a full-time job outside real estate cannot qualify.

<MultipleChoice id="MCQ-REG-00526">

For which of the following individuals is the activity described a nonpassive activity for 2026?

- [o] Cora, who works 150 hours in a catering business where no one else works over 120 hours
  > Cora works more than 100 hours, and no other individual works more than she does, so she materially participates under the third test.
- Ann, a first-year owner who spends 90 hours reviewing reports from a store run by a full-time manager
  > Ann works fewer than 100 hours, the manager participates far more than she does, and as a first-year owner she has no earlier years to count, so she meets none of the material participation tests.
- Ben, a limited partner who works 300 hours in the partnership's business for the first time
  > A limited partner can generally meet only the 500-hour test or one of the tests based on prior years, and Ben meets neither.
- Dov, an engineer with a full-time job who works 600 hours managing his apartment building
  > A rental activity is passive regardless of hours unless the owner is a real estate professional, which Dov's full-time engineering job rules out.

Material participation turns a business activity into a nonpassive one, and any one of the seven tests is enough. Cora meets the third: more than 100 hours and not less than any other individual. Ann, a first-year owner with fewer than 100 hours, fails every test, Ben is a limited partner who meets none of the three tests open to him, and Dov's 600 hours do not matter because his activity is a rental. Dov may still deduct up to \$25,000 of rental losses if he actively participates and his modified AGI is low enough, but the activity remains passive.

```drawing
id: FIG-REG-00347
# More hours do not always mean participation
text: A table. Dov, landlord, Hours: 600; Material participation?: No, a rental is passive. Ben, limited partner, Hours: 300; Material participation?: No, he needs over 500. Cora, caterer, Hours: 150; Material participation?: Yes, the most of anyone. Ann, store owner, Hours: 90; Material participation?: No, the manager works more.
table Who | Hours | Material participation?
- Dov, landlord | 600 | No, a rental is passive
- Ben, limited partner | 300 | No, he needs over 500
- Cora, caterer | 150 | __Yes, the most of anyone__
- Ann, store owner | 90 | No, the manager works more
[phone]
table Who | Hours | Passive?
- Dov, landlord | 600 | Yes
- Ben, limited partner | 300 | Yes
- Cora, caterer | 150 | __No__
- Ann, store owner | 90 | Yes
```

</MultipleChoice>

#### The \$25,000 Rental Real Estate Allowance {/* #the-25000-rental-real-estate-allowance */}

<Picture name="sybil-tenants" />

An individual who owns at least 10% of a rental real estate activity and **actively participates** in it (a lower bar than material participation, met by approving tenants and setting rents) may deduct up to **\$25,000** of rental losses against nonpassive income each year. The allowance shrinks by 50% of modified AGI over \$100,000 and is gone at \$150,000. These amounts are fixed by statute. An MFS filer who lived with his or her spouse at any time during the year gets no allowance.

> **Example:** Sam actively participates in a rental property that produces a \$30,000 loss, and Sam's modified AGI is \$120,000. The allowance is reduced by 50% × (\$120,000 - \$100,000) = \$10,000, leaving \$15,000. Sam deducts **\$15,000** and suspends the other \$15,000.

```drawing
id: FIG-REG-00162
# The allowance shrinks as income goes up
text: A line chart of the rental allowance against modified AGI. It is $25,000 up to $100,000 of modified AGI, falls by 50 cents for each extra dollar, and is zero from $150,000. At Sam's $120,000, it is $15,000.
slide: reg/9.9/shrink/3
chart h=540 x=80..170 y=0..30000:10000 $ xt="80 $80, 100 $100, 120 $120, 150 $150" | phone: chart h=540 x=80..170 y=0..30000:10000 $ xt="100 $100, 120 $120, 150 $150"
- line green 80,25000 100,25000 at=83,27800 ;; $25,000
- line green 100,25000 150,0
- line green 150,0 170,0
- (ring@s1) dot dark 120,15000 at=126,18500 ;; Sam: $15,000
small Up: the most rental loss that Sam can deduct. Across: modified AGI, in thousands.
```

A case shows both rules at work. In 2007, a man worked about 1,900 hours at a nuclear power plant and also looked after seven rentals of his own. He deducted all of their \$40,490 loss as a real estate professional. By his own count, he had spent 645.5 hours on them, short of the more than 750 that the rule asks for, and in 2010 the [Tax Court](https://static.case.law/tc/135/html/0365-01.html) held that the time when he was only on call did not count. He did actively participate, so he got the allowance. His modified AGI was \$131,656, which left \$25,000 - 50% × \$31,656 = \$9,172.

<MultipleChoice id="MCQ-REG-00527">

In 2026, Carla owns a rental house outright and actively participates in managing it: she approves tenants, sets the rent, and arranges repairs. The house produces a \$28,000 net loss. Carla files single, her modified AGI is \$112,000, and she has no passive income. What amount of the rental loss may Carla deduct in 2026?

- \$0
  > This suspends the whole loss because Carla has no passive income. An owner who actively participates in rental real estate may deduct up to \$25,000 of rental losses against nonpassive income, an allowance that her MAGI reduces to \$19,000.
- \$9,000
  > This is the part of the loss that is suspended (\$28,000 - \$19,000), not the part Carla may deduct.
- [o] \$19,000
  > The \$25,000 allowance is reduced by 50% × (\$112,000 - \$100,000) = \$6,000, to \$19,000, and the \$28,000 loss exceeds it.
- \$25,000
  > This is the full allowance without the phase-out. The allowance is reduced by 50% of modified AGI over \$100,000.

Rental activities are passive, so Carla's loss could normally offset only passive income, and she has none. Because she owns at least 10% of the property and actively participates, she qualifies for the \$25,000 allowance, which shrinks by half of her MAGI over \$100,000: \$25,000 - 50% × \$12,000 = \$19,000. She deducts \$19,000 and suspends the other \$9,000, which carries forward until she has passive income or sells the house.

```drawing
id: FIG-REG-00348
# Income over $100,000 eats into the allowance
text: Bars to compare. The most Carla could have: $25,000: $19,000 (her allowance) and $6,000 (half of $12,000). Her rental loss: $28,000: $19,000 (deducted) and $9,000 (suspended).
stack max=28000 The most Carla could have: $25,000
- green 19000 $19,000 ;; Her allowance
- (hatch) 6000 $6,000 ;; Half of $12,000
stack max=28000 Her rental loss: $28,000
- green 19000 __$19,000__ ;; Deducted
- (hatch) 9000 $9,000 ;; Suspended
```

</MultipleChoice>

#### Disposing of a Passive Activity {/* #disposing-of-a-passive-activity */}

<Picture name="sybil-sells" />

When a taxpayer sells his or her **entire interest** in a passive activity to an unrelated party in a fully taxable transaction, all suspended losses from that activity are released and become deductible that year.

Other dispositions do not free the losses that way:

- A sale to a **related party**, such as a sibling, parent, or child, leaves the losses suspended until the related buyer sells the interest to an unrelated party.
- A **gift** adds the suspended losses to the basis of the interest in the donee's hands, and no one ever deducts them as losses.
- At **death**, the suspended losses are deductible on the decedent's final return only to the extent they exceed the step-up in the interest's basis.
- A sale of **part** of an interest does not release the losses, although they can offset any passive gain on that sale.

<MultipleChoice id="MCQ-REG-00528">

Nora owns a limited partnership interest in Kodiak Partners, which is a passive activity for her, and she has \$40,000 of suspended losses from it. She has no other passive activities. Which of the following 2026 transactions allows Nora to deduct all \$40,000 of the suspended losses in 2026?

- Nora gives her entire interest to her daughter
  > A gift does not release suspended losses. They are added to the daughter's basis in the interest instead.
- Nora sells her entire interest to her brother for its fair market value
  > A brother is a related party. The losses stay suspended until he sells the interest to an unrelated party.
- Nora sells half of her interest to an unrelated buyer for cash
  > The losses are released only on a disposition of the entire interest. Selling half leaves the losses suspended, except to offset any passive gain on the sale.
- [o] Nora sells her entire interest to an unrelated buyer for cash
  > A fully taxable sale of the entire interest to an unrelated party frees all suspended losses from the activity in the year of the sale.

The suspended losses are released when the taxpayer disposes of the entire interest in a fully taxable transaction with an unrelated party, because only then is the economic result of the activity final. A sale to a related party defers the losses until the related buyer sells to an outsider, a gift adds them to the donee's basis, and a partial sale leaves them suspended. Nora's sale of her entire interest to an unrelated buyer lets her deduct the \$40,000 against her other income in 2026.

```drawing
id: FIG-REG-00349
# What sets Nora's $40,000 free
text: Questions in order. Does she let go of the entire interest? If no: Still suspended. Is it a taxable sale? If no: A gift: added to the new basis. Is the buyer unrelated? If no: Suspended until her brother sells. At the end: All $40,000 is deductible.
fork
- Does she let go of the entire interest? | No > Still suspended
- Is it a taxable sale? | No > A gift: added to the new basis
- Is the buyer unrelated? | No > Suspended until her brother sells
- (end) All $40,000 is deductible
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00529">

Pia owned a limited partnership interest in Kodiak Partners, a passive activity for her, and had \$30,000 of suspended losses from it. She had no other passive activities. Pia died in 2026. At her death, her basis in the interest was \$50,000, and its fair market value, which becomes the basis of the heir who inherits it, was \$62,000. What amount of the suspended losses may be deducted on Pia's final return?

- \$0
  > This treats death like a gift, adding the suspended losses to the basis of the interest. At death, the losses are deductible to the extent they exceed the step-up in basis.
- \$12,000
  > This is the step-up in basis (\$62,000 - \$50,000), which is the part of the suspended losses that is lost. The deductible part is the excess of the losses over the step-up.
- [o] \$18,000
  > The \$30,000 of suspended losses exceeds the \$12,000 step-up in the interest's basis by \$18,000, which is deductible on the final return.
- \$30,000
  > This treats death like a fully taxable sale to an unrelated party. At death, the losses are deductible only to the extent they exceed the step-up in basis.

At death, suspended passive losses are deductible on the decedent's final return only to the extent they exceed the step-up in the interest's basis. The step-up is \$62,000 - \$50,000 = \$12,000, so \$30,000 - \$12,000 = \$18,000 is deductible, against any income on the final return. The other \$12,000 is never deducted by anyone, because the heir's higher basis already gives the same benefit.

```drawing
id: FIG-REG-00350
# What the heir's new basis covers is not deducted twice
text: A bar. Pia's suspended losses: $30,000: $12,000 (the step-up, $50,000 to $62,000) and $18,000 (deducted on her final return).
stack max=30000 Pia's suspended losses: $30,000
- (hatch) 12000 $12,000 ;; The step-up, $50,000 to $62,000
- green 18000 __$18,000__ ;; Deducted on her final return
```

</MultipleChoice>

#### Passive, Active, and Portfolio Income {/* #passive-active-and-portfolio-income */}

For the passive activity rules, income falls into three baskets. **Active income** includes wages and income from businesses in which the taxpayer materially participates. **Passive income** is net income from passive activities, including a gain on selling an interest in one. **Portfolio income** is interest, dividends, annuities, and royalties not earned in the ordinary course of a business, plus gains on property held for investment. Passive losses can offset only the passive basket, so they cannot shelter wages or portfolio income.

```drawing
id: FIG-REG-00163
# Three baskets of income
text: Three groups. Active income is wages and a business the taxpayer works in. Portfolio income is interest, dividends, and gains on investments. Passive income is most rentals and a business the taxpayer does not work in, and it is the only one that absorbs passive losses.
slide: reg/9.9/passive
buckets h=190
- ![pay-stubs] Active
  - Wages
  - A business you work in
- ![shares] Portfolio
  - Interest and dividends
  - Gains on investments
- ![rental] Passive
  - Most rentals
  - A business you do not work in
  - __Absorbs passive losses__
```

Portfolio income keeps its character even when it is earned inside a passive activity. If a limited partnership invests its spare cash in bonds or stock, a partner's share of the interest and dividends is portfolio income, not passive income, and it cannot absorb the partner's passive losses. That is one reason Schedule K-1 reports interest and dividends separately from the partnership's ordinary business income.

> **Example:** Gray has a \$30,000 loss from a limited partnership interest, \$8,000 of net income from another passive activity, \$12,000 of dividends, and \$5,000 of interest. Only the \$8,000 of passive income absorbs the loss. The other \$22,000 is suspended, even though Gray has \$17,000 of portfolio income.

<MultipleChoice id="MCQ-REG-00530">

Fern is a limited partner in Polar Partners and Grizzly Partners and participates in neither business. For 2026, Polar allocates her a \$40,000 ordinary loss, which clears the basis and at-risk limits, and Grizzly allocates her \$9,000 of ordinary business income and \$6,000 of interest from bonds held as an investment. Fern also has \$10,000 of qualified dividends in a brokerage account and \$90,000 of wages. What amount of the Polar loss is suspended under the passive activity rules for 2026?

- \$0
  > This lets the loss offset all of Fern's income, including her wages. Passive losses can offset only passive income.
- \$15,000
  > This treats the interest and the dividends as passive income. Interest and dividends are portfolio income, which passive losses cannot offset.
- \$25,000
  > This treats Grizzly's interest income as passive because Grizzly is a passive activity. Portfolio income keeps its character even when a passive activity earns it.
- [o] \$31,000
  > Only Grizzly's \$9,000 of ordinary business income is passive, so \$9,000 of the \$40,000 loss is deductible and \$31,000 is suspended.

Both partnerships are passive activities for Fern, a limited partner who does not participate. Polar's \$40,000 loss can offset only passive income, and her only passive income is Grizzly's \$9,000 of ordinary business income. The \$6,000 of interest on Grizzly's investment bonds is portfolio income even though a passive activity earned it, and her dividends are portfolio income too, so neither absorbs the loss. The wages are active income. Fern deducts \$9,000 of the loss and suspends \$40,000 - \$9,000 = \$31,000.

```drawing
id: FIG-REG-00351
# Only one kind of income can absorb the loss
text: A table. Grizzly's business, $9,000, Kind: Passive; Absorbs: $9,000. Grizzly's bond interest, $6,000, Kind: Portfolio; Absorbs: 0. Dividends, $10,000, Kind: Portfolio; Absorbs: 0. Wages, $90,000, Kind: Active; Absorbs: 0.
table Fern's income | Kind | Absorbs
- Grizzly's business, $9,000 | Passive | __$9,000__
- Grizzly's bond interest, $6,000 | Portfolio | 0
- Dividends, $10,000 | Portfolio | 0
- Wages, $90,000 | Active | 0
[phone]
table Income | Kind | Absorbs
- Business | Passive | __$9,000__
- Interest | Portfolio | 0
- Dividends | Portfolio | 0
- Wages | Active | 0
```

</MultipleChoice>

#### The Rental Allowance for Married Taxpayers {/* #the-rental-allowance-for-married-taxpayers */}

<Picture name="couple" />

The \$25,000 allowance belongs to the return, not to each spouse. A married couple filing jointly gets a single \$25,000 allowance, and the phase-out is measured with their combined modified AGI, starting at \$100,000.

Filing separately changes the numbers. As noted above, a spouse filing separately who lived with the other spouse at any time during the year gets no allowance at all. A spouse filing separately who **lived apart from the other spouse for the entire year** gets half of everything: an allowance of up to **\$12,500**, reduced by 50% of his or her own modified AGI over **\$50,000**, so it is gone at \$75,000. Like the amounts for other filers, these are fixed by statute.

> **Example:** Mae and her husband lived apart all year and file separate returns. Mae actively participates in a rental house that produces a \$16,000 loss, and her modified AGI is \$58,000. Her allowance is \$12,500 - 50% × (\$58,000 - \$50,000) = \$8,500. She deducts **\$8,500** and suspends the other \$7,500.

<MultipleChoice id="MCQ-REG-00531">

Cole and his wife, Bree, lived apart for all of 2026 and file separate returns. Cole owns a condominium that he rents out, and he actively participates in managing it. For 2026, the condominium produces a \$15,000 loss. Cole's modified AGI is \$62,000, and Bree's is \$40,000. Cole has no passive income. What amount of the rental loss may Cole deduct for 2026?

- \$0
  > This applies the rule for a separate filer who lived with his or her spouse at some time during the year. Cole and Bree lived apart all year, so Cole gets a reduced allowance.
- [o] \$6,500
  > Cole's \$12,500 allowance is reduced by 50% × (\$62,000 - \$50,000) = \$6,000, leaving \$6,500.
- \$12,500
  > This is the separate filer's full allowance, with no phase-out, as if the phase-out began at \$100,000. For a separate filer, it begins at \$50,000 of modified AGI.
- \$15,000
  > This uses the \$25,000 allowance and the \$100,000 threshold that apply to other filers. A married individual filing separately gets half of each.

A married individual who files separately and lived apart from his or her spouse for the entire year may deduct up to \$12,500 of rental losses with active participation, reduced by 50% of modified AGI over \$50,000. Cole's allowance is \$12,500 - 50% × (\$62,000 - \$50,000) = \$6,500, so he deducts \$6,500 and suspends the other \$8,500. Bree's income does not enter Cole's computation, because they file separately.

```drawing
id: FIG-REG-00352
# Half of everything, for a spouse who lives apart
text: A table. At the most, Most filers: $25,000; Cole: $12,500. Shrinks from income of, Most filers: 100,000; Cole: 50,000. Gone at, Most filers: 150,000; Cole: 75,000. Cole is $12,000 over: $12,500 - $6,000 = $6,500.
table Rental allowance | Most filers | Cole
- At the most | $25,000 | $12,500
- Shrinks from income of | 100,000 | 50,000
- Gone at | 150,000 | 75,000
small Cole is $12,000 over: $12,500 - $6,000 = $6,500.
[phone]
table Allowance | Most filers | Cole
- The most | $25,000 | $12,500
- Shrinks from | 100,000 | 50,000
- Gone at | 150,000 | 75,000
small Cole is $12,000 over: $12,500 - $6,000 = $6,500.
```

</MultipleChoice>

### Hurdle 4: Excess Business Loss {/* #hurdle-4-excess-business-loss-461l */}

<Picture name="shopkeeper" />

After the first three hurdles, a noncorporate taxpayer's **net business losses** for the year (business deductions minus business income and gains, combined across all businesses; wages do not count as business income) are deductible only up to an indexed threshold. The excess is disallowed for the year and carries forward as part of the taxpayer's **net operating loss**. The One Big Beautiful Bill Act (OBBBA) made this limit permanent (it was already scheduled to run through 2028) and reset the threshold to a lower base starting in 2026. For 2026, the threshold is \$256,000 (\$512,000 MFJ); for 2027, it is \$264,000 (\$528,000 MFJ).

> **Example:** In 2026, Morgan and Casey file jointly. After the basis, at-risk, and passive limits, Morgan has an \$800,000 net loss from a partnership in which Morgan materially participates, and the couple has no other business income. The excess business loss is \$800,000 - \$512,000 = **\$288,000**. They deduct \$512,000 in 2026, and the \$288,000 becomes an NOL carryforward.

All four hurdles can stop part of one loss. Say that Percy, who is single, has a \$500,000 share of a partnership's loss for 2026. He has \$420,000 of basis, \$360,000 at risk, and \$25,000 of income from another business that he does not work in. Basis stops \$80,000, and the at-risk rule stops \$60,000 more. If he does not materially participate in the partnership's business either, the passive rule allows only the \$25,000 that his passive income absorbs, and stops \$335,000.

If he does materially participate, the whole \$360,000 clears the third hurdle. His net business loss is then \$360,000 - \$25,000 = \$335,000, which is \$79,000 over the \$256,000 threshold. He uses the other \$281,000 of the loss, and the \$79,000 becomes an NOL carryforward.

```drawing
id: FIG-REG-00164
# Where Percy's $500,000 loss stops
text: Two bars of the same $500,000 loss. If Percy does not work there, basis stops $80,000, the at-risk rule $60,000, and the passive rule $335,000, so he uses $25,000. If he works there, the first two stop as much, the excess business loss rule stops $79,000, and he uses $281,000.
slide: reg/9.8/excess/4
stack max=500000 If he does not work there
- (hatch) 80000 $80,000 ;; Basis
- (hatch) 60000 $60,000 ;; At risk
- (hatch) 335000 $335,000 ;; Passive
- green 25000 $25,000 ;; Used
stack max=500000 If he works there
- (hatch) 80000 $80,000 ;; Basis
- (hatch) 60000 $60,000 ;; At risk
- (hatch) 79000 $79,000 ;; Threshold
- green 281000 $281,000 ;; Used
```

<MultipleChoice id="MCQ-REG-00532">

In 2026, Gwen, who files single, has a \$400,000 net loss from a sole proprietorship and \$60,000 of ordinary income from a partnership, both businesses in which she materially participates. She also has \$300,000 of wages and \$10,000 of interest income. The losses clear the basis, at-risk, and passive activity limits. For 2026, the excess business loss threshold is \$256,000 for a single filer. What is Gwen's excess business loss for 2026?

- \$0
  > This counts the wages as business income. Wages from employment are not taken into account, so they cannot absorb the business loss.
- [o] \$84,000
  > Gwen's net business loss is \$400,000 - \$60,000 = \$340,000, which exceeds the \$256,000 threshold by \$84,000.
- \$144,000
  > This ignores the partnership income. The limit applies to the net loss from all of Gwen's businesses combined.
- \$340,000
  > This disallows the whole net business loss. Only the part above the \$256,000 threshold is disallowed.

The excess business loss limit combines the income and deductions of all of a noncorporate taxpayer's trades or businesses: \$400,000 of loss less \$60,000 of income is a \$340,000 net business loss. Wages and interest do not count as business income. The excess over the \$256,000 threshold, \$84,000, is disallowed for 2026 and becomes part of Gwen's NOL carryforward, and the other \$256,000 offsets her wages and interest.

```drawing
id: FIG-REG-00353
# Only business income comes off the business loss
text: A running total: Business loss, $400,000; partnership income, minus $60,000; counts in 2026, minus $256,000; excess, $84,000. Her wages and interest are not in the computation.
bridge h=380 $
- (start) Business // loss | 400000
- Partnership // income | -60000
- Counts // in 2026 | -256000
- (total) Excess | 84000
small Her wages and interest are not in the computation.
[phone]
table | Amount
- Business loss | $400,000
- Partnership income | (60,000)
- Counts in 2026 | (256,000)
- (total) Excess | $84,000
small Her wages and interest are not in the computation.
```

</MultipleChoice>

#### Working Out an Excess Business Loss {/* #working-out-an-excess-business-loss */}

<Picture name="planetarium" />

The limit looks at business alone, and at all of the taxpayer's businesses together:

- **Counted:** the income and deductions of every trade or business, including shares from partnerships and S corporations, once each loss has cleared the first three hurdles.
- **Left out:** wages and anything else earned as an employee, interest and dividends from investments, the standard deduction, and any NOL or QBI deduction.
- **Capital gains and losses:** a capital loss never counts as a business deduction here. Capital gains count as business income only up to the smaller of the net gain on the businesses' own capital assets and the taxpayer's net gain on all capital assets, short-term and long-term together.

> **Example:** Celeste, who is single, teaches astronomy at a university for \$180,000 of wages. She also owns and runs a planetarium as a sole proprietor, and in 2026 it loses \$356,000. The loss clears the first three hurdles.
>
> | Celeste in 2026 | Amount |
> |---|---:|
> | Net loss from all of her businesses | \$356,000 |
> | Less: the threshold for 2026 | (256,000) |
> | **Excess business loss** | **\$100,000** |
>
> She uses the other \$256,000 this year. Her wages do not make the \$100,000 any smaller.

Change one fact at a time, and the excess moves:

- **A second business.** If Celeste also owned a telescope shop with \$30,000 of net income, her net business loss would be \$356,000 - \$30,000 = \$326,000, and the excess **\$70,000**.
- **A joint return.** If she filed jointly with a spouse whose bakery earned \$50,000, the couple's net business loss would be \$306,000. That is under the \$512,000 threshold for a joint return, so nothing would be excess.
- **Separate returns.** If that couple filed separately, Celeste would have the \$256,000 threshold and none of the bakery's income, so \$100,000 would be excess again.

```drawing
id: FIG-REG-00165
# The same loss, on one return or two
text: On a joint return, a net business loss of $306,000 is under the $512,000 threshold, so all of it counts this year. On her own separate return, $256,000 of the $356,000 loss counts and $100,000 is over the threshold.
slide: reg/9.10/facts/3
stack max=600000 One joint return: a net loss of $306,000
- green 306000 $306,000 ;; All of it counts
- (mark) 512000 The most: $512,000
stack max=600000 Her own separate return: a loss of $356,000
- green 256000 $256,000 ;; Counts
- (hatch) 100000 $100,000 ;; __=yellow Too much__
[phone]
stack max=356000 One joint return: a net loss of $306,000
- green 306000 $306,000 ;; All of it counts, under $512,000
stack max=356000 Her own separate return: a loss of $356,000
- green 256000 $256,000 ;; Counts
- (hatch) 100000 $100,000 ;; __=yellow Too much__
```

On Form 1040, the whole loss goes on Schedule C and Schedule 1, line 3. Form 461 then works out the excess, which is added back on Schedule 1, line 8p. In the next year it is part of an NOL deduction, which this limit leaves out, so the same dollars are not tested at this hurdle twice.

<MultipleChoice id="MCQ-REG-01356">

In 2026, Hugo, who files single, has a \$420,000 ordinary loss from a sole proprietorship that he runs. The business also sells one of its own capital assets at a \$50,000 gain, and Hugo sells stock held as an investment at a \$20,000 loss. He earns \$90,000 of wages. The business loss clears the basis, at-risk, and passive activity limits, and the excess business loss threshold is \$256,000. What is Hugo's excess business loss for 2026?

- \$44,000
  > This also subtracts the \$90,000 of wages. Wages are not business income for this limit, so they cannot shrink the net business loss.
- \$114,000
  > This counts the whole \$50,000 gain. A business's capital gain counts only up to the taxpayer's net gain on all capital assets, here \$30,000.
- [o] \$134,000
  > Only \$30,000 of the gain counts, so the net business loss is \$420,000 - \$30,000 = \$390,000, which is \$134,000 over the threshold.
- \$164,000
  > This leaves out the gain. A gain on the business's own capital asset does count as business income, up to the net gain on all capital assets.

The limit compares the net loss from all of Hugo's businesses with the threshold. Capital gains count as business income only up to the smaller of two amounts: the \$50,000 net gain on the business's own capital assets, and his net gain on all capital assets, \$50,000 - \$20,000 = \$30,000. The net business loss is \$420,000 - \$30,000 = \$390,000, and the excess over \$256,000 is \$134,000. The stock loss is not a business deduction, and the wages do not count.

```drawing
id: FIG-REG-00354
# Only $30,000 of the $50,000 gain counts
text: Bars to compare. Gain on the business's own asset: $50,000. Gain on all of Hugo's capital assets: $30,000 (the smaller amount counts) and $20,000 (loss on the stock). $420,000 - $30,000 - $256,000 = $134,000.
stack max=50000 Gain on the business's own asset
- gray 50000 $50,000
stack max=50000 Gain on all of Hugo's capital assets
- green 30000 __$30,000__ ;; The smaller amount counts
- (hatch) 20000 $20,000 ;; Loss on the stock
small $420,000 - $30,000 - $256,000 = $134,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01357">

Ivy and Noel are married. In 2026, Ivy has a \$340,000 net loss from a business that she runs, and Noel has \$45,000 of net income from a business that he runs and \$200,000 of wages. The loss clears the basis, at-risk, and passive activity limits. The excess business loss threshold is \$512,000 on a joint return and \$256,000 on a separate return. What is the couple's total excess business loss if they file separately and if they file jointly, respectively?

- \$0; \$0
  > This uses the \$512,000 threshold on Ivy's separate return too. A separate return gets only \$256,000, so \$84,000 of her loss is over it.
- \$39,000; \$0
  > This nets Noel's income against Ivy's loss on her separate return. If they file separately, his business income stays on his return.
- [o] \$84,000; \$0
  > On her own return, Ivy's \$340,000 loss is \$84,000 over \$256,000. On a joint return, the net loss of \$295,000 is under \$512,000.
- \$84,000; \$39,000
  > This compares the couple's net loss of \$295,000 with the separate threshold. A joint return has a \$512,000 threshold.

If they file separately, Ivy's return has only her business: \$340,000 - \$256,000 = \$84,000 of excess business loss, and Noel's return has no business loss. If they file jointly, the businesses of both spouses are combined, \$340,000 - \$45,000 = \$295,000, and the threshold is \$512,000, so nothing is over it. Noel's wages do not count as business income on either return.

```drawing
id: FIG-REG-00355
# A joint return helps in two ways
text: Bars to compare. Ivy's separate return: a $340,000 loss: $256,000 (counts this year) and $84,000 (excess). One joint return: a $295,000 net loss: $295,000 (all of it counts, under $512,000).
stack max=512000 Ivy's separate return: a $340,000 loss
- gray 256000 $256,000 ;; Counts this year
- green 84000 __$84,000__ ;; Excess
stack max=512000 One joint return: a $295,000 net loss
- gray 295000 $295,000 ;; All of it counts, under $512,000
```

</MultipleChoice>

---

## Hobby Losses {/* #hobby-losses-183 */}

<Picture name="honey" />

If an activity is **not engaged in for profit**, its losses cannot offset other income. Whether there is a profit motive depends on all the facts. The regulations list nine factors, none of them decisive:

1. The manner in which the activity is carried on (businesslike records, separate accounts)
2. The expertise of the taxpayer or the taxpayer's advisors
3. The time and effort the taxpayer spends
4. The expectation that assets will appreciate
5. The taxpayer's success in similar activities
6. The activity's history of income or losses
7. The amount of any occasional profits
8. The taxpayer's financial status (other income to absorb losses)
9. Elements of personal pleasure or recreation

An activity that shows a profit in **3 of the last 5 years** (2 of 7 for horse breeding, training, showing, or racing) is presumed to be engaged in for profit. The presumption can be rebutted, and a taxpayer who misses it can still prove a profit motive.

<Picture name="horses" />

A couple in Illinois bred Tennessee Walking Horses and reported a loss in every year from 1994 to 2009 but one. For 2003 to 2005 alone, they deducted about \$430,000 of those losses. In 2016, a [federal appeals court](https://static.case.law/f3d/811/html/0890-01.html) agreed with the IRS that they had not run it for profit. Their records were poor, and as the losses went on, not much changed.

```drawing
id: FIG-REG-00166
# Sixteen years of horses, and one profit
text: Sixteen blocks, one for each year from 1994 to 2009. Only 1997 is green, for a profit of $1,500. The other fifteen years are losses.
slide: reg/6.9/motive/4
blocks 16 ;; 1994 | 2009
- gray 3
- green 1
- gray 12
text The one profit, in 1997: $1,500
```

Once an activity is a hobby, its gross income is fully taxable as other income on Schedule 1, and its expenses are **not deductible at all**. For a hobby that sells goods, gross income is sales minus the cost of the goods sold, because that cost reduces gross receipts rather than being deducted; every other expense is lost. Before 2018, hobby expenses were miscellaneous itemized deductions subject to the 2% floor; that category was suspended for 2018 through 2025, and OBBBA eliminated it permanently.

> **Example:** Alex breeds show dogs as a hobby, selling puppies for \$8,000 and spending \$15,000 on the activity. Alex reports the \$8,000 as income and deducts **none** of the expenses, so the hobby adds \$8,000 to taxable income even though it lost money.

<MultipleChoice id="MCQ-REG-00533">

In 2026, Rowan makes pottery and sells it at craft fairs, an activity not engaged in for profit. Rowan's sales are \$9,000. The clay, glazes, and kiln firing for the pieces sold cost \$3,000, and Rowan spends another \$7,000 on booth fees and travel to the fairs. What amount from the activity should Rowan include in gross income for 2026?

- \$0
  > This deducts all of the expenses, which would leave a \$1,000 loss. Other than the cost of goods sold, hobby expenses are not deductible at all.
- \$2,000
  > This subtracts the booth fees and travel instead of the cost of goods sold. Only the cost of the goods sold reduces hobby gross income.
- [o] \$6,000
  > For a hobby that sells goods, gross income is sales less the cost of the goods sold: \$9,000 - \$3,000. The booth fees and travel are not deductible.
- \$9,000
  > This ignores the cost of goods sold. That cost reduces gross receipts in computing gross income, even for a hobby.

Income from an activity not engaged in for profit is included in gross income on Schedule 1, but the activity's expenses are not deductible. Cost of goods sold is different: it is not a deduction but a reduction of gross receipts in figuring gross income. Rowan's gross income from the activity is \$9,000 - \$3,000 = \$6,000, and the \$7,000 of booth fees and travel produces no deduction, even though the activity lost money overall.

```drawing
id: FIG-REG-00356
# Only the cost of the goods comes off
text: Bars to compare. Rowan's sales: $9,000: $3,000 (cost of the pieces sold) and $6,000 (gross income). Booth fees and travel: $7,000: No deduction.
stack max=9000 Rowan's sales: $9,000
- gray 3000 $3,000 ;; Cost of the pieces sold
- green 6000 __$6,000__ ;; Gross income
stack max=9000 Booth fees and travel: $7,000
- (hatch) 7000 No deduction
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00534">

Four taxpayers each have a net loss from an activity for 2026. Which of the following has an activity that is presumed to be engaged in for profit?

- [o] Ana, who breeds and races horses and had a profit in 2 of the last 7 years
  > For an activity of breeding, training, showing, or racing horses, a profit in 2 of the last 7 years is enough for the presumption.
- Ben, who breeds show dogs and had a profit in 2 of the last 7 years
  > The 2-of-7 test applies only to horses. Dog breeding is held to the general test, a profit in 3 of the last 5 years.
- Cal, who sells photographs and had a profit in 2 of the last 5 years
  > The general presumption requires a profit in 3 of the last 5 years. Cal can still try to prove a profit motive from all the facts, but he is not presumed to have one.
- Dee, who restores furniture and keeps a written business plan but has had no profits
  > A business plan is one of the factors that can show a profit motive, but the presumption depends on profitable years, and Dee has none.

An activity is presumed to be engaged in for profit if it shows a profit in 3 of the last 5 years, or 2 of the last 7 for breeding, training, showing, or racing horses. Only Ana meets a test. The others may still prove a profit motive under the nine factors, but they have to make that case without the presumption, and the IRS may rebut even a presumption with contrary facts.

```drawing
id: FIG-REG-00357
# Only horses have the easier test
text: A table. Ana, horses, Profit years: 2 of the last 7; Needs: 2 of 7. Ben, dogs, Profit years: 2 of the last 7; Needs: 3 of 5. Cal, photographs, Profit years: 2 of the last 5; Needs: 3 of 5. Dee, furniture, Profit years: None; Needs: 3 of 5.
table Who | Profit years | Needs
- Ana, horses | 2 of the last 7 | __2 of 7__
- Ben, dogs | 2 of the last 7 | 3 of 5
- Cal, photographs | 2 of the last 5 | 3 of 5
- Dee, furniture | None | 3 of 5
[phone]
table Who | Profits | Needs
- Ana, horses | 2 of 7 | __2 of 7__
- Ben, dogs | 2 of 7 | 3 of 5
- Cal, photos | 2 of 5 | 3 of 5
- Dee, furniture | None | 3 of 5
```

</MultipleChoice>

### A Hobby's Income and Costs on the Return {/* #a-hobbys-income-and-costs-on-the-return */}

The cost of goods sold helps only a hobby that sells goods. A hobby that provides a service has no goods, so everything it takes in is income.

> **Example:** Cora takes people fishing on her boat on weekends and sells lures that she makes, for fun rather than for profit. In 2026, she takes in \$5,000 from the trips and \$3,000 from the lures, which cost her \$1,000 to make. She also spends \$12,000 on the boat, fuel, and dock fees.
>
> | Cora in 2026 | As a hobby | As a business |
> |---|---:|---:|
> | Fishing trips | \$5,000 | \$5,000 |
> | Lures, less what they cost to make | 2,000 | 2,000 |
> | Boat, fuel, and dock | 0 | (12,000) |
> | **On her return** | **\$7,000** | **(\$5,000)** |
>
> Cora is out \$5,000 either way. As a hobby, the activity puts \$7,000 of income on Schedule 1, line 8j, and the \$12,000 is lost for good. As a business, it goes on Schedule C, and the \$5,000 loss offsets her other income, subject to the usual hurdles.

<MultipleChoice id="MCQ-REG-01358">

On weekends in 2026, Nolan leads photography walks and sells prints. He receives \$4,000 for the walks and \$2,500 for the prints, which cost him \$900 to make. He also spends \$9,000 on equipment rental, permits, and travel. If the activity is a business, no loss limit applies to it. By what amount is Nolan's adjusted gross income higher if the activity is not engaged in for profit than if it is a business?

- \$3,400
  > This only takes away the loss that a business would show. A hobby also adds its own income of \$5,600 to adjusted gross income.
- \$5,600
  > This is the income that a hobby adds. It leaves out the \$3,400 loss that would have reduced adjusted gross income if the activity were a business.
- [o] \$9,000
  > A hobby adds \$5,600 of income, and a business would subtract a \$3,400 loss. The gap is the \$9,000 of expenses that a hobby cannot deduct.
- \$9,900
  > This treats the \$900 cost of the prints as lost too. Cost of goods sold reduces gross receipts, so it counts even for a hobby.

Either way, gross income is \$4,000 + (\$2,500 - \$900) = \$5,600. The walks are a service, so no cost of goods sold goes against them. As a business, the activity deducts the \$9,000 and shows a \$3,400 loss, which reduces Nolan's other income. As a hobby, it deducts none of the \$9,000, so the \$5,600 is added to adjusted gross income. The difference is \$5,600 + \$3,400 = \$9,000.

```drawing
id: FIG-REG-00358
# A hobby keeps its income and loses its costs
text: A table. Gross income, Business: $5,600; Hobby: $5,600. Other costs, Business: (9,000); Hobby: 0. Effect on his income, Business: ($3,400); Hobby: $5,600. From $3,400 down to $5,600 up is a difference of $9,000.
table Nolan's activity | Business | Hobby
- Gross income | $5,600 | $5,600
- Other costs | (9,000) | 0
- (total) Effect on his income | ($3,400) | $5,600
small From $3,400 down to $5,600 up is a difference of $9,000.
```

</MultipleChoice>

### Showing a Profit Motive {/* #showing-a-profit-motive */}

Under the nine factors, what the taxpayer does counts for more than what the taxpayer says. A reasonable expectation of profit is not required, but the facts must show a real objective of making one, and a small chance of a large profit can be enough. Losses in the first years do not by themselves count against an activity, and neither do losses from bad luck, such as a storm, a fire, or a weak market. Losses that go on past that point, with nothing changed, do.

<Picture name="boat" />

Say that Cora has lost money on her boat in each of the last 5 years. Nothing is presumed in her favor, but she can still show a profit motive with the facts. A separate bank account, complete books, prices that cover her costs, a course in guiding, and dropping the trips that lose the most would all point to a business. A large salary from another job, no records, and trips on which she mostly fishes with friends would point to a hobby.

The presumption looks at the 5 tax years ending with the current one, or 7 for horses, so an activity that starts with losses cannot meet it in its first years. The owner may elect on **Form 5213** to postpone the question until the end of the fourth tax year after the year the activity began (the sixth for horses). The form is due within 3 years after the due date of the return for that first year, or within 60 days after the IRS gives notice that it proposes to disallow the deductions, if that comes sooner. The price is time: for the activity's deductions, the IRS then has until 2 years after the due date of the return for the last year in that period.

<MultipleChoice id="MCQ-REG-01359">

Opal, a calendar-year taxpayer, starts keeping bees and selling honey in 2026, and she expects losses in the first years. She makes a timely election on Form 5213 to postpone the decision on whether the activity is engaged in for profit. Which of the following is an effect of the election?

- [o] The IRS generally waits until the end of 2030 to decide the question
  > The election postpones the question until the end of the fourth tax year after the year the activity began, 2026.
- The activity is presumed to be engaged in for profit through the end of 2030
  > The election only postpones the question. The presumption still takes a profit in 3 of 5 years, and without it Opal must show a profit motive from the facts.
- The losses are suspended until a year in which the activity shows a profit
  > The election does not suspend losses. Opal reports them each year, and the IRS may disallow them later if the activity turns out to be a hobby.
- The IRS has the usual time after each return to assess tax on the activity
  > The election gives the IRS more time: until 2 years after the due date of the return for the last year in the period.

An activity that starts with losses cannot meet the presumption, a profit in 3 of the last 5 years, in its first years. Form 5213 lets the owner postpone the question until the end of the fourth tax year after the year the activity began (the sixth for horses), here the end of 2030. The price is time: for the activity's deductions, the IRS then has until 2 years after the due date of the 2030 return to assess tax. The election proves nothing about the profit motive.

```drawing
id: FIG-REG-00359
# The election buys time, for Opal and for the IRS
text: A timeline. 2026: Opal starts. End of 2030: The IRS decides. April 2033: Last day to assess. A period: The question waits. A period: IRS may still act.
timeline 2026..2033.3
- 2026 w=340 2026 ;; Opal starts
- 2031 w=340 End of 2030 ;; The IRS decides
- 2033.3 w=340 April 2033 ;; Last day to assess
- span green 2026..2031 The question waits
- span gray 2031..2033.3 IRS may still act
```

</MultipleChoice>

---

## Wash Sales {/* #wash-sales-1091 */}

A **wash sale** occurs when a taxpayer sells stock or securities at a loss and acquires **substantially identical** stock or securities within **30 days before or after** the sale, a 61-day window that includes the sale date.

| Rule | Detail |
|---|---|
| Effect | The loss is **disallowed**, not lost forever |
| Basis | The disallowed loss is added to the basis of the replacement shares |
| Holding period | The holding period of the shares sold tacks on to the replacement shares |
| Scope | Applies only to losses, not gains, and not to a dealer's sales in the ordinary course of business |

> **Example:** On November 10, Jordan sells 100 shares of Panda Industries stock at a \$4,000 loss. On November 28, Jordan buys 100 shares of Panda Industries for \$6,000. The \$4,000 loss is disallowed, and Jordan's basis in the new shares is \$6,000 + \$4,000 = **\$10,000**.

The window counts calendar days and ignores the end of the tax year. A loss sale in late December followed by a purchase in early January is a wash sale, so the loss is disallowed on the return for the year of the sale.

The statute covers "stock or securities." Under current law, no statute or guidance extends it to digital assets such as bitcoin that are not securities, so a taxpayer may sell such an asset at a loss and buy it back right away and still deduct the loss.

<MultipleChoice id="MCQ-REG-00535">

On December 20, 2026, Casey sells 100 shares of Grizzly Inc. stock for \$8,000. Casey bought the shares in 2024 for \$11,000. On January 10, 2027, Casey buys 100 shares of Grizzly Inc. stock for \$8,500. What is Casey's basis in the shares bought on January 10, 2027?

- \$8,000
  > This is the amount Casey received for the shares sold, not the cost of the new shares. Replacement shares start from their own \$8,500 cost, plus the disallowed loss.
- \$8,500
  > This is the cost of the new shares alone. The purchase falls within 30 days after the sale, so the \$3,000 loss is disallowed and added to their basis, even though the purchase is in the next tax year.
- \$11,000
  > This carries over the basis of the shares sold. Under the wash sale rule, the replacement shares take their own cost plus the disallowed loss.
- [o] \$11,500
  > The \$3,000 loss on the December sale is disallowed because Casey bought identical stock 21 days later, and it is added to the \$8,500 cost of the new shares.

Casey's \$3,000 loss (\$11,000 of basis less \$8,000 of proceeds) is a wash sale, because Casey bought substantially identical stock within 30 days after the sale. The window ignores the year-end, so the 2026 loss is disallowed even though the purchase is in 2027. The disallowed loss is added to the cost of the replacement shares, \$8,500 + \$3,000 = \$11,500, and their holding period includes the time Casey held the shares sold, so they are already long-term.

```drawing
id: FIG-REG-00360
# The 30 days run on past December 31
text: A timeline. December 20: Sold at a $3,000 loss. December 31. January 10: Bought for $8,500. January 19. A period: 30 days after the sale. New basis: $8,500 + $3,000 = $11,500.
timeline -2..32 pad=40
- 0 w=340 December 20 ;; Sold at a $3,000 loss
- 11 w=340 December 31
- 21 w=340 __January 10__ ;; Bought for $8,500
- 30 w=340 January 19
- span gray 0..30 30 days after the sale
small New basis: $8,500 + $3,000 = $11,500
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00536">

Each of the following taxpayers, none of them a dealer, sold an asset at a loss in late 2026. Which of them may deduct the loss on his or her 2026 return?

- Ann, who sold Polar Co. stock after buying identical shares 20 days earlier
  > The wash sale window runs 30 days before the sale as well as after it, so buying identical shares 20 days earlier disallows the loss.
- Ben, who sold Polar Co. stock on December 28 and bought identical shares on January 5
  > The window counts calendar days and ignores the year-end. The January purchase falls within 30 days, so the 2026 loss is disallowed.
- Cal, who sold a Polar Co. bond and bought an identical bond 10 days later
  > The rule covers stock or securities, and a bond is a security. Buying an identical bond within 30 days disallows the loss.
- [o] Dee, who sold bitcoin and bought the same amount of bitcoin the next day
  > The wash sale rule applies to stock or securities. Under current law it does not reach a digital asset such as bitcoin that is not a security.

A loss on stock or securities is disallowed when the taxpayer acquires substantially identical stock or securities within 30 days before or after the sale, whatever the tax year of the purchase. Ann, Ben, and Cal all did so; their losses are added to the basis of the replacement shares or bond. No statute or guidance extends the rule to digital assets that are not securities, so Dee deducts the bitcoin loss even though she bought back right away.

```drawing
id: FIG-REG-00361
# A wash sale needs a security
text: A table. Ann, stock, Bought the same: 20 days before; Loss: Disallowed. Ben, stock, Bought the same: 8 days after, in January; Loss: Disallowed. Cal, a bond, Bought the same: 10 days after; Loss: Disallowed. Dee, bitcoin, Bought the same: The next day; Loss: Deductible.
table Who sold | Bought the same | Loss
- Ann, stock | 20 days before | Disallowed
- Ben, stock | 8 days after, in January | Disallowed
- Cal, a bond | 10 days after | Disallowed
- Dee, __bitcoin__ | The next day | __Deductible__
[phone]
table Who sold | Bought again | Loss
- Ann, stock | 20 days before | No
- Ben, stock | 8 days after | No
- Cal, a bond | 10 days after | No
- Dee, bitcoin | The next day | __Yes__
```

</MultipleChoice>

### Partial Replacements and Purchases by a Spouse {/* #partial-replacements-and-purchases-by-a-spouse */}

<Picture name="finn-sorts" />

The wash sale rule disallows a loss only to the extent the shares are replaced. When the taxpayer buys back fewer shares than were sold, the loss is split per share: the loss on the number of shares bought back is disallowed and added to their basis, and the loss on the rest is deductible.

The rule also looks beyond the taxpayer's own brokerage account. A purchase of substantially identical stock by the taxpayer's spouse, or by a corporation the taxpayer controls, triggers it just as the taxpayer's own purchase does, and so does a purchase inside the taxpayer's IRA, where the disallowed loss is lost for good (see [Determination of Basis](../property-transactions/determination-of-basis.md#replacement-shares-bought-in-an-ira)). Ordinarily, stock of a different company is not substantially identical, even a competitor's in the same industry, so a taxpayer may sell one company's shares at a loss, buy another's right away, and still deduct the loss.

> **Example:** Rafe owns 200 shares of Polar Co. stock that cost \$10,000, or \$50 a share, and sells all 200 for \$6,000, a \$4,000 loss (\$20 a share). Two weeks later he buys 50 Polar shares for \$1,600. The loss on 50 shares, \$1,000, is disallowed and added to the new shares' basis, which becomes \$2,600, and Rafe deducts the other \$3,000. The same \$1,000 would be disallowed if his wife had bought the 50 shares instead.

```drawing
id: FIG-REG-00167
# Only the shares that Rafe replaces are a wash sale
text: A bar of the 200 shares that Rafe sold. The loss on 150 of them, $3,000, is deducted. The loss on the 50 he replaced, $1,000, goes into the basis of the new shares.
stack max=200 200 shares sold at a loss of $20 each
- green 150 150 shares: $3,000 ;; Deducted
- (hatch) 50 50 shares: $1,000 ;; Added to basis
```

<MultipleChoice id="MCQ-REG-00537">

On October 10, 2026, Abe sells 300 shares of Grizzly Inc. stock for \$9,000. He bought the shares in 2024 for \$15,000. On October 25, 2026, he buys 100 shares of Grizzly Inc. stock for \$3,200. Abe also has a \$12,000 long-term capital gain from other sales in 2026. What amount of loss on the October 10 sale is allowed for 2026?

- \$0
  > This disallows the whole loss. Abe replaced only 100 of the 300 shares, so only the loss on 100 shares is disallowed.
- \$2,000
  > This is the loss on the 100 shares Abe bought back, which is the part disallowed and added to their basis, not the part allowed.
- [o] \$4,000
  > The loss is \$20 a share. The loss on the 200 shares not replaced, 200 × \$20, is allowed; the loss on the 100 shares bought back is disallowed.
- \$6,000
  > This allows the whole loss, as if buying back fewer shares than were sold avoided the rule. Buying 100 shares within 30 days makes a wash sale of 100 of the shares sold.

Abe's loss is \$15,000 - \$9,000 = \$6,000, or \$20 a share. He bought 100 substantially identical shares 15 days after the sale, so the loss on 100 shares, \$2,000, is disallowed and added to the basis of the new shares, \$3,200 + \$2,000 = \$5,200. The loss on the other 200 shares, \$4,000, is allowed, and his \$12,000 gain absorbs it, so the \$3,000 limit on a net capital loss does not come into play.

```drawing
id: FIG-REG-00362
# 100 new shares hold back the loss on 100 old ones
text: Bars to compare. Abe's loss on 300 shares: $6,000: $4,000 (200 shares: allowed) and $2,000 (100 shares: held back). Basis of the 100 new shares: $5,200: $3,200 (what he paid) and $2,000 (the loss, for later).
stack max=6000 Abe's loss on 300 shares: $6,000
- green 4000 __$4,000__ ;; 200 shares: allowed
- dark 2000 $2,000 ;; 100 shares: held back
stack max=6000 Basis of the 100 new shares: $5,200
- gray 3200 $3,200 ;; What he paid
- dark 2000 $2,000 ;; The loss, for later
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00538">

Four taxpayers each sell Polar Co. stock at a loss on November 10, 2026. Which of the following has a loss that is disallowed under the wash sale rule?

- Ana, who buys Polar Co. stock on December 20
  > December 20 is 40 days after the sale, outside the 30-day window, so Ana's loss is allowed.
- Ben, who buys stock of Bear Co., a competitor in the same industry, on November 12
  > Stock of a different company is ordinarily not substantially identical, even when the two companies compete in the same industry.
- [o] Cy, whose wife buys Polar Co. stock in her own account on November 20
  > A purchase of substantially identical stock by the taxpayer's spouse within the window disallows the loss as if the taxpayer had made it.
- Di, who had bought additional Polar Co. shares on September 25
  > September 25 is 46 days before the sale, outside the 30 days before it, so the earlier purchase does not make a wash sale.

The wash sale window runs from 30 days before the sale to 30 days after it, here October 11 through December 10, 2026, and it reaches purchases by the taxpayer's spouse as well as the taxpayer. Cy's wife bought Polar stock 10 days after his sale, so his loss is disallowed. Ana's and Di's purchases fall outside the window, and Ben bought stock of a different company, which is not substantially identical.

```drawing
id: FIG-REG-00363
# Only one purchase of Polar stock falls in the window
text: A timeline. September 25: Di buys. October 11. November 10: They all sell. November 20: Cy's wife buys. December 10. December 20: Ana buys. A period: The wash sale window.
timeline -48..42 pad=40
- -46 w=330 September 25 ;; Di buys
- -30 ^ w=330 October 11
- 0 w=330 November 10 ;; They all sell
- 10 ^ w=330 __November 20__ ;; Cy's wife buys
- 30 w=330 December 10
- 40 ^ w=330 December 20 ;; Ana buys
- span green -30..30 The wash sale window
```

</MultipleChoice>

---

## Personal-Use Property {/* #personal-use-property */}

A loss on the sale of **personal-use property**, such as a personal residence, car, or boat, is **never deductible**. A gain on the same property is taxable. (A casualty loss on personal-use property is the narrow exception, covered in [Adjustments and Deductions](./adjustments-and-deductions.md).)

| Property Type | Gain | Loss |
|---|---|---|
| Personal use | Taxable (capital gain) | **Not deductible** |
| Investment | Taxable (capital gain) | Deductible (capital loss) |
| Business | Taxable (§1231 or ordinary) | Deductible (§1231 or ordinary) |

> **Example:** Kim sells the car she drove to work and on vacations for \$9,000. It cost her \$30,000. The \$21,000 loss is nondeductible. If she had sold the car for more than \$30,000, the gain would be a taxable capital gain.

<MultipleChoice id="MCQ-REG-00539">

In 2026, Wes, who files single, sells three assets, each owned for more than one year: the car he drove to work and on vacations, which cost \$28,000, for \$10,000; a sailboat he used for weekend recreation, which cost \$12,000, for \$15,000; and Polar Co. stock he held as an investment, which cost \$9,000, for \$4,000. What is Wes's net capital gain or loss for 2026?

- (\$20,000)
  > This includes the \$18,000 loss on the car. A loss on personal-use property is never deductible, and driving to work does not make a car business property.
- (\$5,000)
  > This leaves out the gain on the sailboat, as if personal-use property produced neither gain nor loss. A gain on personal-use property is a taxable capital gain.
- [o] (\$2,000)
  > The \$3,000 gain on the sailboat is taxable and the \$5,000 loss on the stock is deductible, but the \$18,000 loss on the car is not.
- \$3,000
  > This also disallows the stock loss. Only losses on personal-use property are nondeductible; stock held as an investment produces a capital loss.

The car and the sailboat are personal-use property: the \$3,000 gain on the sailboat is a taxable capital gain, but the \$18,000 loss on the car is never deductible. The stock is investment property, so its \$5,000 loss is a capital loss. Netting the two gives a \$2,000 net capital loss, which Wes deducts in full against his other income, because it is within the \$3,000 annual limit.

```drawing
id: FIG-REG-00364
# A personal loss never counts, but a personal gain does
text: A table. Car, Use: Personal; Gain or loss: ($18,000); Counts: $0. Sailboat, Use: Personal; Gain or loss: 3,000; Counts: 3,000. Polar stock, Use: Investment; Gain or loss: (5,000); Counts: (5,000). Net loss, Counts: ($2,000).
table Wes sold | Use | Gain or loss | Counts
- Car | Personal | ($18,000) | $0
- Sailboat | Personal | 3,000 | 3,000
- Polar stock | Investment | (5,000) | (5,000)
- (total) Net loss | | | ($2,000)
[phone]
table Wes sold | Result | Counts
- Car | ($18,000) | $0
- Sailboat | 3,000 | 3,000
- Stock | (5,000) | (5,000)
- (total) Net loss | | ($2,000)
```

</MultipleChoice>

### Vacation Homes Rented Part of the Year {/* #vacation-homes-rented-part-of-the-year */}

<Picture name="beach-house" />

A vacation home that the owner both uses and rents out is partly personal-use property and partly a rental, and the vacation-home rules keep the personal side from producing a rental loss. The test is whether the owner **used the home as a residence**: personal use for more than the greater of **14 days** or **10% of the days rented** at a fair rental. Personal use includes days the owner or a family member uses the home and days it is rented to anyone at less than a fair rental, but not days the owner spends working full time on repairs.

| Use During the Year | Rental Income | Rental Expenses |
|---|---|---|
| Used as a residence and rented fewer than 15 days | Excluded | Not deductible |
| Used as a residence and rented 15 days or more | Included | Deductible only up to rental income; the excess carries forward |
| Not used as a residence | Included | Deductible in full; a loss is subject to the passive activity rules |

When the home is used as a residence, the expenses allocated to the rental days come off in a fixed order: the rental share of mortgage interest and property taxes first, then operating expenses such as utilities, insurance, and repairs, and depreciation last. The passive activity rules, including the \$25,000 allowance, do not apply to such a home. The personal-use share of mortgage interest and property taxes can still be itemized, subject to the usual limits.

> **Example:** Ada rents her beach house at a fair rental for 120 days and uses it herself for 30 days, more than the greater of 14 days or 12 days (10% of 120), so she used it as a residence. The rent is \$11,000, and the expenses allocated to the rental days are \$14,000. Ada deducts expenses only up to the \$11,000 of rent and carries the other \$3,000 forward to next year, when it will again be limited by that year's rental income.

<MultipleChoice id="MCQ-REG-00540">

Each of the following owners rents a vacation home at a fair rental during 2026 and uses it as stated on other days. Which owner's rental expenses are deductible only up to the rental income?

- Ann, who rents hers for 10 days and uses it herself for 40 days
  > Ann used the home as a residence but rented it for fewer than 15 days, so the rent is excluded and no rental expenses are deducted at all.
- Ben, who rents his for 200 days and uses it himself for 18 days
  > Ben's 18 days of personal use do not exceed 20 days, 10% of the days rented, so he did not use the home as a residence. His expenses are deductible in full, subject to the passive activity rules.
- Cy, who rents his for 150 days and spends 25 days there working full time on repairs
  > Days spent working full time on repairs are not personal use, so Cy did not use the home as a residence, and his expenses are deductible in full.
- [o] Di, who rents hers for 100 days and uses it herself for 20 days
  > Di's 20 days of personal use exceed the greater of 14 days or 10 days (10% of 100), and she rented the home for 15 days or more.

The deductions are limited to rental income when the owner used the home as a residence, meaning personal use for more than the greater of 14 days or 10% of the days rented at a fair rental, and rented it for at least 15 days. Di meets both tests. Ann used her home as a residence but rented it for fewer than 15 days, so her rent is excluded altogether. Ben's personal use is within 10% of his rental days, and Cy's repair days are not personal use, so neither used the home as a residence.

```drawing
id: FIG-REG-00365
# The limit: 14 days, or 10% of the days rented if more
text: A table. Ann, Rented: 10 days; Limit: 14; Personal days: 40, but rented under 15 days. Ben, Rented: 200 days; Limit: 20; Personal days: 18. Cy, Rented: 150 days; Limit: 15; Personal days: 0, since repairs do not count. Di, Rented: 100 days; Limit: 14; Personal days: 20.
table Owner | Rented | Limit | Personal days
- Ann | 10 days | 14 | 40, but rented under 15 days
- Ben | 200 days | 20 | 18
- Cy | 150 days | 15 | 0, since repairs do not count
- Di | 100 days | 14 | __20__
[phone]
table Owner | Rented | Limit | Personal
- Ann | 10 | 14 | 40
- Ben | 200 | 20 | 18
- Cy | 150 | 15 | 0
- Di | 100 | 14 | __20__
small Ann rents for under 15 days, so her rent is not even income.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00541">

In 2026, Hope rents her lake cabin at a fair rental for 90 days, receiving \$13,500, and she and her family use it for 30 days. The expenses allocated to the rental days are \$4,000 of mortgage interest and property taxes, \$6,500 of utilities, insurance, and maintenance, and \$5,000 of depreciation. Hope, whose modified AGI is \$80,000, actively participates in the rental and has no passive income. What amounts of rental expenses may Hope deduct for 2026 and carry forward to 2027, respectively?

- \$10,500; \$5,000
  > This disallows all of the depreciation. Depreciation comes last, but it is allowed to the extent rental income remains after the interest, taxes, and operating expenses, here \$3,000.
- \$13,500; \$0
  > This applies the right limit but treats the \$2,000 of depreciation that does not fit as lost. Expenses disallowed by the limit carry forward to the next year.
- [o] \$13,500; \$2,000
  > Hope used the cabin as a residence, so her rental expenses are deductible only up to the \$13,500 of rent, and the \$2,000 of depreciation that does not fit carries forward.
- \$15,500; \$0
  > This treats the cabin as a rental subject to the passive activity rules, where Hope's \$25,000 allowance would cover the \$2,000 loss. A home used as a residence cannot produce a rental loss.

Hope's 30 days of personal use exceed the greater of 14 days or 9 days (10% of 90), so she used the cabin as a residence, and because she rented it for 15 days or more, the rent is included and the rental expenses are deductible only up to it. In order, she deducts the \$4,000 of interest and taxes and the \$6,500 of operating expenses, which leaves \$3,000 of rental income for depreciation. She deducts \$13,500 in all, and the other \$2,000 of depreciation carries forward to 2027, where it will again be limited by that year's rental income.

```drawing
id: FIG-REG-00366
# The $13,500 of rent runs out at depreciation
text: A table. Interest and taxes, Cost: $4,000; Deducted: $4,000; Carried: $0. Utilities and upkeep, Cost: 6,500; Deducted: 6,500; Carried: 0. Depreciation, Cost: 5,000; Deducted: 3,000; Carried: 2,000. Total, Cost: $15,500; Deducted: $13,500; Carried: $2,000.
table In this order | Cost | Deducted | Carried
- Interest and taxes | $4,000 | $4,000 | $0
- Utilities and upkeep | 6,500 | 6,500 | 0
- Depreciation | 5,000 | 3,000 | __2,000__
- (total) Total | $15,500 | $13,500 | $2,000
[phone]
table In this order | Deducted | Carried
- Interest, taxes | $4,000 | $0
- Operating | 6,500 | 0
- Depreciation | 3,000 | __2,000__
- (total) Total | $13,500 | $2,000
```

</MultipleChoice>

#### Counting the Days of Use {/* #counting-the-days-of-use */}

Every result for a vacation home starts from two counts, the days of rental use and the days of personal use. Who sleeps there matters, and so does what they pay:

| Who Uses the Home | The Day Counts As |
|---|---|
| A renter at a fair rental | Rental |
| The owner or a co-owner | Personal |
| The owner's spouse, brother, sister, parent, grandparent, child, or grandchild | Personal, **even at a fair rental**, unless it is that person's main home and the rental is fair |
| Anyone who pays less than a fair rental, such as a friend who stays for free | Personal |
| Someone who lets the owner use another home in return | Personal, even at a fair rental |
| The winner of a week that the owner gave to a charity's auction | Personal |
| The owner, working substantially full time on repairs | Neither |
| Nobody, even if the home is offered for rent | Neither |

> **Example:** Cora owns a beach house. In 2026, renters pay a fair rental for 73 days. Cora stays for 45 days, her sister's family for 14, and a friend, for free, for 7. A family with a mountain cabin stays for 7 more, in exchange for a week at the cabin. Cora also spends 5 days painting the house, full time, and it is empty for the rest of the year.
>
> - **Rental days:** 73
> - **Personal days:** 45 + 14 + 7 + 7 = 73
> - **Neither:** the 5 days of painting, and the 214 days when the house was empty
> - **The test:** 10% of 73 is 7.3 days, so the larger number is 14, and 73 days of personal use are far over it. Cora used the house as a residence.

```drawing
id: FIG-REG-00168
# The year has three kinds of days
text: Of the 365 days in the year, 73 are rental days, 73 are personal days, and 219 are neither, because the house was empty or being painted.
slide: reg/9.11/days/3
stack max=365 365 days at Cora's beach house
- green 73 73 ;; Rented
- dark 73 73 ;; Personal
- (hatch) 219 219 ;; Neither: empty, or being painted
```

<MultipleChoice id="MCQ-REG-01360">

Rita owns a ski condominium. In 2026, skiers rent it at a fair rental for 120 days. Her brother, whose main home is elsewhere, rents it at the same fair rental for 10 days, and a friend pays half of a fair rental for 6 days. Rita vacations there for 9 days, and for 4 more days she works full time on repairs. How many days of personal use does the condominium have for 2026?

- 9 days
  > This counts only Rita's own vacation. Days used by a family member, or by anyone who pays less than a fair rental, are personal days too.
- 15 days
  > This leaves out her brother's 10 days because he paid a fair rental. A brother's use is personal at any price, unless the home is his main home.
- [o] 25 days
  > Rita's 9 vacation days, her brother's 10 days, and the friend's 6 days at half price are all personal use: 9 + 10 + 6.
- 29 days
  > This adds the 4 days of repairs. Days on which the owner works substantially full time on repairs are neither personal nor rental days.

Personal use covers the owner's own stays, stays by family members (even at a fair rental, unless the home is the relative's main home), and any day rented for less than a fair rental: 9 + 10 + 6 = 25 days. The 4 repair days and the days when the condominium is empty count as neither. The skiers' 120 days are rental days, so the limit is 14 days, the greater of 14 and 12 (10% of 120), and Rita used the condominium as a residence.

```drawing
id: FIG-REG-00367
# Three kinds of stays count as personal use
text: A bar. Days: 25: 9 (Rita), 10 (her brother, at full price), 6 (a friend, at half price) and Limit: 14.
stack max=25 Days: 25
- gray 9 9 ;; Rita
- green 10 10 ;; Her brother, at full price
- green 6 6 ;; A friend, at half price
- (mark) 14 Limit: 14
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01361">

Saul is the only owner of a house near a lake. He rents it out for part of 2026 and lets others use it at other times. Which of the following counts as rental use of the house, rather than as personal use by Saul?

- [o] A spring lease to his son, at a fair rental, as the son's main home
  > A relative's use is personal even at a fair rental, with one exception: the relative uses the home as a main home and pays a fair rental.
- A week's vacation by his sister, who pays him a fair rental for her stay
  > Use by a sister is personal at any price, unless the home is her main home. A vacation stay does not meet that exception.
- A week's stay by the winner of a charity auction to which Saul gave the week
  > A week donated to a charity's auction is personal use by the owner, whatever the winner paid the charity for it.
- A week at a fair rental by a friend whose ski cabin Saul uses in return
  > A stay under an exchange of homes is personal use, even when each side pays a fair rental.

A day counts as rental use when the home is rented at a fair rental to someone whose use is not treated as the owner's own. Use by a spouse, sibling, ancestor, or descendant is treated as the owner's, and so is use by someone who lets the owner use another home in return, or by the winner of a week the owner gave to charity. The one exception for family is a relative who pays a fair rental and lives in the home as a main home, as Saul's son does.

```drawing
id: FIG-REG-00368
# When a relative's stay counts as rental use
text: Questions in order. Is a fair rental paid to Saul, with no swap? If no: Personal use. Is the guest a relative? If no: Rental use. Is the house the relative's main home? If no: Personal use. At the end: Rental use, as for Saul's son.
fork
- Is a fair rental paid to Saul, with no swap? | No > Personal use
- Is the guest a relative? | No > Rental use
- Is the house the relative's main home? | No > Personal use
- (end) Rental use, as for Saul's son
```

</MultipleChoice>

#### A Home Rented for Fewer Than 15 Days {/* #a-home-rented-for-fewer-than-15-days */}

When the owner uses a home as a residence and rents it for fewer than 15 days in the year, the rent is not reported at all, however high it is. The costs of those days are not rental expenses, and the owner itemizes mortgage interest and property taxes as if nobody had rented the home.

> **Example:** If Cora rents the beach house for 14 days, during a surfing contest, at \$500 a day, her \$7,000 of rent is not taxed. If one renter stays a day longer, she has 15 rental days and \$7,500 of rent, and **all** of it is income, not just the last \$500. She may then deduct the rental share of her costs against it.

<Picture name="golf-outing" />

This is often called the **Augusta rule**, after the city in Georgia that holds a famous golf tournament each April. In 2019, the [suggested price](https://taxfoundation.org/blog/augusta-exemption-masters-tax-rental-income/) for a five-bedroom house near the course was \$9,000 to \$11,000 for the week. For a homeowner who rents for that week alone, the IRS's advice is short: ["don't report any of the rental income and don't deduct any expenses as rental expenses."](https://www.irs.gov/taxtopics/tc415)

The rule covers the owner's income, not the renter's deduction. Three owners of a group of gyms in Louisiana had their company rent their homes for business meetings, at about \$3,000 a month for each home, and left the rent out of their own income. The company deducted \$290,900 over three years. In 2023, the [Tax Court](https://bradfordtaxinstitute.com/Endnotes/TC_Memo_2023-105.pdf) left it with \$16,500: \$500, a fair price for a meeting space there, for each of 33 meetings.

<MultipleChoice id="MCQ-REG-01362">

Sid lives in his home for all of 2026 except 15 days during a golf tournament, when he rents it to visitors at a fair rental of \$600 a day. The rental share of his costs for the year, including mortgage interest and property taxes, is \$2,200. What amount of rent does Sid include in gross income for 2026?

- \$0
  > This applies the exclusion for a home rented for fewer than 15 days. Sid rented his home for exactly 15 days, one too many.
- \$600
  > This taxes only the rent for the fifteenth day. Once a home is rented for 15 days or more, the rent for every day is income.
- \$6,800
  > This is the rent less the rental share of the costs. Gross income includes all of the rent, and the costs are deducted separately.
- [o] \$9,000
  > The home was rented for 15 days, so the exclusion does not apply, and all of the rent, 15 × \$600, is income.

Rent on a home that the owner uses as a residence is left out of income only if the home is rented for fewer than 15 days in the year. At 15 days, all of the rent is income, not just the part for the last day: 15 × \$600 = \$9,000. In return, Sid may deduct the rental share of his costs, \$2,200, because it is less than the rent. With one day less, he would have reported no rent and deducted no rental expenses.

```drawing
id: FIG-REG-00369
# The 15th day makes all of the rent income
text: A table. Rent received, 14: $8,400; 15: $9,000. Gross income, 14: 0; 15: 9,000. Costs deducted, 14: 0; 15: 2,200.
table Days rented | 14 | 15
- Rent received | $8,400 | $9,000
- Gross income | 0 | __9,000__
- Costs deducted | 0 | 2,200
```

</MultipleChoice>

#### Sharing the Costs Two Ways {/* #sharing-the-costs-two-ways */}

When a residence is rented for 15 days or more, its costs are shared between the rental and the owner. For utilities, insurance, repairs, and depreciation, there is one way to do it: rental days over the **days the home was used**, rental and personal together. For mortgage interest and property taxes, there are two.

- **The IRS's way** uses the same share for every cost. It is the way of Publication 527 and its worksheet, and the one to use unless you are told otherwise.
- **The courts' way** shares interest and taxes over **all the days of the year**, because they build up every day, whether or not anybody is there.

<Picture name="judge" />

The courts' way comes from a [1981 Tax Court case](https://static.case.law/tc/77/html/0104-01.html), Bolton v. Commissioner. A couple rented out their Palm Springs home for 91 days, used it for 30, and left it empty for 244. The rent was \$2,700. The IRS put 91/121 of the interest and taxes against it, \$2,606, which left room for \$94 of upkeep. The couple put 91/365 against it, \$868, which left room for \$1,832. The court, which called the law's provisions "exasperatingly convoluted," agreed with the couple, and a [federal appeals court](https://static.case.law/f2d/694/html/0556-01.html) did too, in 1982.

> **Example:** Cora's 73 rental days are 50% of the 146 days that the house was used and 20% of the 365 days in the year. The rent is \$12,000. For the year, she pays \$12,000 of mortgage interest and property taxes and \$8,000 for utilities, insurance, and repairs, and depreciation on the whole house is \$12,000.
>
> | Cora's Beach House | The IRS's Way | The Courts' Way |
> |---|---:|---:|
> | Rent | \$12,000 | \$12,000 |
> | Interest and taxes, at 50% or 20% | (6,000) | (2,400) |
> | Utilities, insurance, and repairs, at 50% | (4,000) | (4,000) |
> | Room left for depreciation | \$2,000 | \$5,600 |
> | Depreciation, at 50% | \$6,000 | \$6,000 |
> | Depreciation deducted this year | (2,000) | (5,600) |
> | **Depreciation carried forward** | **\$4,000** | **\$400** |
> | **Interest and taxes left to itemize** | **\$6,000** | **\$9,600** |

Either way, Cora deducts \$12,000 against \$12,000 of rent, and her rental income is \$0. The courts' way moves \$3,600 of interest and taxes from the rental to Schedule A, where they can still be deducted, subject to the usual limits, and lets \$3,600 more depreciation come off this year instead of waiting.

```drawing
id: FIG-REG-00169
# What the two ways change
text: Under the IRS's way, $4,000 of depreciation waits and $6,000 of interest and taxes is left to itemize. Under the courts' way, only $400 waits and $9,600 is left to itemize.
slide: reg/9.11/court/4
columns h=360
- (legend) gray The IRS's way
- (legend) green The courts' way
- Depreciation // that waits | $4,000 | $400
- Interest and taxes // to itemize | $6,000 | (($9,600))
```

An owner who takes the standard deduction itemizes none of the interest and taxes. On the IRS's worksheet, their rental share then moves down a step and comes off with the operating expenses. Costs of the rental itself, such as an agent's fee or advertising, are not shared at all, and come off in the first step.

<MultipleChoice id="MCQ-REG-01363">

In 2026, Uma rents her beach condominium at a fair rental for 100 days, for \$15,000, and uses it herself for 25 days. It is empty for the other 240 days. For the whole year, her costs are \$10,000 of mortgage interest and property taxes, \$6,000 of utilities, insurance, and repairs, and \$9,000 of depreciation. If the same rental share is used for every cost, as in IRS publications, what amount of depreciation may Uma deduct for 2026?

- \$0
  > This puts the whole year's interest, taxes, and operating costs against the rent. Only the rental share of each cost, 80%, comes off.
- [o] \$2,200
  > At 80%, interest and taxes take \$8,000 of the rent and operating costs \$4,800, which leaves \$2,200 of room for depreciation.
- \$5,000
  > This is the depreciation that does not fit and carries forward, \$7,200 - \$2,200, not the part that Uma may deduct.
- \$7,200
  > This is the full rental share of the depreciation. Uma used the condominium as a residence, so her deductions stop at the rent.

Uma's 25 days of personal use exceed the greater of 14 days or 10 days (10% of 100), so she used the condominium as a residence, and her rental deductions stop at the \$15,000 of rent. The rental share is rental days over the days used, 100 / (100 + 25) = 80%. In order: interest and taxes, 80% × \$10,000 = \$8,000; operating costs, 80% × \$6,000 = \$4,800; then depreciation, 80% × \$9,000 = \$7,200, of which only \$15,000 - \$8,000 - \$4,800 = \$2,200 fits. The other \$5,000 carries forward.

```drawing
id: FIG-REG-00370
# Depreciation gets only the rent that is left
text: Bars to compare. The rent: $15,000: $8,000 (interest and taxes, 80%), $4,800 (operating costs, 80%) and $2,200 (left). The rental share of depreciation: $7,200: $2,200 (deducted) and $5,000 (carried forward).
stack max=15000 The rent: $15,000
- gray 8000 $8,000 ;; Interest and taxes, 80%
- gray 4800 $4,800 ;; Operating costs, 80%
- green 2200 __$2,200__ ;; Left
stack max=15000 The rental share of depreciation: $7,200
- green 2200 $2,200 ;; Deducted
- (hatch) 5000 $5,000 ;; Carried forward
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01364">

Quinn, who itemizes deductions, uses a mountain house as a residence. In 2026, the house is rented at a fair rental for 73 days, for \$14,000, used by Quinn for 27 days, and empty for 265 days. Mortgage interest and property taxes for the year are \$15,000. Quinn uses the method accepted by the courts, which spreads interest and taxes over every day of the year. Before any limits on itemized deductions, what amount of the interest and taxes is left to itemize?

- \$3,000
  > This is the rental share, 73 / 365 of \$15,000, which comes off against the rent. The question asks for the part that is left.
- \$4,050
  > This is what is left under the method in IRS publications, which gives the rental 73 / 100 of the cost, based on the days used.
- \$10,950
  > This is the rental share under the method in IRS publications, 73 / 100 of \$15,000, not the part left to itemize under the courts' method.
- [o] \$12,000
  > The rental share is 73 / 365 = 20% of \$15,000, or \$3,000, and the other \$12,000 is left to itemize.

The courts reasoned that interest and property taxes build up every day of the year, whether or not anybody uses the house. So the rental share is rental days over all the days of the year: 73 / 365 = 20%, or \$3,000, and \$12,000 is left for Schedule A. The method in IRS publications uses the days the house was used, 73 / 100 = 73%, which would leave only \$4,050. The courts' method also leaves more room under the rent for operating costs and depreciation, which are shared by days used either way.

```drawing
id: FIG-REG-00371
# Interest builds up every day, used or empty
text: Bars to compare. The courts: 73 of 365 days: $3,000 (rental) and $12,000 (left to itemize). IRS publications: 73 of 100 days: $10,950 (rental) and $4,050 (left to itemize).
stack max=15000 The courts: 73 of 365 days
- gray 3000 $3,000 ;; Rental
- green 12000 __$12,000__ ;; Left to itemize
stack max=15000 IRS publications: 73 of 100 days
- gray 10950 $10,950 ;; Rental
- green 4050 $4,050 ;; Left to itemize
```

</MultipleChoice>

#### When the Home Is Not a Residence {/* #when-the-home-is-not-a-residence */}

<Picture name="beach-renters" />

If the owner's own use stays within the greater of 14 days or 10% of the rental days, the home is a rental with a little personal use. The costs are still shared by days, but they no longer stop at the rent.

> **Example:** In 2027, Cora rents the beach house for 184 days, for \$30,000, and stays there for 16. Her 16 days are more than 14, but not more than 18.4 (10% of 184), so the house is not a residence. Its costs for the year are \$40,000.
>
> - **Rental share:** 184 / (184 + 16) = 92%
> - **Rental costs:** 92% × \$40,000 = \$36,800
> - **Rental loss:** \$30,000 - \$36,800 = a **\$6,800** loss, on Schedule E
>
> The loss goes on to the passive activity rules. If her renters stay more than 7 days on average, she actively participates, and her modified AGI is \$100,000 or less, the \$25,000 allowance covers it.

Two things to watch for:

- **Short stays.** If renters stay 7 days or less on average, the home is not a "rental activity" under the passive rules, so there is no \$25,000 allowance. The loss is then passive unless the owner materially participates.
- **Mortgage interest.** A second home counts as a qualified residence only if the owner uses it enough to pass the same 14-day or 10% test. So when the home is not a residence, the personal share of its mortgage interest cannot be itemized. The personal share of its property taxes still can.

<MultipleChoice id="MCQ-REG-01365">

In 2026, Viv, who files single, rents her cabin at a fair rental for 190 days, to guests who stay 10 days on average, and uses it herself for 10 days. The rent is \$24,000, and the cabin's costs for the whole year, shared by days of use, are \$40,000. Viv actively participates in the rental, her modified AGI is \$130,000, and she has no passive income. What amount of the cabin's rental loss may Viv deduct for 2026?

- \$0
  > This stops the deductions at the rent. That limit applies only to a home used as a residence, and Viv's 10 days are within the 19 days allowed.
- \$4,000
  > This is the part of the \$14,000 loss that is suspended because it is over her \$10,000 allowance, not the part that she may deduct.
- [o] \$10,000
  > The \$14,000 loss is passive, and the \$25,000 allowance is reduced by 50% × (\$130,000 - \$100,000) = \$15,000, to \$10,000.
- \$14,000
  > This deducts the whole rental loss, as if the \$25,000 allowance did not shrink. It falls by half of modified AGI over \$100,000.

Viv's 10 days of personal use do not exceed the greater of 14 days or 19 days (10% of 190), so the cabin is not a residence, and its deductions may exceed the rent. The rental share is 190 / 200 = 95%, so the rental costs are \$38,000 and the loss is \$24,000 - \$38,000 = \$14,000. The loss is passive, but Viv actively participates, and her guests stay more than 7 days on average, so she has the rental allowance: \$25,000 - \$15,000 = \$10,000. The other \$4,000 is suspended.

```drawing
id: FIG-REG-00372
# No residence, so the costs may exceed the rent
text: A bar. The rental share of the costs: $38,000: $24,000 (covered by the rent), $10,000 (Viv's allowance) and $4,000 (suspended). At her income, $25,000 of allowance shrinks to $10,000.
stack max=38000 The rental share of the costs: $38,000
- gray 24000 $24,000 ;; Covered by the rent
- green 10000 __$10,000__ ;; Viv's allowance
- (hatch) 4000 $4,000 ;; Suspended
small At her income, $25,000 of allowance shrinks to $10,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01366">

Walt owns a beach house that he never uses himself. In 2026, he rents it to guests who stay 4 days on average, and it has a \$9,000 loss. Walt approves the guests and sets the rents, which takes him 60 hours, while a manager works there for 700 hours. His modified AGI is \$80,000, and he has no passive income. How is the loss treated for 2026?

- Deductible, because Walt actively participates in the rental
  > Active participation opens the \$25,000 allowance only for a rental activity. With stays of 7 days or less on average, the house is not one.
- Deductible, because such short stays make the loss nonpassive
  > Short stays take the house out of the rental rules, but the loss is still passive unless Walt materially participates.
- Limited to the rent, because the house is used as a residence
  > That limit needs personal use of more than the greater of 14 days or 10% of the rental days, and Walt has no personal use.
- [o] Suspended, because Walt does not materially participate
  > The house is treated as a business rather than a rental activity, and Walt's 60 hours, against the manager's 700, meet no test of material participation.

When guests stay 7 days or less on average, the home is not a rental activity under the passive activity rules. That has two results. The \$25,000 allowance, which covers only rental real estate activities, is not available, even with active participation and a low modified AGI. And the ordinary test for a business applies: the loss is passive unless the owner materially participates. Walt works 60 hours and a manager 700, so the loss is passive, and with no passive income it is suspended.

```drawing
id: FIG-REG-00373
# Short stays take away the $25,000 allowance
text: Questions in order. Do guests stay over 7 days on average? If yes: A rental: allowance possible. Does Walt materially participate? If yes: Deductible. Does he have passive income? If yes: Deductible up to that income. At the end: Suspended.
fork
- Do guests stay over 7 days on average? | Yes > A rental: allowance possible
- Does Walt materially participate? | Yes > Deductible
- Does he have passive income? | Yes > Deductible up to that income
- (end) Suspended
```

</MultipleChoice>

#### A Vacation Home Compared With a Hobby {/* #a-vacation-home-compared-with-a-hobby */}

When the limit for a residence applies, the hobby rules do not: the two are never applied to the same home in the same year. Both keep the costs of something the owner enjoys from offsetting other income, but the results differ:

| Activity | Income | Costs | What Does Not Fit |
|---|---|---|---|
| Residence, rented fewer than 15 days | Not taxed | None against the rent | Nothing to carry |
| Residence, rented 15 days or more | Taxed | Up to the rent | Carries forward |
| Rented home that is not a residence | Taxed | All of the rental share | A loss, under the passive rules |
| Hobby | Taxed | Only the cost of goods sold | Lost for good |

<MultipleChoice id="MCQ-REG-01367">

In 2026, Faye rents out a lake cottage, which she uses as a residence, for 60 days. The rent is \$10,000, and the rental share of the cottage's costs is \$13,000. She also gives riding lessons, an activity not engaged in for profit, which bring in \$4,000 and cost her \$7,500. What amount of these 2026 costs carries forward to 2027?

- \$0
  > This treats the cottage's extra costs as lost, like a hobby's. Costs above the rent of a residence rented for 15 days or more carry forward.
- [o] \$3,000
  > The \$3,000 of cottage costs above the rent carries forward. The hobby's costs are not deductible at all, so none of them carries forward.
- \$3,500
  > This carries forward the lesson costs above the lesson income. A hobby's expenses are not deductible, in 2026 or in any later year.
- \$6,500
  > This carries forward the extra costs of both activities. Only the cottage's extra costs carry forward, and the hobby's are lost for good.

The two activities look alike, because in both the owner's costs cannot offset other income, but the rules differ. The cottage is a residence rented for 15 days or more, so \$10,000 of its rental costs is deducted against the rent, and the other \$3,000 carries forward, to be tested against the rent of 2027. The riding lessons are a hobby, so the \$4,000 is income and none of the \$7,500 is deductible, now or later.

```drawing
id: FIG-REG-00374
# A rented residence carries its costs forward
text: A table. Income, Cottage: $10,000; Lessons: $4,000. Costs, Cottage: 13,000; Lessons: 7,500. Deducted, Cottage: 10,000; Lessons: 0. Carried to 2027, Cottage: $3,000; Lessons: $0.
table Faye's activity | Cottage | Lessons
- Income | $10,000 | $4,000
- Costs | 13,000 | 7,500
- Deducted | 10,000 | 0
- (total) Carried to 2027 | $3,000 | $0
```

</MultipleChoice>

---

## Net Operating Losses for Individuals {/* #net-operating-losses-for-individuals */}

An individual has a **net operating loss (NOL)** when business deductions exceed income; nonbusiness deductions such as the standard deduction do not create an NOL. For losses arising in tax years beginning after 2017:

| Rule | Detail |
|---|---|
| Carryback | Generally **none** (farming losses are a limited exception) |
| Carryforward | **Indefinite** |
| Annual limit | The NOL deduction cannot exceed **80%** of taxable income computed before the NOL deduction |
| Older NOLs | NOLs from tax years beginning before 2018 are not subject to the 80% limit and are used first |

> **Example:** Morgan has a \$100,000 NOL carryforward from 2025. In 2026, Morgan's taxable income before the NOL deduction is \$80,000. The NOL deduction is limited to 80% × \$80,000 = **\$64,000**, and the remaining \$36,000 carries forward to 2027.

```drawing
id: FIG-REG-00170
# An NOL cannot wipe out a year's income
text: Two bars. Morgan's NOL takes $64,000, or 80%, off the $80,000 of taxable income for 2026, and $16,000 is still taxed. Of the $100,000 NOL, $64,000 is used and $36,000 is carried to 2027.
slide: reg/9.8/nol/2
stack max=100000 2026 income: $80,000
- green 64000 $64,000 ;; Taken off: 80%
- gray 16000 $16,000 ;; Taxed
stack max=100000 The NOL: $100,000
- green 64000 $64,000 ;; Used in 2026
- (hatch) 36000 $36,000 ;; Carried to 2027
```

<RealExample logos="uber" title="Losses that expire, and losses that do not">

On the same balance sheet, a taxpayer can hold both kinds of NOLs at once. At December 31, 2025, Uber reported \$43 million of pre-2018 federal NOL carryforwards that begin to expire in 2031, alongside \$4.1 billion of post-2017 federal NOL carryforwards that carry forward indefinitely but face the 80% taxable-income cap ([Form 10-K for 2025](https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/R19.htm)).

</RealExample>

<MultipleChoice id="MCQ-REG-00542">

Lin has a \$90,000 net operating loss carryforward from her sole proprietorship's 2024 loss, none of which she has used. She closed the business in 2025 and now works as an employee. In 2026, her taxable income before any NOL deduction is \$70,000, and she has no QBI deduction. In 2022, before the loss, she had \$40,000 of taxable income. What is Lin's NOL deduction for 2026?

- [o] \$56,000
  > The deduction for an NOL that arose after 2017 is limited to 80% of taxable income before the NOL deduction: 80% × \$70,000.
- \$70,000
  > This deducts the NOL up to 100% of taxable income, the rule for NOLs from tax years beginning before 2018. Lin's 2024 NOL is subject to the 80% limit.
- \$72,000
  > This applies the 80% to the NOL instead of to taxable income. The limit is 80% of taxable income before the NOL deduction.
- \$90,000
  > This deducts the whole carryforward. The deduction cannot exceed 80% of taxable income, and the rest carries forward.

An NOL that arose in 2024 cannot be carried back to 2022 (farming losses aside), so it carries forward indefinitely. In 2026 the deduction is limited to 80% × \$70,000 = \$56,000, which leaves Lin with \$14,000 of taxable income, and the other \$34,000 of the NOL carries forward to 2027.

```drawing
id: FIG-REG-00375
# An NOL goes forward, and takes 80% at most
text: A timeline. 2022: $40,000, out of reach. 2024: The $90,000 loss. 2026: Takes 80% of $70,000. 2027: $34,000 left. A period: Forward only.
timeline 2022..2027
- 2022 w=380 2022 ;; $40,000, out of reach
- 2024 w=380 2024 ;; The $90,000 loss
- 2026 w=380 __2026__ ;; Takes 80% of $70,000
- 2027 w=380 2027 ;; $34,000 left
- span green 2024..2027 Forward only
```

</MultipleChoice>

### Computing an Individual's NOL {/* #computing-an-individuals-nol */}

<Picture name="worried" />

An individual's NOL is not simply negative taxable income. The NOL rules adjust the computation so that only real business losses carry to other years. The adjustment the exam tests most is for **nonbusiness deductions**, including the standard deduction: they are allowed only up to **nonbusiness income**, such as interest, dividends, and annuities. Any excess is added back. Wages count as business income here, because working as an employee is a trade or business, the opposite of the excess business loss rule, where wages do not count. The computation also allows no deduction for a net capital loss, for an NOL carried from another year, or for the QBI deduction.

> **Example:** Remy, who files single, has a \$70,000 loss from his sole proprietorship, \$20,000 of wages, \$3,000 of interest, and a \$16,100 standard deduction. His taxable income is \$20,000 + \$3,000 - \$70,000 - \$16,100, a negative \$63,100. The standard deduction is allowed only up to his \$3,000 of nonbusiness income, so the other \$13,100 is added back, and his NOL is **\$50,000**: the business loss less the wages.

<MultipleChoice id="MCQ-REG-00543">

In 2026, Tai, who files single, has a \$90,000 loss from his sole proprietorship, \$25,000 of wages, \$4,000 of interest, and \$2,000 of dividends. He takes the \$16,100 standard deduction and has no capital gains or losses. What is Tai's net operating loss for 2026?

- \$59,000
  > This allows no standard deduction at all. Nonbusiness deductions are allowed up to nonbusiness income, so the standard deduction still absorbs the \$6,000 of interest and dividends.
- [o] \$65,000
  > The standard deduction is allowed only up to the \$6,000 of nonbusiness income, so the NOL is the \$90,000 business loss less the \$25,000 of wages.
- \$75,100
  > This is the negative taxable income with no adjustment. The \$10,100 by which the standard deduction exceeds nonbusiness income is added back.
- \$90,000
  > This is the business loss alone. Wages are business income in computing an NOL, so they reduce the loss.

Tai's taxable income is \$25,000 + \$4,000 + \$2,000 - \$90,000 - \$16,100, a negative \$75,100. Nonbusiness deductions are allowed only up to nonbusiness income: the \$16,100 standard deduction exceeds the \$6,000 of interest and dividends by \$10,100, which is added back. The NOL is \$75,100 - \$10,100 = \$65,000, the same as the business loss less the wages, which count as business income. It carries forward indefinitely, subject to the 80% limit.

```drawing
id: FIG-REG-00376
# Only the business side can make an NOL
text: Bars to compare. The standard deduction: $16,100: $6,000 (covers interest and dividends). The business loss: $90,000: $25,000 (used by wages) and $65,000 (NOL). Dotted: $10,100 of the standard deduction, left out of the NOL.
stack max=90000 The standard deduction: $16,100
- gray 6000 $6,000 ;; Covers interest and dividends
- (hatch) 10100
stack max=90000 The business loss: $90,000
- gray 25000 $25,000 ;; Used by wages
- green 65000 __$65,000__ ;; NOL
small Dotted: $10,100 of the standard deduction, left out of the NOL.
```

</MultipleChoice>

#### Business and Nonbusiness Items {/* #business-and-nonbusiness-items */}

The computation depends on which side of the line each item falls. The instructions to Form 172, where an individual figures an NOL, sort them this way:

| | Business | Nonbusiness |
|---|---|---|
| **Income** | Wages, self-employment income, rental income, unemployment compensation, gain on business property, and a share of a partnership's or S corporation's business income | Interest, dividends, annuities, pensions, IRA distributions, and Social Security benefits |
| **Deductions** | Losses from a business or a rental, half of self-employment tax, self-employed health insurance, educator expenses, and state income tax on business income and wages | The standard deduction, most itemized deductions, contributions to an IRA, an HSA, or one's own self-employed retirement plan, and deductible alimony |

The two sides do not treat an excess alike. Nonbusiness deductions over nonbusiness income are left out of the NOL. But nonbusiness income over nonbusiness deductions stays in, so it uses up part of the business loss.

<MultipleChoice id="MCQ-REG-01368">

In 2026, Yara has a profit from her sole proprietorship and a much larger loss from an S corporation that she runs. She has no capital gains or losses. In computing her net operating loss for the year, which of the following deductions is allowed only up to her nonbusiness income?

- [o] The contribution to her own self-employed retirement plan
  > A self-employed person's contribution to her own retirement plan is a nonbusiness deduction, so any excess over nonbusiness income is left out.
- The premiums that she pays for self-employed health insurance
  > Self-employed health insurance is a business deduction in this computation, so it counts in full.
- One-half of the self-employment tax on the profit of her business
  > The deduction for half of self-employment tax is a business deduction here, so it counts in full.
- The loss that passes through to her from the S corporation's business
  > A loss from a business, including a share of an S corporation's, is a business deduction. It is what creates the net operating loss.

An individual's NOL is meant to hold business losses only, so nonbusiness deductions count only up to nonbusiness income, such as interest, dividends, and pensions. The standard deduction, most itemized deductions, and contributions to an IRA, an HSA, or one's own self-employed retirement plan are nonbusiness. Half of self-employment tax, self-employed health insurance, and losses from a business or a rental are business deductions, which count in full.

```drawing
id: FIG-REG-00377
# What may add to an NOL, and what may not
text: Counts in full: S corporation loss; Her health insurance; Half of self-employment tax. Only up to nonbusiness income: Her retirement plan; IRA and HSA contributions; The standard deduction.
buckets
- Counts in full
  - S corporation loss
  - Her health insurance
  - Half of self-employment tax
- Only up to nonbusiness income
  - __Her retirement plan__
  - IRA and HSA contributions
  - The standard deduction
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01369">

In 2026, Zane, who files single, has a \$120,000 loss from his sole proprietorship, \$30,000 of wages, \$20,000 of pension income, and \$4,100 of interest. He takes the \$16,100 standard deduction and has no capital gains or losses. The business loss is below the excess business loss threshold. What is Zane's net operating loss for 2026?

- \$65,900
  > This subtracts all \$24,100 of nonbusiness income. The standard deduction offsets that income first, up to \$16,100 of it.
- [o] \$82,000
  > The business loss, less the \$30,000 of wages and less the \$8,000 of nonbusiness income that the standard deduction does not cover.
- \$90,000
  > This is the business loss less the wages. It leaves out the \$8,000 by which nonbusiness income exceeds the standard deduction, which uses up part of the loss.
- \$112,000
  > This leaves out the wages. Wages count as business income in computing a net operating loss, so they reduce it.

Zane's nonbusiness income is \$20,000 + \$4,100 = \$24,100, and his nonbusiness deduction is the \$16,100 standard deduction, which is allowed in full because it is smaller. The \$8,000 of nonbusiness income left over uses up part of the business loss: \$120,000 - \$30,000 - \$8,000 = \$82,000. This is the same as his negative taxable income, since nothing has to be added back. If his nonbusiness deductions had been the larger amount, the excess would have been left out of the NOL.

```drawing
id: FIG-REG-00378
# Extra nonbusiness income uses up the loss
text: Bars to compare. Pension and interest: $24,100: $16,100 (covered) and $8,000 (left over). The business loss: $120,000: $82,000 (NOL), $30,000 (wages) and $8,000. The standard deduction covers the first $16,100.
stack max=120000 Pension and interest: $24,100
- gray 16100 $16,100 ;; Covered
- dark 8000 $8,000 ;; Left over
stack max=120000 The business loss: $120,000
- green 82000 __$82,000__ ;; NOL
- gray 30000 $30,000 ;; Wages
- dark 8000 $8,000
small The standard deduction covers the first $16,100.
```

</MultipleChoice>

#### From Negative Taxable Income to the NOL {/* #from-negative-taxable-income-to-the-nol */}

Go back to Celeste, whose planetarium loses \$356,000 in 2026, with \$100,000 of it an excess business loss. She also has \$180,000 of wages, \$10,000 of interest, and an \$8,000 net capital loss on stock, of which \$3,000 is deductible. She takes the \$16,100 standard deduction. Her return ends with a negative number:

| Celeste's 2026 Return | Amount |
|---|---:|
| Wages | \$180,000 |
| Interest | 10,000 |
| Capital loss, up to the annual limit | (3,000) |
| Loss from the planetarium | (356,000) |
| Excess business loss, added back | 100,000 |
| **AGI** | **(\$69,000)** |
| Standard deduction | (16,100) |
| **Taxable income before it stops at zero** | **(\$85,100)** |

That is not her NOL, because some of it did not come from a business. Two steps take those parts out, and a third brings in the excess business loss:

| Celeste's NOL | Amount |
|---|---:|
| Negative taxable income | (\$85,100) |
| 1. Add back the capital loss | 3,000 |
| 2. Add back the standard deduction over the interest: \$16,100 - \$10,000 | 6,100 |
| **NOL for 2026** | **(\$76,000)** |
| 3. Excess business loss, which joins it | (100,000) |
| **Carried to 2027** | **(\$176,000)** |

A short check: the \$256,000 of business loss that counted this year, less \$180,000 of wages, is \$76,000. And the whole \$356,000 loss, less the wages, is \$176,000. So wages do not shrink the excess business loss, but they do shrink the NOL.

```drawing
id: FIG-REG-00171
# Where did the whole loss go?
text: The planetarium's $356,000 loss in three parts. Wages used $180,000 of it, $76,000 is the NOL for 2026, and $100,000 is the excess business loss. The last two, $176,000 together, go on to 2027.
slide: reg/9.10/nol/5
stack max=356000 The planetarium's loss: $356,000
- gray 180000 $180,000 ;; Used by her wages
- green 76000 $76,000 ;; NOL
- (hatch) 100000 $100,000 ;; Excess business loss
eq $76,000 | + $100,000 | = [g:$176,000]
text All of that __goes on to 2027__
```

The capital loss is not wasted. Her taxable income was below zero without it, so none of it did any good in 2026, and the whole \$8,000 goes on to 2027 as a capital loss, not \$5,000.

Now say that Celeste's interest was \$26,100 instead. That is \$10,000 more than her standard deduction, so nothing is added back in step 2, and the extra \$10,000 uses up part of the loss. Her NOL is **\$66,000**.

<MultipleChoice id="MCQ-REG-01370">

In 2026, Arlo, who files single, has \$70,000 of wages, a \$180,000 loss from a business that he runs, and a \$9,000 net long-term capital loss on stock. No other limit applies to the business loss. After a \$3,000 deduction for the capital loss and the \$16,100 standard deduction, his taxable income, before it stops at zero, is a negative \$129,100. What is Arlo's capital loss carryover to 2027?

- \$0
  > This makes the capital loss part of the net operating loss. A net capital loss is left out of an NOL and carries forward on its own.
- \$3,000
  > This is the amount deducted on the 2026 return, not an amount that is left to carry forward.
- \$6,000
  > This subtracts the \$3,000 deduction. Arlo's taxable income was below zero without it, so the deduction did not use up any of the loss.
- [o] \$9,000
  > The \$3,000 deduction saved Arlo nothing, because his taxable income was already below zero, so the whole capital loss carries forward.

A net capital loss reduces the carryover only to the extent that the annual deduction does some good. Without the \$3,000, Arlo's taxable income would still be a negative \$126,100, so none of the capital loss was used in 2026, and all \$9,000 carries forward as a long-term capital loss. For the same reason, the \$3,000 is added back in computing his NOL, so it is not counted twice. The NOL is \$180,000 - \$70,000 = \$110,000.

```drawing
id: FIG-REG-00379
# The $3,000 did no good, so it is not used up
text: A table. Wages, Without it: $70,000; With it: $70,000. Business loss, Without it: (180,000); With it: (180,000). Standard deduction, Without it: (16,100); With it: (16,100). Capital loss, Without it: 0; With it: (3,000). Taxable income, Without it: Below zero; With it: Below zero.
table Arlo's 2026 | Without it | With it
- Wages | $70,000 | $70,000
- Business loss | (180,000) | (180,000)
- Standard deduction | (16,100) | (16,100)
- Capital loss | 0 | (3,000)
- (total) Taxable income | Below zero | Below zero
[phone]
table Arlo's 2026 | Without | With
- Wages | $70,000 | $70,000
- Business | (180,000) | (180,000)
- Standard | (16,100) | (16,100)
- Capital loss | 0 | (3,000)
- (total) Taxable | Under $0 | Under $0
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01371">

In 2026, Bella, who files single, has a \$400,000 loss from a business that she runs, \$150,000 of wages, and \$12,000 of interest. She takes the \$16,100 standard deduction and has no capital gains or losses. The business loss clears the basis, at-risk, and passive activity limits, and the excess business loss threshold is \$256,000. What amount of net operating loss does Bella carry forward to 2027?

- \$106,000
  > This leaves out the excess business loss. The \$144,000 that the limit stops in 2026 joins the rest of the NOL that carries forward.
- \$144,000
  > This is the excess business loss alone. The \$256,000 of loss that counts in 2026 is also more than her wages, by \$106,000.
- [o] \$250,000
  > The \$256,000 of loss that counts in 2026 less \$150,000 of wages is \$106,000, and the \$144,000 excess business loss joins it.
- \$400,000
  > This carries forward the whole loss. Wages are business income in computing an NOL, so they use up \$150,000 of it.

The excess business loss is \$400,000 - \$256,000 = \$144,000, and wages do not reduce it. The other \$256,000 counts in 2026. Wages are business income in the NOL computation, so they use \$150,000 of it and leave \$106,000. The interest is covered by the standard deduction, and the \$4,100 of standard deduction above the interest is left out. The carryforward is \$106,000 + \$144,000 = \$250,000, which is also the whole business loss less the wages.

```drawing
id: FIG-REG-00380
# The excess steps out, and then joins the NOL
text: A running total: Business loss, $400,000; over the threshold, minus $144,000; used by wages, minus $150,000; the excess comes back, plus $144,000; carried to 2027, $250,000.
bridge h=400 $
- (start) Business // loss | 400000
- Over the // threshold | -144000
- Used by // wages | -150000
- The excess // comes back | +144000
- (total) Carried // to 2027 | 250000
[phone]
table | Amount
- Business loss | $400,000
- Over the threshold | (144,000)
- Used by wages | (150,000)
- The excess comes back | 144,000
- (total) Carried to 2027 | $250,000
```

</MultipleChoice>

#### Using an NOL in Later Years {/* #using-an-nol-in-later-years */}

> **Example:** Celeste has \$120,000 of taxable income in 2027 and \$150,000 in 2028, before any NOL deduction.
>
> | | 2027 | 2028 |
> |---|---:|---:|
> | Taxable income before the NOL | \$120,000 | \$150,000 |
> | The limit: 80% of it | \$96,000 | \$120,000 |
> | NOL available | \$176,000 | \$80,000 |
> | **NOL deduction** | **\$96,000** | **\$80,000** |
> | Still taxed | \$24,000 | \$70,000 |
> | Carried forward | \$80,000 | \$0 |
>
> In 2027, the limit stops her. In 2028, the NOL runs out first.

```drawing
id: FIG-REG-00172
# In 2027, the loss meets a limit
text: Of Celeste's $120,000 of taxable income in 2027, the NOL takes off 80%, or $96,000, and $24,000 is taxed. Of the $176,000 loss that she brought, $96,000 is used and $80,000 goes on to 2028.
slide: reg/9.10/later/2
stack max=176000 Her income in 2027: $120,000
- green 96000 $96,000 ;; Taken off: 80%
- gray 24000 $24,000 ;; Taxed
stack max=176000 The loss that she brought: $176,000
- green 96000 $96,000 ;; Used
- (hatch) 80000 $80,000 ;; Goes on to 2028
```

The 80% applies to taxable income before both the NOL deduction and the QBI deduction. The deduction goes on Schedule 1, line 8a, as a negative amount, so it lowers AGI too. It does not lower self-employment tax, which is figured without it.

<MultipleChoice id="MCQ-REG-01372">

Carl has a \$130,000 net operating loss from 2026, the only one he has ever had. His taxable income before any NOL deduction is \$90,000 for 2027 and \$110,000 for 2028, and he has no QBI deduction in either year. What is Carl's NOL deduction for 2028?

- \$40,000
  > This assumes that 2027 used \$90,000 of the NOL. The deduction for 2027 stops at 80% of taxable income, \$72,000, which leaves more for 2028.
- [o] \$58,000
  > The 2027 deduction is 80% × \$90,000 = \$72,000, which leaves \$58,000, and that is less than the 2028 limit of \$88,000.
- \$72,000
  > This is the deduction for 2027, 80% × \$90,000. By 2028, only \$58,000 of the NOL is left.
- \$88,000
  > This is the limit for 2028, 80% × \$110,000. Carl cannot deduct more than the \$58,000 of NOL that he still has.

Each year's deduction is the smaller of two amounts: the NOL still available and 80% of that year's taxable income before the NOL deduction. For 2027, the limit is 80% × \$90,000 = \$72,000, less than the \$130,000 available, so Carl deducts \$72,000 and carries \$58,000 to 2028. For 2028, the limit is 80% × \$110,000 = \$88,000, more than the \$58,000 he has left, so he deducts all \$58,000 and has no NOL after that.

```drawing
id: FIG-REG-00381
# The lower column of each pair is the deduction
text: Columns. 2027: $72,000 (80% of the year's income), $130,000 (NOL still available). 2028: $88,000 (80% of the year's income), $58,000 (NOL still available).
columns h=380 $
- (legend) gray 80% of the year's income
- (legend) green NOL still available
- 2027 | 72000 | 130000
- 2028 | 88000 | 58000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-01373">

In 2027, Lena, a self-employed architect with a profit for the year, deducts a net operating loss carried forward from 2026. Which of the following amounts for 2027 is figured without the NOL deduction?

- [o] The self-employment tax on her profit
  > Self-employment tax is figured on the year's own business profit, with no deduction for an NOL from another year.
- The adjusted gross income that she reports
  > The NOL deduction goes on Schedule 1 as a negative amount in other income, so it lowers adjusted gross income.
- The taxable income left after her deductions
  > The NOL deduction lowers adjusted gross income, so it lowers taxable income too. Its limit is 80% of taxable income before the deduction.
- The income tax from the tax rate schedule
  > Income tax is figured on taxable income, which the NOL deduction lowers.

An NOL deduction reduces income tax only. It is a negative amount on Schedule 1, so it lowers adjusted gross income, then taxable income, and then the income tax. Self-employment tax is a separate tax on the year's net earnings from self-employment, and those are figured without any NOL carried from another year. So Lena may owe little income tax for 2027 and still owe self-employment tax on all of her profit.

```drawing
id: FIG-REG-00382
# The NOL reaches income tax, and stops there
text: Lower with the NOL: Adjusted gross income; Taxable income; Income tax. The same without it: Self-employment tax.
buckets
- Lower with the NOL
  - Adjusted gross income
  - Taxable income
  - Income tax
- The same without it
  - __Self-employment tax__
```

</MultipleChoice>

#### Proving an NOL {/* #proving-an-nol */}

<Picture name="dusty-files" />

An NOL can be used many years after the loss, and the taxpayer has to prove two things in the year that uses it: that the loss happened, and that earlier years have not used it up. A CPA in Miami, who also ran restaurants, learned both. She deducted about \$4.2 million of old losses for 2014, and about \$4.1 million for 2015, and reported no tax. The losses went back to 1999 and 2000, when her returns had shown about \$1.9 million of them. For proof, she relied mostly on old returns and on worksheets of her own. In Amos v. Commissioner, the Tax Court allowed her nothing, and charged a 20% penalty, and in 2024 a [federal appeals court](https://media.ca11.uscourts.gov/opinions/unpub/files/202310532.pdf) agreed. A signed return, it said, "is merely a statement of the petitioner's claim." An audit of an earlier year that changed nothing did not help her either, because a deduction that the IRS lets pass in one year does not bind it in another. The courts did not find that the losses never happened, only that she had not proved them.

So keep the records of a loss year for as long as any of its NOL is left, and then for 3 years after the last of it is used, as the instructions to Form 172 say.

These are large numbers in the country as a whole. For 2023, individual returns deducted about \$156 billion of NOLs from other years, and added back about \$67 billion of excess business losses, according to [IRS Publication 4801](https://www.irs.gov/pub/irs-pdf/p4801.pdf).

<MultipleChoice id="MCQ-REG-01374">

Enzo reported a \$300,000 net operating loss on his 2022 return. He has carried it forward since then, and he deducts the last \$50,000 of it on his 2027 return, which the IRS examines. An audit of his 2023 return, which deducted part of the loss, changed nothing. Which of the following is correct about the \$50,000 deduction?

- It must be allowed, because the audit of the 2023 return accepted the loss
  > A deduction that the IRS lets pass in one year does not bind it in another year, so the audit of 2023 proves nothing for 2027.
- It must be allowed, because the time to assess tax for 2022 has run out
  > The IRS is examining 2027, the year that uses the loss. It may question the loss in that year, even though it can no longer assess tax for 2022.
- Enzo can prove it with a copy of the 2022 return that he signed and filed
  > A return is only the taxpayer's own statement of the loss. Enzo needs records, such as the books and receipts of the business for 2022.
- [o] Enzo must prove the 2022 loss and how much of it earlier years used
  > The taxpayer must show in the year of the deduction that the loss happened and that earlier years have not used it up.

The taxpayer has the burden of proving an NOL deduction in the year that uses it, however old the loss is. That takes proof of two things: that the 2022 loss happened, and that \$50,000 of it was still left after the years in between. A filed return only states the claim, and an earlier audit that changed nothing does not bind the IRS. So Enzo should keep the records of 2022 until 3 years after the last of the loss is used.

```drawing
id: FIG-REG-00383
# Enzo has to prove the whole bar
text: A bar. The 2022 loss: $300,000: $250,000 (used in the years between) and $50,000 (left for 2027). Books and receipts from 2022 prove its length, not the return he filed.
stack max=300000 The 2022 loss: $300,000
- gray 250000 $250,000 ;; Used in the years between
- green 50000 __$50,000__ ;; Left for 2027
small Books and receipts from 2022 prove its length, not the return he filed.
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Loss Limitation | Key Rule |
|---|---|
| Capital losses | \$3,000 a year against ordinary income (\$1,500 MFS); indefinite carryforward |
| Basis | Losses limited to basis; partners count entity debt, S shareholders count only their own loans |
| At risk | Losses limited to amounts at risk; most nonrecourse debt does not count |
| Passive activities | Passive losses offset only passive income; \$25,000 rental allowance |
| Excess business loss | Net business losses above the threshold become an NOL carryforward; now permanent |
| Hobby losses | Income taxable, expenses not deductible |
| Wash sales | Loss disallowed and added to replacement basis; stock and securities only |
| Personal-use property | Losses never deductible (except qualifying casualty losses) |
| Net operating loss | 80%-of-taxable-income limit; indefinite carryforward |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00544">

Ida, who files single, has a \$12,000 long-term capital loss carryforward from 2025. In 2026, she has \$80,000 of wages, a \$5,000 short-term capital gain, and a \$2,000 long-term capital loss. What is Ida's capital loss carryforward to 2027?

- \$4,000
  > This leaves the 2026 long-term loss out of the netting. The carryforward joins the year's netting along with all of the year's own gains and losses.
- [o] \$6,000
  > The \$14,000 net long-term loss less the \$5,000 short-term gain is a \$9,000 net capital loss. Ida deducts \$3,000 and carries forward \$6,000, all long-term.
- \$9,000
  > This is the net capital loss before the annual deduction. Ida first deducts \$3,000 of it against her wages.
- \$11,000
  > This deducts \$3,000 from the \$14,000 long-term loss without offsetting the short-term gain. When one group ends with a net gain and the other with a net loss, the two are offset.

The \$12,000 carryforward keeps its long-term character and joins the 2026 netting: the long-term group is a \$14,000 net loss (\$12,000 + \$2,000), and the short-term group is a \$5,000 net gain. Offsetting them leaves a \$9,000 net capital loss, long-term in character. Ida deducts \$3,000 against her wages, and the other \$6,000 carries forward to 2027 as a long-term loss.

```drawing
id: FIG-REG-00384
# What is left of the long-term loss
text: A running total: Carried in, $12,000; 2026 loss, plus $2,000; short-term gain, minus $5,000; deducted, minus $3,000; carried to 2027, $6,000.
bridge h=380 $
- (start) Carried in | 12000
- 2026 loss | +2000
- Short-term // gain | -5000
- Deducted | -3000
- (total) Carried // to 2027 | 6000
[phone]
table | Amount
- Carried in | $12,000
- 2026 loss | 2,000
- Short-term gain | (5,000)
- Deducted | (3,000)
- (total) Carried to 2027 | $6,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00545">

Rex, the sole shareholder of Kodiak Corp., an S corporation, materially participates in its business. At the start of 2026, his stock basis is \$0, and he has a \$30,000 loss from 2025 that was suspended under the basis limit. In 2026, he lends Kodiak \$20,000, personally guarantees its \$50,000 bank loan, and is allocated a \$10,000 ordinary loss. The at-risk and excess business loss limits do not reduce his loss further. What amount of loss may Rex deduct for 2026?

- \$0
  > This ignores Rex's loan to the corporation. A shareholder's direct loan to an S corporation gives him debt basis, which absorbs losses after stock basis is used up.
- \$10,000
  > This applies the new basis only to the 2026 loss. A loss suspended under the basis limit carries forward and is deductible as soon as there is new basis.
- [o] \$20,000
  > Rex's \$20,000 loan gives him \$20,000 of debt basis, which allows \$20,000 of the \$40,000 of losses (the \$30,000 carried forward plus the \$10,000 for 2026).
- \$40,000
  > This counts the \$50,000 guarantee as basis. A shareholder's guarantee of the corporation's bank loan gives no basis; only loans he makes directly to the corporation do.

An S corporation shareholder's basis is his stock basis plus debt basis from loans he makes directly to the corporation, but not the corporation's own borrowing, even if he guarantees it. Rex's stock basis is \$0, and his direct loan gives him \$20,000 of debt basis. The \$30,000 loss suspended in 2025 carries forward, so \$40,000 of losses compete for \$20,000 of basis. Rex deducts \$20,000, and the other \$20,000 stays suspended until he has new basis. Because he materially participates, the passive rules do not limit the loss.

```drawing
id: FIG-REG-00385
# A guarantee gives Rex no basis, and a loan does
text: Bars to compare. The bank loan he guarantees: $50,000: No basis. The loan he makes: $20,000: $20,000 (debt basis). Losses from 2025 and 2026: $40,000: $20,000 (deducted) and $20,000 (suspended).
stack max=50000 The bank loan he guarantees: $50,000
- (hatch) 50000 No basis
stack max=50000 The loan he makes: $20,000
- dark 20000 $20,000 ;; Debt basis
stack max=50000 Losses from 2025 and 2026: $40,000
- green 20000 __$20,000__ ;; Deducted
- (hatch) 20000 $20,000 ;; Suspended
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00546">

Theo owns a rental house and actively participates in renting it. At the start of 2026, he has \$22,000 of suspended passive losses from the house. In 2026, the house produces a \$6,000 operating loss before Theo sells it on December 1 to an unrelated buyer in a fully taxable sale, at a \$10,000 gain. Theo's modified AGI is \$160,000, and he has no other passive activities. What amount of the rental losses may Theo deduct for 2026?

- \$0
  > This applies only the rental allowance, which is gone at \$150,000 of modified AGI. A fully taxable sale of the entire interest to an unrelated party releases the losses anyway.
- \$10,000
  > This lets the losses offset only the passive gain on the sale. A disposition of the entire interest frees all of the losses to offset any kind of income.
- \$25,000
  > This caps the losses at the \$25,000 rental allowance. The allowance limits losses while the activity is held; a disposition releases all of them.
- [o] \$28,000
  > The sale of Theo's entire interest to an unrelated party releases the \$22,000 of suspended losses and the \$6,000 loss for 2026.

Before the sale, Theo's losses could offset only passive income: the \$25,000 allowance is reduced by 50% × (\$160,000 - \$100,000) = \$30,000, to zero. Selling his entire interest to an unrelated buyer in a fully taxable transaction changes that. All of the losses from the activity, the \$22,000 suspended from earlier years and the \$6,000 for 2026, become deductible in 2026: \$28,000, against the \$10,000 gain on the sale and then his other income.

```drawing
id: FIG-REG-00386
# The sale frees every loss from the house
text: Bars to compare. Theo's losses: $28,000: $22,000 (suspended in earlier years) and $6,000 (from 2026). What they offset after the sale: $10,000 (the gain on the sale) and $18,000 (his other income).
stack max=28000 Theo's losses: $28,000
- gray 22000 $22,000 ;; Suspended in earlier years
- gray 6000 $6,000 ;; From 2026
stack max=28000 What they offset after the sale
- dark 10000 $10,000 ;; The gain on the sale
- green 18000 $18,000 ;; His other income
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00547">

Gus and Lia file a joint return for 2026. Gus has a \$600,000 loss from a sole proprietorship, Lia has \$20,000 of ordinary income from an S corporation, and each materially participates in the business. They also have a \$50,000 loss from a limited partnership interest, a passive activity, no passive income, and \$700,000 of wages and investment income. All losses clear the basis and at-risk limits. The excess business loss threshold for a joint return is \$512,000. What is the couple's excess business loss for 2026?

- [o] \$68,000
  > The passive loss is suspended before the excess business loss limit applies, so the net business loss is \$600,000 - \$20,000 = \$580,000, which exceeds \$512,000 by \$68,000.
- \$88,000
  > This leaves out Lia's S corporation income. The limit applies to the net of all business income and losses, so that income reduces the net loss.
- \$118,000
  > This counts the \$50,000 passive loss. The passive activity rules suspend it at the third hurdle, so it never reaches the excess business loss limit this year.
- \$324,000
  > This uses the \$256,000 threshold for other filers. A joint return uses the \$512,000 threshold.

The hurdles apply in order. The \$50,000 limited partnership loss is passive, and with no passive income it is suspended at the third hurdle, so it is not part of the excess business loss computation. The fourth hurdle nets the couple's business income and losses: \$600,000 - \$20,000 = \$580,000. Wages and investment income do not count. The excess over the \$512,000 joint threshold, \$68,000, is disallowed for 2026 and carries forward as part of their NOL.

```drawing
id: FIG-REG-00387
# What reaches the fourth hurdle
text: A running total: Gus's loss, $600,000; Lia's income, minus $20,000; counts in 2026, minus $512,000; excess, $68,000. The $50,000 partnership loss stops at the passive hurdle.
bridge h=380 $
- (start) Gus's loss | 600000
- Lia's // income | -20000
- Counts // in 2026 | -512000
- (total) Excess | 68000
small The $50,000 partnership loss stops at the passive hurdle.
[phone]
table | Amount
- Gus's loss | $600,000
- Lia's income | (20,000)
- Counts in 2026 | (512,000)
- (total) Excess | $68,000
small The $50,000 partnership loss stops at the passive hurdle.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00548">

Tess, a physician, breeds and shows dogs and has reported a loss from the activity in each of the last six years. Which of the following facts most supports her position that she engages in the activity for profit?

- She earns a large salary, and the losses reduce her tax on it each year
  > Other income that the losses shelter is a factor that points toward a hobby, because it suggests a tax motive rather than a profit motive.
- She enjoys the dog shows and travels to them with her family each year
  > Elements of personal pleasure or recreation are a factor that points toward a hobby.
- Her losses from the activity have grown in each of the last six years
  > A history of growing losses is a factor that points away from a profit motive.
- [o] She keeps separate books and has changed methods to cut costs
  > Carrying on the activity in a businesslike manner, with separate records and changes made to improve profitability, supports a profit motive.

Whether an activity is engaged in for profit depends on all the facts, weighed through the nine factors in the regulations. The manner in which the activity is carried on, including businesslike records and changes in operating methods to improve profitability, supports a profit motive. A history of losses, other income for the losses to shelter, and personal pleasure all point the other way. Tess has no presumption to rely on, because she has had no profitable years, so she must make her case from the factors.

```drawing
id: FIG-REG-00388
# Which way each fact points
text: Toward profit: Separate books; New methods to cut costs. Toward a hobby: Growing losses for 6 years; A large salary to shelter; Family fun at the shows.
buckets
- Toward profit
  - __Separate books__
  - __New methods to cut costs__
- Toward a hobby
  - Growing losses for 6 years
  - A large salary to shelter
  - Family fun at the shows
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00549">

In 2026, Ava, who files single, has \$90,000 of wages and sells three investments, each held for more than one year: Polar Co. stock on November 20 at a \$4,000 loss, Grizzly Inc. bonds at a \$2,000 loss, and Panda Industries stock at a \$500 gain. On December 5, she buys the same number of Polar Co. shares. She has no capital loss carryforwards. What amount of net capital loss may Ava deduct for 2026?

- [o] \$1,500
  > The Polar loss is disallowed under the wash sale rule, so the net capital loss is the \$2,000 bond loss less the \$500 gain, within the \$3,000 limit.
- \$2,000
  > This leaves the \$500 Panda gain out of the netting. Gains and losses within the long-term group are netted before the annual limit applies.
- \$3,000
  > This counts the Polar loss, giving a \$5,500 net loss limited to \$3,000. Ava bought identical shares 15 days after the sale, so the Polar loss is disallowed.
- \$5,500
  > This ignores both the wash sale rule and the \$3,000 annual limit on deducting a net capital loss.

Ava bought substantially identical Polar shares 15 days after selling, so the \$4,000 loss is a wash sale: it is disallowed and added to the basis of the new shares. The remaining long-term items net to a \$1,500 loss (\$2,000 - \$500), which is within the \$3,000 annual limit, so Ava deducts all \$1,500 against her wages.

```drawing
id: FIG-REG-00389
# Ava's wash sale drops out before the netting
text: A table. Polar stock, bought again, Result: ($4,000); Counts: $0. Grizzly bonds, Result: (2,000); Counts: (2,000). Panda stock, Result: 500; Counts: 500. Net loss, Counts: ($1,500).
table Sale | Result | Counts
- Polar stock, bought again | ($4,000) | $0
- Grizzly bonds | (2,000) | (2,000)
- Panda stock | 500 | 500
- (total) Net loss | | ($1,500)
[phone]
table Sale | Result | Counts
- Polar | ($4,000) | $0
- Grizzly | (2,000) | (2,000)
- Panda | 500 | 500
- (total) Net loss | | ($1,500)
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00550">

Bo has unused NOL carryforwards of \$20,000 from 2016 and \$50,000 from 2023. In 2026, his taxable income before any NOL deduction is \$60,000, and he has no QBI deduction. What is Bo's NOL deduction for 2026?

- [o] \$52,000
  > The 2016 NOL is deducted first, in full. The 2023 NOL is then limited to 80% of the remaining \$40,000 of taxable income, or \$32,000.
- \$56,000
  > This applies the 80% to the NOL carryforwards (80% × \$70,000). The limit is a percentage of taxable income, not of the NOLs.
- \$60,000
  > This deducts the NOLs up to all of taxable income, the rule only for NOLs from tax years beginning before 2018. The 2023 NOL is subject to the 80% limit.
- \$68,000
  > This applies the 80% limit to the full \$60,000 of taxable income without first subtracting the 2016 NOL, which absorbs \$20,000 of it.

NOLs from tax years beginning before 2018 are used first and are not subject to the 80% limit, so Bo deducts the full \$20,000 from 2016. The 2023 NOL is limited to 80% of the taxable income left after that deduction: 80% × (\$60,000 - \$20,000) = \$32,000. His NOL deduction is \$20,000 + \$32,000 = \$52,000, leaving \$8,000 of taxable income, and the other \$18,000 of the 2023 NOL carries forward to 2027.

```drawing
id: FIG-REG-00390
# The old NOL goes first, and has no 80% limit
text: A bar. Bo's 2026 income: $60,000: $20,000 (2016 NOL, in full), $32,000 (2023 NOL: 80% of what is left) and $8,000 (taxed).
stack max=60000 Bo's 2026 income: $60,000
- gray 20000 $20,000 ;; 2016 NOL, in full
- green 32000 $32,000 ;; 2023 NOL: 80% of what is left
- (hatch) 8000 $8,000 ;; Taxed
```

</MultipleChoice>
