---
uid: reg-loss-limitations
description: "Capital losses, basis, at-risk, and passive limits, hobby losses, wash sales, and NOLs. Free REG chapter with practice questions."
---

# Loss Limitations

The tax law generally lets taxpayers deduct losses, but it does not let them shelter other income with losses they have not truly borne, with losses from activities they do not run, or with losses from activities that are not really businesses. Several separate regimes enforce that idea: the capital loss limit (§1211), the basis, at-risk, passive activity, and excess business loss rules for business losses (§§704(d), 1366(d), 465, 469, and 461(l)), the hobby loss rules (§183), the wash sale rule (§1091), and the bar on losses from personal-use property.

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

</MultipleChoice>

### Annual Deduction Limit and Carryforward {/* #annual-deduction-limit-and-carryforward */}

An individual may deduct up to **\$3,000** of net capital loss against ordinary income each year (**\$1,500** for MFS). The limit is fixed by statute. Any excess carries forward **indefinitely** and keeps its short-term or long-term character; individuals cannot carry capital losses back. In a later year, the carryforward simply joins that year's netting.

When both groups end in a loss, the annual deduction comes out of the **net short-term loss first** (§1212(b)), so the short-term part of the carryforward shrinks before the long-term part does. The carryforward therefore has a short-term part only if the net short-term loss is larger than the year's deduction.

> **Example:** Jo, who files single, has a net short-term capital loss of \$2,000 and a net long-term capital loss of \$6,000. She deducts \$3,000: the whole \$2,000 short-term loss and \$1,000 of the long-term loss. Her \$5,000 carryforward is all long-term.

See [Gains and Losses](../property-transactions/gains-and-losses.md) for the rate groups within long-term gains and the order in which a net short-term loss offsets them.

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

</MultipleChoice>

---

## Pass-Through Losses: The Four Hurdles {/* #pass-through-losses-the-four-hurdles */}

A loss allocated from a partnership or S corporation must clear **four hurdles, in order**, before it can reduce the owner's other income. A loss stopped at one hurdle never reaches the next one in that year; it is suspended and tested again in a later year.

```mermaid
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

Kai is a limited partner in Polar Partners and does not participate in its business, so the partnership is a passive activity for Kai. Before the 2026 loss, Kai's basis in the partnership interest is \$40,000, and Kai's amount at risk is \$25,000. For 2026, Polar allocates Kai an ordinary loss of \$60,000. Kai has \$10,000 of passive income from another activity and \$120,000 of wages, and the excess business loss limit does not apply. What amount of the loss is suspended under the passive activity rules for 2026?

- [o] \$15,000
  > Of the \$60,000 loss, \$40,000 clears basis and \$25,000 clears at risk. The passive rules allow \$10,000 of that \$25,000 against passive income and suspend the other \$15,000.
- \$20,000
  > This is the part of the loss that the basis hurdle stops (\$60,000 - \$40,000). Only the \$25,000 that clears both basis and at risk reaches the passive activity test.
- \$30,000
  > This skips the at-risk hurdle and applies the passive limit to the \$40,000 that clears basis. The at-risk rules stop \$15,000 of it first.
- \$50,000
  > This applies the passive limit to the whole loss. The basis and at-risk hurdles come first, and a loss they stop never reaches the passive test that year.

The hurdles apply in order. Basis allows \$40,000 of the \$60,000 loss and suspends \$20,000. The amount at risk allows \$25,000 of that \$40,000 and suspends \$15,000. The passive activity rules then let the \$25,000 offset only passive income, so \$10,000 is deductible and \$15,000 is suspended as a passive loss; the wages cannot absorb it. Each suspended layer (\$20,000 + \$15,000 + \$15,000 = \$50,000) is tested again in a later year under the hurdle that stopped it.

</MultipleChoice>

### Hurdle 1: Basis {/* #hurdle-1-basis */}

An owner cannot deduct losses greater than his or her **tax basis** in the entity, and basis cannot go below zero.

| Entity | What Basis Includes |
|---|---|
| **S corporation** | Stock basis (investment, plus income, less distributions and losses) **plus debt basis** from loans the shareholder made directly to the corporation |
| **Partnership** | Outside basis (built the same way) **plus** the partner's share of **all partnership liabilities**, recourse and nonrecourse |

The difference in the second column is a favorite exam point. A partner's share of a bank loan to the partnership increases basis; an S corporation shareholder gets basis only from his or her own direct loans to the corporation, not from the corporation's borrowing, even if the shareholder guarantees it.

Two owners of an S corporation had each put in \$10,000. The corporation borrowed \$300,000 from a bank, the owners guaranteed the loan, and the two deducted more than \$10,000 each. In 1989, a [federal appeals court](https://law.resource.org/pub/us/case/reporter/F2/875/875.F2d.420.88-3129.html) held that they could not. "The guarantee is merely a promise to pay in the future if certain unfortunate events should occur," it said, and they had not paid anything on it.

> **Example:** Lee invested \$50,000 in an S corporation and has received no distributions. The corporation allocates a \$70,000 loss to Lee, who has made no loans to it. Lee may deduct only **\$50,000**. The other \$20,000 is suspended and carries forward indefinitely until Lee has new basis.

<MultipleChoice id="MCQ-REG-00524">

Eli owns a 25% interest in Panda Partners, a general partnership, and works full time in its business. Before the 2026 loss, Eli's basis from his contributions and earlier years' results is \$10,000, not counting partnership liabilities. Panda's only liabilities are a \$60,000 bank loan for which the partners are personally liable and a \$20,000 nonrecourse loan secured by equipment, and Eli's share of each is 25%. Eli's share of Panda's 2026 ordinary loss is \$50,000. What amount of Eli's loss is suspended under the basis limitation?

- \$0
  > This adds all \$80,000 of partnership liabilities to Eli's basis. A partner's basis includes only his share of the liabilities, here 25%.
- [o] \$20,000
  > Eli's basis is \$10,000 plus his 25% share of both loans, \$15,000 + \$5,000, or \$30,000, so \$20,000 of the \$50,000 loss is suspended.
- \$25,000
  > This counts only Eli's share of the recourse loan. Nonrecourse debt is left out of the amount at risk, the next hurdle, but a partner's share of it is part of basis.
- \$40,000
  > This counts no liabilities, which is the rule for an S corporation shareholder who has made no loans. A partner's basis includes his share of all partnership liabilities.

A partner's basis includes his share of all partnership liabilities, recourse and nonrecourse: \$10,000 + 25% × \$60,000 + 25% × \$20,000 = \$30,000. Eli may deduct \$30,000 of the loss as far as the basis limit goes, and the other \$20,000 is suspended until he has new basis. The next hurdle then trims the \$30,000: his share of the nonrecourse loan is not at risk, so only \$25,000 clears the at-risk rules.

</MultipleChoice>

### Hurdle 2: At Risk (§465) {/* #hurdle-2-at-risk-465 */}

A loss that passes the basis test is next limited to the amount the taxpayer has **at risk** in the activity. The at-risk amount generally includes:

- Cash and the adjusted basis of property contributed
- Amounts borrowed for the activity for which the taxpayer is **personally liable**
- Amounts borrowed and secured by property **not used in the activity**
- **Qualified nonrecourse financing** for real estate (generally a commercial lender's loan secured by the real property)

Other **nonrecourse** debt does not count. That is the usual gap between basis and at risk: a partner's share of the partnership's nonrecourse debt adds to basis but not to the amount at risk.

> **Example:** Nora contributes \$20,000 cash to Grizzly Partners, which buys equipment with a nonrecourse loan; Nora's share of the loan is \$30,000. Her basis is \$50,000, but she has only \$20,000 at risk. If the partnership allocates her a \$35,000 loss, all of it clears the basis hurdle, but the at-risk rule allows only **\$20,000**. The other \$15,000 is suspended until her amount at risk increases.

```drawing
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

At the start of 2026, Rory contributes \$30,000 of cash to Polar Partners for a 25% interest. Rory's share of the partnership's liabilities is \$20,000 of recourse debt, for which Rory is personally liable, and \$40,000 of nonrecourse debt that is not qualified nonrecourse financing. For 2026, Polar allocates Rory an ordinary loss of \$100,000. Rory materially participates in the business, and the excess business loss limit does not apply. What amount of the loss may Rory deduct for 2026?

- \$30,000
  > This counts only the cash contributed. Rory is also at risk for the \$20,000 of recourse debt for which Rory is personally liable.
- [o] \$50,000
  > Rory's \$90,000 basis allows the first \$90,000 of the loss, but only \$50,000 (the cash plus the recourse debt) is at risk, so \$50,000 is deductible.
- \$90,000
  > This stops at the basis limit. A partner's share of ordinary nonrecourse debt adds to basis but not to the amount at risk.
- \$100,000
  > This deducts the whole loss. The loss is limited first to Rory's basis (\$90,000) and then to the amount at risk (\$50,000).

Rory's basis is the \$30,000 contribution plus the share of all partnership liabilities, \$20,000 + \$40,000, or \$90,000, so \$90,000 of the loss clears the basis hurdle and \$10,000 is suspended. The amount at risk counts cash and debt for which Rory is personally liable, but not ordinary nonrecourse debt: \$30,000 + \$20,000 = \$50,000. Rory deducts \$50,000, and the other \$40,000 that cleared the basis hurdle is suspended under the at-risk rules until the amount at risk increases. Because Rory materially participates, the passive activity rules do not limit the loss.

</MultipleChoice>

### Hurdle 3: Passive Activity Losses (§469) {/* #hurdle-3-passive-activity-losses-469 */}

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

</MultipleChoice>

#### The \$25,000 Rental Real Estate Allowance {/* #the-25000-rental-real-estate-allowance */}

An individual who owns at least 10% of a rental real estate activity and **actively participates** in it (a lower bar than material participation, met by approving tenants and setting rents) may deduct up to **\$25,000** of rental losses against nonpassive income each year. The allowance shrinks by 50% of modified AGI over \$100,000 and is gone at \$150,000. These amounts are fixed by statute. An MFS filer who lived with his or her spouse at any time during the year gets no allowance.

> **Example:** Sam actively participates in a rental property that produces a \$30,000 loss, and Sam's modified AGI is \$120,000. The allowance is reduced by 50% × (\$120,000 - \$100,000) = \$10,000, leaving \$15,000. Sam deducts **\$15,000** and suspends the other \$15,000.

```drawing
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

</MultipleChoice>

#### Disposing of a Passive Activity {/* #disposing-of-a-passive-activity */}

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

</MultipleChoice>

#### Passive, Active, and Portfolio Income {/* #passive-active-and-portfolio-income */}

For the passive activity rules, income falls into three baskets. **Active income** includes wages and income from businesses in which the taxpayer materially participates. **Passive income** is net income from passive activities, including a gain on selling an interest in one. **Portfolio income** is interest, dividends, annuities, and royalties not earned in the ordinary course of a business, plus gains on property held for investment. Passive losses can offset only the passive basket, so they cannot shelter wages or portfolio income.

```drawing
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

In 2026, Fern, a limited partner in both Polar Partners and Grizzly Partners, does not participate in either business. Polar allocates her a \$40,000 ordinary loss, which clears the basis and at-risk limits. Grizzly allocates her \$9,000 of ordinary business income and \$6,000 of interest income from bonds it holds as an investment. Fern also has \$10,000 of qualified dividends from her own brokerage account and \$90,000 of wages. What amount of the Polar loss is suspended under the passive activity rules for 2026?

- \$0
  > This lets the loss offset all of Fern's income, including her wages. Passive losses can offset only passive income.
- \$15,000
  > This treats the interest and the dividends as passive income. Interest and dividends are portfolio income, which passive losses cannot offset.
- \$25,000
  > This treats Grizzly's interest income as passive because Grizzly is a passive activity. Portfolio income keeps its character even when a passive activity earns it.
- [o] \$31,000
  > Only Grizzly's \$9,000 of ordinary business income is passive, so \$9,000 of the \$40,000 loss is deductible and \$31,000 is suspended.

Both partnerships are passive activities for Fern, a limited partner who does not participate. Polar's \$40,000 loss can offset only passive income, and her only passive income is Grizzly's \$9,000 of ordinary business income. The \$6,000 of interest on Grizzly's investment bonds is portfolio income even though a passive activity earned it, and her dividends are portfolio income too, so neither absorbs the loss. The wages are active income. Fern deducts \$9,000 of the loss and suspends \$40,000 - \$9,000 = \$31,000.

</MultipleChoice>

#### The Rental Allowance for Married Taxpayers {/* #the-rental-allowance-for-married-taxpayers */}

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

</MultipleChoice>

### Hurdle 4: Excess Business Loss (§461(l)) {/* #hurdle-4-excess-business-loss-461l */}

After the first three hurdles, a noncorporate taxpayer's **net business losses** for the year (business deductions minus business income and gains, combined across all businesses; wages do not count as business income) are deductible only up to an indexed threshold. The excess is disallowed for the year and carries forward as part of the taxpayer's **net operating loss**. The One Big Beautiful Bill Act (OBBBA, P.L. 119-21) made this limit permanent (it was already scheduled to run through 2028) and reset the threshold to a lower base starting in 2026. For 2026, the threshold is \$256,000 (\$512,000 MFJ); for 2027, it is \$264,000 (\$528,000 MFJ).

> **Example:** In 2026, Morgan and Casey file jointly. After the basis, at-risk, and passive limits, Morgan has an \$800,000 net loss from a partnership in which Morgan materially participates, and the couple has no other business income. The excess business loss is \$800,000 - \$512,000 = **\$288,000**. They deduct \$512,000 in 2026, and the \$288,000 becomes an NOL carryforward.

All four hurdles can stop part of one loss. Say that Percy, who is single, has a \$500,000 share of a partnership's loss for 2026. He has \$420,000 of basis, \$360,000 at risk, and \$25,000 of income from another business that he does not work in. Basis stops \$80,000, and the at-risk rule stops \$60,000 more. If he does not materially participate in the partnership's business either, the passive rule allows only the \$25,000 that his passive income absorbs, and stops \$335,000.

If he does materially participate, the whole \$360,000 clears the third hurdle. His net business loss is then \$360,000 - \$25,000 = \$335,000, which is \$79,000 over the \$256,000 threshold. He uses the other \$281,000 of the loss, and the \$79,000 becomes an NOL carryforward.

```drawing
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

</MultipleChoice>

---

## Hobby Losses (§183) {/* #hobby-losses-183 */}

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

A couple in Illinois bred Tennessee Walking Horses and reported a loss in every year from 1994 to 2009 but one. For 2003 to 2005 alone, they deducted about \$430,000 of those losses. In 2016, a [federal appeals court](https://static.case.law/f3d/811/html/0890-01.html) agreed with the IRS that they had not run it for profit. Their records were poor, and as the losses went on, not much changed.

```drawing
# Sixteen years of horses, and one profit
text: Sixteen blocks, one for each year from 1994 to 2009. Only 1997 is green, for a profit of $1,500. The other fifteen years are losses.
slide: reg/6.8/motive/4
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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00534">

Each of the following taxpayers has a net loss from an activity for 2026. Which taxpayer's activity is presumed to be engaged in for profit?

- [o] Ana, who breeds and races horses and had a profit in 2 of the last 7 years
  > For an activity of breeding, training, showing, or racing horses, a profit in 2 of the last 7 years is enough for the presumption.
- Ben, who breeds show dogs and had a profit in 2 of the last 7 years
  > The 2-of-7 test applies only to horses. Dog breeding is held to the general test, a profit in 3 of the last 5 years.
- Cal, who sells photographs and had a profit in 2 of the last 5 years
  > The general presumption requires a profit in 3 of the last 5 years. Cal can still try to prove a profit motive from all the facts, but he is not presumed to have one.
- Dee, who restores furniture and keeps a written business plan but has had no profits
  > A business plan is one of the factors that can show a profit motive, but the presumption depends on profitable years, and Dee has none.

An activity is presumed to be engaged in for profit if it shows a profit in 3 of the last 5 years, or 2 of the last 7 for breeding, training, showing, or racing horses. Only Ana meets a test. The others may still prove a profit motive under the nine factors, but they have to make that case without the presumption, and the IRS may rebut even a presumption with contrary facts.

</MultipleChoice>

---

## Wash Sales (§1091) {/* #wash-sales-1091 */}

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

</MultipleChoice>

### Partial Replacements and Purchases by a Spouse {/* #partial-replacements-and-purchases-by-a-spouse */}

The wash sale rule disallows a loss only to the extent the shares are replaced. When the taxpayer buys back fewer shares than were sold, the loss is split per share: the loss on the number of shares bought back is disallowed and added to their basis, and the loss on the rest is deductible.

The rule also looks beyond the taxpayer's own brokerage account. A purchase of substantially identical stock by the taxpayer's spouse, or by a corporation the taxpayer controls, triggers it just as the taxpayer's own purchase does, and so does a purchase inside the taxpayer's IRA, where the disallowed loss is lost for good (see [Determination of Basis](../property-transactions/determination-of-basis.md#replacement-shares-bought-in-an-ira)). Ordinarily, stock of a different company is not substantially identical, even a competitor's in the same industry, so a taxpayer may sell one company's shares at a loss, buy another's right away, and still deduct the loss.

> **Example:** Rafe owns 200 shares of Polar Co. stock that cost \$10,000, or \$50 a share, and sells all 200 for \$6,000, a \$4,000 loss (\$20 a share). Two weeks later he buys 50 Polar shares for \$1,600. The loss on 50 shares, \$1,000, is disallowed and added to the new shares' basis, which becomes \$2,600, and Rafe deducts the other \$3,000. The same \$1,000 would be disallowed if his wife had bought the 50 shares instead.

```drawing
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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00538">

Each of the following taxpayers sells Polar Co. stock at a loss on November 10, 2026. Which taxpayer's loss is disallowed under the wash sale rule?

- Ana, who buys Polar Co. stock on December 20
  > December 20 is 40 days after the sale, outside the 30-day window, so Ana's loss is allowed.
- Ben, who buys stock of Bear Co., a competitor in the same industry, on November 12
  > Stock of a different company is ordinarily not substantially identical, even when the two companies compete in the same industry.
- [o] Cy, whose wife buys Polar Co. stock in her own account on November 20
  > A purchase of substantially identical stock by the taxpayer's spouse within the window disallows the loss as if the taxpayer had made it.
- Di, who had bought additional Polar Co. shares on September 25
  > September 25 is 46 days before the sale, outside the 30 days before it, so the earlier purchase does not make a wash sale.

The wash sale window runs from 30 days before the sale to 30 days after it, here October 11 through December 10, 2026, and it reaches purchases by the taxpayer's spouse as well as the taxpayer. Cy's wife bought Polar stock 10 days after his sale, so his loss is disallowed. Ana's and Di's purchases fall outside the window, and Ben bought stock of a different company, which is not substantially identical.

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

</MultipleChoice>

### Vacation Homes Rented Part of the Year {/* #vacation-homes-rented-part-of-the-year */}

A vacation home that the owner both uses and rents out is partly personal-use property and partly a rental, and §280A keeps the personal side from producing a rental loss. The test is whether the owner **used the home as a residence**: personal use for more than the greater of **14 days** or **10% of the days rented** at a fair rental. Personal use includes days the owner or a family member uses the home and days it is rented to anyone at less than a fair rental, but not days the owner spends working full time on repairs.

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00541">

In 2026, Hope rents her lake cabin at a fair rental for 90 days and receives \$13,500 of rent. She and her family use the cabin for 30 days. The expenses allocated to the rental days are \$4,000 of mortgage interest and property taxes, \$6,500 of utilities, insurance, and maintenance, and \$5,000 of depreciation. Hope's modified AGI is \$80,000, she actively participates in renting the cabin, and she has no passive income. What amount of rental expenses may Hope deduct for 2026, and what amount carries forward to 2027, respectively?

- \$10,500; \$5,000
  > This disallows all of the depreciation. Depreciation comes last, but it is allowed to the extent rental income remains after the interest, taxes, and operating expenses, here \$3,000.
- \$13,500; \$0
  > This applies the right limit but treats the \$2,000 of depreciation that does not fit as lost. Expenses disallowed by the limit carry forward to the next year.
- [o] \$13,500; \$2,000
  > Hope used the cabin as a residence, so her rental expenses are deductible only up to the \$13,500 of rent, and the \$2,000 of depreciation that does not fit carries forward.
- \$15,500; \$0
  > This treats the cabin as a rental subject to the passive activity rules, where Hope's \$25,000 allowance would cover the \$2,000 loss. A home used as a residence cannot produce a rental loss.

Hope's 30 days of personal use exceed the greater of 14 days or 9 days (10% of 90), so she used the cabin as a residence, and because she rented it for 15 days or more, the rent is included and the rental expenses are deductible only up to it. In order, she deducts the \$4,000 of interest and taxes and the \$6,500 of operating expenses, which leaves \$3,000 of rental income for depreciation. She deducts \$13,500 in all, and the other \$2,000 of depreciation carries forward to 2027, where it will again be limited by that year's rental income.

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

</MultipleChoice>

### Computing an Individual's NOL {/* #computing-an-individuals-nol */}

An individual's NOL is not simply negative taxable income. Section 172(d) adjusts the computation so that only real business losses carry to other years. The adjustment the exam tests most is for **nonbusiness deductions**, including the standard deduction: they are allowed only up to **nonbusiness income**, such as interest, dividends, and annuities. Any excess is added back. Wages count as business income here, because working as an employee is a trade or business, the opposite of the excess business loss rule, where wages do not count. The computation also allows no deduction for a net capital loss, for an NOL carried from another year, or for the QBI deduction.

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

</MultipleChoice>

---

## Summary {/* #summary */}

| Loss Limitation | IRC Section | Key Rule |
|---|---|---|
| Capital losses | §1211 | \$3,000 a year against ordinary income (\$1,500 MFS); indefinite carryforward |
| Basis | §§704(d), 1366(d) | Losses limited to basis; partners count entity debt, S shareholders count only their own loans |
| At risk | §465 | Losses limited to amounts at risk; most nonrecourse debt does not count |
| Passive activities | §469 | Passive losses offset only passive income; \$25,000 rental allowance |
| Excess business loss | §461(l) | Net business losses above the threshold become an NOL carryforward; now permanent |
| Hobby losses | §183 | Income taxable, expenses not deductible |
| Wash sales | §1091 | Loss disallowed and added to replacement basis; stock and securities only |
| Personal-use property | §165(c) | Losses never deductible (except qualifying casualty losses) |
| Net operating loss | §172 | 80%-of-taxable-income limit; indefinite carryforward |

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00545">

Rex owns all of the stock of Kodiak Corp., an S corporation, and materially participates in its business. At the start of 2026, his stock basis is \$0, and he has a \$30,000 loss from 2025 that was suspended under the basis limit. During 2026, Rex lends Kodiak \$20,000 directly and personally guarantees a \$50,000 bank loan to Kodiak. Kodiak allocates Rex a \$10,000 ordinary loss for 2026. The at-risk and excess business loss limits do not reduce the loss further. What amount of loss may Rex deduct for 2026?

- \$0
  > This ignores Rex's loan to the corporation. A shareholder's direct loan to an S corporation gives him debt basis, which absorbs losses after stock basis is used up.
- \$10,000
  > This applies the new basis only to the 2026 loss. A loss suspended under the basis limit carries forward and is deductible as soon as there is new basis.
- [o] \$20,000
  > Rex's \$20,000 loan gives him \$20,000 of debt basis, which allows \$20,000 of the \$40,000 of losses (the \$30,000 carried forward plus the \$10,000 for 2026).
- \$40,000
  > This counts the \$50,000 guarantee as basis. A shareholder's guarantee of the corporation's bank loan gives no basis; only loans he makes directly to the corporation do.

An S corporation shareholder's basis is his stock basis plus debt basis from loans he makes directly to the corporation, but not the corporation's own borrowing, even if he guarantees it. Rex's stock basis is \$0, and his direct loan gives him \$20,000 of debt basis. The \$30,000 loss suspended in 2025 carries forward, so \$40,000 of losses compete for \$20,000 of basis. Rex deducts \$20,000, and the other \$20,000 stays suspended until he has new basis. Because he materially participates, the passive rules do not limit the loss.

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00547">

Gus and Lia file a joint return for 2026. Gus has a \$600,000 loss from a sole proprietorship in which he materially participates, and Lia has \$20,000 of ordinary income from an S corporation in which she materially participates. They also have a \$50,000 loss from a limited partnership interest, a passive activity, and no passive income. Their wages and investment income total \$700,000. All of the losses clear the basis and at-risk limits. For 2026, the excess business loss threshold is \$512,000 for a joint return. What is the couple's excess business loss for 2026?

- [o] \$68,000
  > The passive loss is suspended before the excess business loss limit applies, so the net business loss is \$600,000 - \$20,000 = \$580,000, which exceeds \$512,000 by \$68,000.
- \$88,000
  > This leaves out Lia's S corporation income. The limit applies to the net of all business income and losses, so that income reduces the net loss.
- \$118,000
  > This counts the \$50,000 passive loss. The passive activity rules suspend it at the third hurdle, so it never reaches the excess business loss limit this year.
- \$324,000
  > This uses the \$256,000 threshold for other filers. A joint return uses the \$512,000 threshold.

The hurdles apply in order. The \$50,000 limited partnership loss is passive, and with no passive income it is suspended at the third hurdle, so it is not part of the excess business loss computation. The fourth hurdle nets the couple's business income and losses: \$600,000 - \$20,000 = \$580,000. Wages and investment income do not count. The excess over the \$512,000 joint threshold, \$68,000, is disallowed for 2026 and carries forward as part of their NOL.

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

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00549">

In 2026, Ava, who files single, has \$90,000 of wages and the following transactions, all in assets she held for more than one year. On November 20, she sells Polar Co. stock at a \$4,000 loss, and on December 5 she buys the same number of Polar Co. shares. She also sells Grizzly Inc. bonds at a \$2,000 loss and Panda Industries stock at a \$500 gain. She has no capital loss carryforwards. What amount of net capital loss may Ava deduct for 2026?

- [o] \$1,500
  > The Polar loss is disallowed under the wash sale rule, so the net capital loss is the \$2,000 bond loss less the \$500 gain, within the \$3,000 limit.
- \$2,000
  > This leaves the \$500 Panda gain out of the netting. Gains and losses within the long-term group are netted before the annual limit applies.
- \$3,000
  > This counts the Polar loss, giving a \$5,500 net loss limited to \$3,000. Ava bought identical shares 15 days after the sale, so the Polar loss is disallowed.
- \$5,500
  > This ignores both the wash sale rule and the \$3,000 annual limit on deducting a net capital loss.

Ava bought substantially identical Polar shares 15 days after selling, so the \$4,000 loss is a wash sale: it is disallowed and added to the basis of the new shares. The remaining long-term items net to a \$1,500 loss (\$2,000 - \$500), which is within the \$3,000 annual limit, so Ava deducts all \$1,500 against her wages.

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

</MultipleChoice>
