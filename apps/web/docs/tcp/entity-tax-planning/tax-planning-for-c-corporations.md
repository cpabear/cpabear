---
uid: tcp-tax-planning-for-c-corporations
description: "C corporation planning: loss carryovers, state tax, timing, estimated tax, and ownership changes. Free TCP chapter with practice questions."
---

# Tax Planning for C Corporations

<Picture name="company-and-owner-table" />

Planning for a C corporation means thinking about two taxpayers at once: the corporation, which pays 21% on its income, and its shareholders, who pay again when earnings come out. Good planning lowers the combined bill and gets the timing right. The TCP blueprint asks you to put dollar amounts on that planning: the tax saved by using loss carryovers, the state tax effect of where a business locates, the effect of rate and law changes on when to report income and expenses, the estimated payments needed to avoid a penalty, and the tax result of contributions and distributions after formation. This chapter builds on the compliance rules in [C Corporations](../entity-tax-compliance/c-corporations.md) and takes those topics in that order.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) left the 21% rate and the NOL rules alone, but it changed several of the timing tools below: it made 100% bonus depreciation permanent, restored immediate expensing of domestic research costs, and added a 1% floor on corporate charitable deductions. Those provisions have been eligible for TCP testing since July 1, 2026.

---

## Getting the Most From Loss Carryovers {/* #getting-the-most-from-loss-carryovers */}

### Net Operating Losses {/* #net-operating-losses */}

<Picture name="empty-cafe" />

An NOL is worth the tax it saves: the NOL deduction times the 21% rate. Because post-2017 NOLs can offset only 80% of taxable income, at least 20% of each year's pre-NOL income stays taxable, so a large NOL takes several years to use.

> **Example:** Bear Co. has a \$1,000,000 NOL carryforward from 2025 and expects \$600,000 of taxable income before the NOL deduction in 2026. The deduction is limited to 80% × \$600,000 = **\$480,000**, which saves 21% × \$480,000 = **\$100,800** of tax. Bear Co. still pays tax on \$120,000 and carries \$520,000 forward.

Planning ideas include accelerating income into years when NOLs are available and slowing down discretionary deductions in those years, for example by electing out of bonus depreciation, so that more income is available for the NOL to absorb.

A corporation cannot hold an NOL back for a better year. The loss goes to the earliest year that has taxable income, and that year uses as much of it as the 80% limit allows, whether or not the corporation would rather wait. What planning can change is how much income the year has.

> **Example:** Koala Inc. has a \$600,000 NOL carryforward from 2024. In March 2026, it bought a \$300,000 machine, and its 2026 taxable income is \$500,000 before the machine and the NOL deduction. It can take bonus depreciation, or elect out and deduct \$60,000 on the machine in 2026.
>
> | 2026 | Bonus depreciation | Electing out |
> |---|---:|---:|
> | Income before the machine | \$500,000 | \$500,000 |
> | Depreciation on the machine | (300,000) | (60,000) |
> | Taxable income before the NOL deduction | \$200,000 | \$440,000 |
> | NOL deduction (80%) | (160,000) | (352,000) |
> | **Taxable income** | **\$40,000** | **\$88,000** |
> | Tax at 21% | \$8,400 | \$18,480 |
>
> Electing out costs \$18,480 - \$8,400 = **\$10,080** more in 2026, but it leaves \$48,000 more to deduct later: \$248,000 of the NOL and \$240,000 of the machine, against \$440,000 of the NOL alone. What those deductions are worth depends on the rate when they are used:
>
> - **The rate stays at 21%:** they save 21% × \$48,000 = \$10,080, exactly what they cost, so Koala has only paid tax early.
> - **The rate rises to 28%:** they save 28% × \$48,000 = \$13,440, and electing out comes out **\$3,360** ahead.
> - **The rate falls to 15%:** they save 15% × \$48,000 = \$7,200, and electing out ends **\$2,880** behind.
>
> The mix matters too: the NOL can erase only 80% of a later year's income, while depreciation has no such limit.

```drawing
id: FIG-TCP-01180
# Electing out leaves more to deduct later
text: Two bars on one scale, for what Koala Inc. has left to deduct after 2026. With bonus depreciation, it has $440,000 of the old loss. Electing out, it has $248,000 of the old loss and $240,000 of the machine, or $488,000 in all.
slide: tcp/10.1/later
stack max=488000 Bonus depreciation: $440,000 left
- gray 440000 $440,000 ;; Old loss
stack max=488000 Electing out: $488,000 left
- gray 248000 $248,000 ;; Old loss
- green 240000 $240,000 ;; Machine
```

<MultipleChoice id="MCQ-TCP-00536">

Kodiak Corp., a C corporation, has a \$900,000 NOL carryforward from 2023. In 2026, it places in service \$500,000 of 5-year equipment that qualifies for 100% bonus depreciation. Its 2026 taxable income is \$700,000 before depreciation on the equipment and the NOL deduction. If Kodiak elects out of bonus depreciation, and its 2026 MACRS deduction on the equipment is therefore \$100,000, what is its 2026 NOL deduction?

- \$160,000
  > This is the NOL deduction if Kodiak takes bonus depreciation: 80% × (\$700,000 - \$500,000). Electing out leaves more income for the NOL to absorb.
- [o] \$480,000
  > Electing out leaves \$600,000 of taxable income before the NOL (\$700,000 - \$100,000 of MACRS depreciation), and the NOL can offset 80% of it.
- \$560,000
  > This takes 80% of income before any depreciation on the equipment. Electing out of bonus depreciation still leaves the \$100,000 of regular MACRS depreciation for 2026.
- \$600,000
  > This lets the NOL offset all of the income. An NOL that arose after 2017 can offset at most 80% of taxable income.

With bonus depreciation, taxable income before the NOL is \$200,000, the NOL deduction is \$160,000, and \$740,000 of NOL carries forward. Electing out raises taxable income before the NOL to \$700,000 - \$100,000 = \$600,000, so the NOL deduction is 80% × \$600,000 = \$480,000, and only \$420,000 carries forward. Kodiak pays tax on \$120,000 instead of \$40,000 this year, but it uses \$320,000 more of the NOL now and keeps \$400,000 of depreciation on the equipment for later years, when it can offset income the NOL no longer shelters.

```drawing
id: FIG-TCP-00782
# Electing out puts more of the NOL to work in 2026
text: Bars to compare. With bonus depreciation: $40,000 is taxed: $500,000 (depreciation) and $160,000 (NOL). Electing out: $120,000 is taxed: $100,000 (depreciation), $480,000 (NOL) and $120,000 (taxed). The NOL covers 80% of what is left after depreciation.
stack max=700000 With bonus depreciation: $40,000 is taxed
- gray 500000 $500,000 ;; Depreciation
- green 160000 $160,000 ;; NOL
- dark 40000
stack max=700000 Electing out: $120,000 is taxed
- gray 100000 $100,000 ;; Depreciation
- green 480000 $480,000 ;; NOL
- dark 120000 $120,000 ;; Taxed
small The NOL covers 80% of what is left after depreciation.
```

</MultipleChoice>

### Section 382 Planning {/* #section-382-planning */}

After an ownership change, §382 limits the annual use of pre-change NOLs to the value of the loss corporation's stock times the long-term tax-exempt rate. A buyer should value a target's NOLs at the present value of the deductions it can actually take, not at face value. The 80% limit still applies, so in a year after the change the NOL deduction is the smaller of the §382 limitation and 80% of taxable income.

| Planning approach | Detail |
|---|---|
| **Avoid an ownership change** | Keep the increase in 5% shareholders' ownership at 50 percentage points or less over the 3-year testing period |
| **Value the NOLs realistically** | The annual limitation, times 21%, is the most tax the NOLs can save in a normal year. A year can save more only when unused limitation from an earlier year, or a recognized built-in gain, adds to its limitation |
| **Use built-in gains** | If the loss corporation has a net unrealized built-in gain, gains it recognizes within 5 years after the change increase the limitation |
| **Watch built-in losses** | If it has a net unrealized built-in loss, losses it recognizes within 5 years (including depreciation on those assets) are limited like NOLs |

<Picture name="narrow-loss-pipe" />

> **Example:** Polar Inc. has \$2,000,000 of NOLs and is about to be acquired in a transaction that will be an ownership change. Its stock is worth \$5,000,000, and the long-term tax-exempt rate is 4%.
>
> 1. **Annual §382 limitation:** \$5,000,000 × 4% = **\$200,000**
> 2. **Most the NOLs can save in a normal year:** 21% × \$200,000 = **\$42,000**
> 3. **Time to use them:** at least \$2,000,000 ÷ \$200,000 = 10 years
>
> So the buyer should value the NOLs at the present value of \$42,000 a year, far less than 21% of \$2,000,000.

A second example follows the limit through two years and puts a price on the losses.

> **Example:** Panda Industries has \$1,200,000 of NOLs from 2023 and 2024. Wren buys all of its stock from Otis at the end of 2026, when the stock is worth \$2,000,000 and the long-term tax-exempt rate is 4%, so the annual §382 limitation is **\$80,000**.
>
> | | 2027 | 2028 |
> |---|---:|---:|
> | Taxable income before the NOL deduction | \$60,000 | \$500,000 |
> | 80% of taxable income | \$48,000 | \$400,000 |
> | §382 limitation, with any unused amount from the year before | \$80,000 | \$112,000 |
> | **NOL deduction** (the smaller) | **\$48,000** | **\$112,000** |
> | Unused limitation that carries forward | \$32,000 | \$0 |
>
> At the end of 2028, \$1,200,000 - \$48,000 - \$112,000 = \$1,040,000 of the NOLs is still waiting.
>
> Otis asked for \$252,000 more, which is 21% of \$1,200,000. At \$80,000 a year, though, the NOLs save 21% × \$80,000 = \$16,800 a year for 15 years. To a buyer who wants an 8% return, 15 payments of \$16,800 are worth about **\$144,000** today, and only if Panda earns enough in every one of those years.

```drawing
id: FIG-TCP-01166
# What $1,200,000 of old losses is worth to the buyer
text: Two bars on one scale. At full value, 21% of Panda Industries' $1,200,000 of old losses is $252,000 of tax. Because only $80,000 a year gets past the Section 382 limit, the losses save $16,800 a year for 15 years, which is worth about $144,000 today at 8%.
stack max=252000 What the seller asks for: 21% of the losses
- gray 252000 $252,000
stack max=252000 What $16,800 a year for 15 years is worth today, at 8%
- green 144000 About $144,000
```

A built-in gain helps only if it is large for the corporation. A net unrealized built-in gain or loss counts only when it is more than the smaller of \$10,000,000 or 15% of the FMV of the corporation's assets, not counting cash (§382(h)(3)(B)). If Panda's assets are worth \$2,000,000, that is \$300,000. Suppose its only built-in gain is \$400,000 on land. If it sells the land in 2029, the limitation for that year rises from \$80,000 to \$480,000. With a \$100,000 built-in gain, the limitation would stay at \$80,000.

<MultipleChoice id="MCQ-TCP-00537">

On December 31, 2025, Kodiak Corp. had an ownership change. At that time its stock was worth \$4,000,000, the long-term tax-exempt rate was 3.5%, and it had \$900,000 of NOL carryforwards from 2021 through 2024. Kodiak has no net unrealized built-in gain or loss. Its 2026 taxable income before any NOL deduction is \$300,000. How much federal income tax does Kodiak's NOL deduction save for 2026?

- [o] \$29,400
  > The §382 limitation of \$140,000 (\$4,000,000 × 3.5%) is less than 80% of taxable income, so it caps the deduction, which saves 21% × \$140,000.
- \$50,400
  > This applies only the 80% limit (80% × \$300,000 = \$240,000). After an ownership change, §382 also caps the pre-change NOLs Kodiak can use each year.
- \$63,000
  > This lets the NOLs offset all of the income. NOLs that arose after 2017 offset at most 80% of taxable income, and §382 limits them further.
- \$140,000
  > This is the NOL deduction itself, not the tax it saves. The saving is the deduction times the 21% rate.

Two limits apply, and the smaller one controls. The §382 limitation is \$4,000,000 × 3.5% = \$140,000 a year, and the 80% limit is 80% × \$300,000 = \$240,000. Kodiak deducts \$140,000, saving 21% × \$140,000 = \$29,400, pays tax on the other \$160,000, and carries \$760,000 forward. At this pace the NOLs take years to use, which is why a buyer values them well below 21% of their face amount.

```drawing
id: FIG-TCP-00783
# The smaller of two ceilings decides
text: Bars to compare. 2026 income before the NOL: $300,000. 80% of that income: $240,000. The Section 382 limitation: $140,000 deducted. At 21%, the deduction saves $29,400.
stack max=300000 2026 income before the NOL
- gray 300000 $300,000
stack max=300000 80% of that income
- gray 240000 $240,000
stack max=300000 The Section 382 limitation
- green 140000 __$140,000__ deducted
small At 21%, the deduction saves $29,400.
```

</MultipleChoice>

### Capital Loss Carryovers {/* #capital-loss-carryovers */}

A C corporation's capital losses offset only capital gains and expire after a 3-year carryback and a 5-year carryforward. Planning is about making sure gains arrive before the losses expire.

| Strategy | Description |
|---|---|
| **Harvest gains before expiration** | Sell appreciated capital assets in a year when an expiring carryforward can absorb the gain |
| **Carry back first** | A new capital loss goes back 3 years first and produces a refund of tax paid on earlier capital gains |
| **Use §1231 gains** | A net §1231 gain is treated as long-term capital gain, so selling business property at a gain can also absorb a capital loss (subject to the 5-year lookback for prior §1231 losses) |

> **Example:** Bear Co. has a \$150,000 capital loss from 2022 that can be carried forward through 2027. In 2026 it holds stock with \$200,000 of unrealized gain. If it sells enough stock in 2026 or 2027 to recognize \$150,000 of gain, the carryforward offsets the whole gain and saves **\$31,500** (21% × \$150,000). If it waits until 2028, the carryforward expires unused.

```drawing
id: FIG-TCP-00107
# The 2022 loss has to meet a gain by 2027
text: Bear Co.'s $150,000 capital loss from 2022 on a line from 2019 to 2028. The loss goes back 3 years first, to 2019 through 2021, and then forward 5 years, to 2023 through 2027. A gain of $150,000 in 2026 or 2027 saves $31,500 of tax. In 2028, whatever is left has expired.
timeline 2019..2029 pad=0
- span gray 2019..2022 Back 3 years
- span green 2023..2028 Forward 5 years
- 2022.5 w=300 2022 ;; $150,000 loss
- 2026.5 w=420 2026 or 2027 ;; A gain saves $31,500
- 2028.5 w=250 2028 ;; Expired
[phone]
timeline 2018.5..2028.5
- span gray 2019..2021 Back 3 years
- 2022 2022 ;; $150,000 capital loss
- span green 2023..2027 Forward 5 years
- 2026.5 2026 or 2027 ;; A gain saves $31,500 of tax
- 2028 2028 ;; Expired
```

> **Example:** In 2026, Koala Inc. sells land it uses in its business at a \$50,000 gain. It has a capital loss carryforward of \$120,000 that expires at the end of the year, and in the last 5 years it deducted \$10,000 of net §1231 losses. The first \$10,000 of the gain is ordinary income, which the carryforward cannot touch. The other \$40,000 is long-term capital gain, so the carryforward offsets it and saves 21% × \$40,000 = **\$8,400**. Ordinary profit from Koala's customers would not use any of the loss.

:::tip[Exam Tip]

Check the expiration year of every capital loss carryforward (5 years after the loss year) and remember that it is used as a short-term capital loss, whatever its original character.

:::

<MultipleChoice id="MCQ-TCP-00538">

Bear Co., a calendar-year C corporation, has a \$60,000 net capital loss for 2026. Its net capital gains in earlier years were \$30,000 in 2022, \$20,000 in 2023, \$10,000 in 2024, and \$15,000 in 2025. Bear had ample ordinary taxable income in every year and has no other capital loss carryovers. What amount of capital loss carryforward does Bear have to 2027?

- [o] \$15,000
  > The loss is carried back to 2023, 2024, and 2025 and absorbs \$45,000 of capital gain there; the other \$15,000 carries forward.
- \$35,000
  > This carries the loss back only 2 years (2024 and 2025), the carryback period for NOLs under the old law. A corporation's capital loss goes back 3 years.
- \$57,000
  > This applies the individual rules: no carryback and a \$3,000 deduction against ordinary income. A corporation carries a capital loss back 3 years and cannot deduct any of it against ordinary income.
- \$60,000
  > This carries the whole loss forward, as for an NOL that arose after 2017. A corporate capital loss is carried back 3 years first.

A corporation's net capital loss is carried back to the third preceding year first, then forward year by year, and offsets only capital gains. The 2026 loss goes to 2023 (\$20,000), 2024 (\$10,000), and 2025 (\$15,000), producing a refund of 21% × \$45,000 = \$9,450. The 2022 gain is outside the 3-year window. The remaining \$15,000 carries forward as a short-term capital loss through 2031, so Bear should plan to realize capital or §1231 gains before then.

```drawing
id: FIG-TCP-00784
# The loss goes back 3 years before it goes forward
text: A timeline. A period: Back 3 years: $45,000. 2022: $30,000 gain, too early. 2023: $20,000 gain. 2024: $10,000 gain. 2025: $15,000 gain. 2026: $60,000 loss. 2027: $15,000 left.
timeline 2022..2027
- span green 2023..2025 Back 3 years: $45,000
- 2022 w=260 2022 ;; $30,000 gain, too early
- 2023 w=260 2023 ;; $20,000 gain
- 2024 w=260 2024 ;; $10,000 gain
- 2025 w=260 2025 ;; $15,000 gain
- 2026 w=260 2026 ;; $60,000 loss
- 2027 w=260 2027 ;; __$15,000__ left
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00539">

Panda Industries, a C corporation with ample ordinary income, has a \$100,000 capital loss carryforward from 2021 that it can use through 2026. Its only 2026 property transaction is the sale of land used in its business for 10 years, at a \$60,000 gain. Its only Section 1231 loss in the last 5 years (2021 through 2025) is a \$25,000 net loss in 2023, deducted against ordinary income. What amount of the carryforward can Panda use in 2026?

- \$25,000
  > This reverses the lookback. The first \$25,000 of the net §1231 gain is recaptured as ordinary income, so it is the other \$35,000 that is capital gain.
- [o] \$35,000
  > The 5-year lookback recaptures \$25,000 of the \$60,000 net §1231 gain as ordinary income, and the remaining \$35,000 is long-term capital gain that the carryforward can offset.
- \$60,000
  > This treats the whole net §1231 gain as long-term capital gain, ignoring the 5-year lookback for the 2023 net §1231 loss.
- \$100,000
  > This lets the carryforward offset ordinary income. A corporation's capital losses offset only capital gains, however much ordinary income it has.

The \$60,000 gain on the land is Panda's net §1231 gain for 2026. It is recaptured as ordinary income to the extent of the \$25,000 of net §1231 losses deducted in the previous 5 years, so \$25,000 is ordinary income and \$35,000 is long-term capital gain. The carryforward offsets the \$35,000, saving 21% × \$35,000 = \$7,350. The other \$65,000 of the carryforward expires unused after 2026, unless Panda also sells appreciated capital assets before the year ends.

```drawing
id: FIG-TCP-00785
# An earlier loss takes part of the capital gain
text: Bars to compare. The land's $60,000 gain: $25,000 (ordinary, because of 2023) and $35,000 (capital gain). The $100,000 carryforward, in its last year: $35,000 (used) and $65,000 (expires).
stack max=100000 The land's $60,000 gain
- gray 25000 $25,000 ;; Ordinary, // because of 2023
- green 35000 $35,000 ;; Capital gain
stack max=100000 The $100,000 carryforward, in its last year
- green 35000 $35,000 ;; Used
- (hatch) 65000 $65,000 ;; Expires
```

</MultipleChoice>

#### Harvesting Gains Without Giving Up the Investment {/* #harvesting-gains-without-giving-up-the-investment */}

<Picture name="sell-and-buy-back-gain" />

A corporation with an expiring capital loss carryforward often holds appreciated stock it does not want to part with. It can use the carryforward anyway: sell the stock, recognize the gain, and buy the same stock back right away. The wash sale rule (§1091) disallows only losses, so nothing defers the gain, and the repurchased shares take a cost basis equal to the price paid. The carryforward absorbs gain that would otherwise be taxed on a later sale, and the higher basis means less gain when that sale comes.

The rule runs the other way for losses. If a corporation sells stock or securities at a loss and acquires substantially identical stock or securities within 30 days before or after the sale, the loss is disallowed. It is added to the basis of the new shares, so it is deferred rather than lost, but it cannot offset this year's gains. To harvest a loss and stay invested, the corporation must wait more than 30 days to buy the stock back or buy something that is not substantially identical.

> **Example:** The last \$80,000 of Bear Co.'s capital loss carryforward expires at the end of 2026. Bear owns Polar Inc. stock with a basis of \$50,000 and an FMV of \$130,000. On December 1, 2026, it sells the stock and buys it back the next day for \$130,000. The \$80,000 gain is fully offset by the carryforward, and Bear's basis in the Polar stock is now \$130,000, so a later sale at that price produces no gain. Had Bear simply held the stock, a later sale at \$130,000 would have cost 21% × \$80,000 = **\$16,800** of tax, and the carryforward would have expired unused.

<MultipleChoice id="MCQ-TCP-00540">

Grizzly Inc., a C corporation, has \$2,000,000 of ordinary taxable income for 2026 and a \$90,000 capital loss carryforward from 2021 that it can use through 2026. On December 15, 2026, it sells 1,000 shares of Kodiak Corp. stock (basis \$40,000) for \$100,000, and on December 17 it buys 1,000 Kodiak shares for \$100,000. It has no other capital gains or losses in 2026. How much of the carryforward expires unused?

- \$0
  > This lets the \$30,000 left after the gain offset ordinary income. A corporation's capital losses offset only capital gains, so whatever is left of the carryforward in its last year expires.
- \$27,000
  > This deducts \$3,000 of the remainder against ordinary income, as an individual could. A corporation cannot deduct any capital loss against ordinary income.
- [o] \$30,000
  > The sale produces a \$60,000 capital gain that the carryforward absorbs, and the other \$30,000 of the carryforward expires after 2026.
- \$90,000
  > This applies the wash sale rule to the gain, as if buying the shares back deferred it. The wash sale rule disallows only losses, so the \$60,000 gain is recognized and uses part of the carryforward.

Grizzly's sale produces a \$60,000 capital gain (\$100,000 - \$40,000). The wash sale rule does not apply to gains, so the repurchase two days later does not defer it, and the 2021 carryforward, in its last year, offsets all of it. The remaining \$30,000 cannot offset Grizzly's ordinary income and expires. Grizzly still owns 1,000 Kodiak shares, now with a basis of \$100,000, so a later sale will not tax the \$60,000 of appreciation that the expiring carryforward sheltered.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00541">

In 2026, Panda Industries, a C corporation, has a \$50,000 long-term capital gain on investment land. On November 20, it sells 2,000 shares of Polar Inc. stock (basis \$120,000) for \$75,000, and on December 10 it buys 2,000 Polar shares for \$78,000. It has no other capital gains or losses and no carryovers. What are Panda's 2026 net capital gain and its basis in the shares bought on December 10, respectively?

- \$5,000; \$78,000
  > This deducts the \$45,000 loss on the Polar shares. Panda bought identical shares 20 days after the sale, so the wash sale rule disallows the loss.
- \$50,000; \$78,000
  > This disallows the loss but leaves the new shares at their cost. A loss disallowed by the wash sale rule is added to the basis of the replacement shares, so it is deferred, not lost.
- \$50,000; \$120,000
  > This carries the old shares' \$120,000 basis over to the new ones. The new shares' basis is their \$78,000 cost plus the \$45,000 disallowed loss.
- [o] \$50,000; \$123,000
  > The \$45,000 loss is disallowed because Panda bought identical shares within 30 days, so the land gain stands alone, and the disallowed loss is added to the \$78,000 cost of the new shares.

Panda's loss on the Polar shares is \$120,000 - \$75,000 = \$45,000, but it bought substantially identical shares within 30 days after the sale, so §1091 disallows the loss. Its net capital gain is the \$50,000 land gain alone, taxed at 21%. The disallowed loss is added to the basis of the replacement shares, \$78,000 + \$45,000 = \$123,000, so Panda will recover it when it sells them. To use the loss against the land gain in 2026, Panda needed to wait more than 30 days after the sale to buy Polar stock again.

```drawing
id: FIG-TCP-00786
# The loss leaves 2026 and goes into the new shares
text: Bars to compare. 2026 net capital gain: $50,000 (the land alone). Basis of the December 10 shares: $123,000: $78,000 (price) and $45,000 (the loss, disallowed for now).
stack max=123000 2026 net capital gain
- gray 50000 $50,000 ;; The land alone
stack max=123000 Basis of the December 10 shares: $123,000
- gray 78000 $78,000 ;; Price
- green 45000 $45,000 ;; The loss, disallowed for now
```

</MultipleChoice>

---

## State and Local Tax Planning {/* #state-and-local-tax-planning */}

### Apportionment {/* #apportionment */}

<Picture name="statehouse" />

A corporation that does business in several states divides its income among them by an **apportionment formula**. The traditional formula weights sales, payroll, and property equally. Most states now use a **single sales factor**, which apportions income only by where customers are. REG covers nexus and the apportionment computation in [State and Local Taxation](../../reg/taxation-of-entities/state-and-local-taxation.md); this section is about using those rules in planning.

| Factor | Traditional weight | Common today |
|---|---|---|
| **Sales** | 1/3 | 100% (single sales factor) |
| **Payroll** | 1/3 | Often 0% |
| **Property** | 1/3 | Often 0% |

| Strategy | Description |
|---|---|
| **Locate people and property with the formula in mind** | Under a single sales factor, moving payroll or property out of a state does not lower that state's share; under a three-factor formula, it does |
| **Manage nexus** | Avoid creating physical or economic nexus in a high-tax state unless the business needs it |
| **Watch throwback and throwout rules** | Some states treat sales shipped into a state that cannot tax the seller as sales in the state of origin ("throwback") or drop them from the formula ("throwout") |
| **Price intercompany transactions at arm's length** | Transfer prices between affiliates shift income among states, but combined-reporting states and auditors look closely |

> **Example:** Cub Entertainment does business in State A (10% income tax) and State B (no income tax) and has \$2,000,000 of apportionable business income. State A has 30% of Cub's sales, 60% of its property, and \$600,000 of its \$1,000,000 payroll. Cub is considering moving \$300,000 of that payroll to State B.
>
> | State A's formula | State A share before the move | State A share after the move | State A tax saved |
> |---|---|---|---|
> | Single sales factor | 30% | 30% | None |
> | Equally weighted three factors | (30% + 60% + 60%) ÷ 3 = 50% | (30% + 30% + 60%) ÷ 3 = 40% | 10% × \$2,000,000 × 10% = **\$20,000** |
>
> Under a single sales factor, where Cub's employees work does not matter, only where its customers are. Under a three-factor formula, moving payroll or property out of State A lowers its share.

```drawing
id: FIG-TCP-00108
# Moving the payroll helps only if the formula counts it
text: Cub Entertainment's State A tax before and after it moves $300,000 of payroll to State B. When State A looks at sales alone, the tax is $60,000 both times. When State A weighs sales, payroll, and property equally, the tax falls from $100,000 to $80,000.
columns h=380 $
- (legend) gray Before the move
- (legend) green After the move
- Sales alone | 60000 | 60000
- Sales, payroll, // and property | 100000 | 80000
[phone]
columns h=380 $
- (legend) gray Before the move
- (legend) green After the move
- Sales alone | 60 | 60
- All three factors | 100 | 80
small State A's tax, in thousands
```

<MultipleChoice id="MCQ-TCP-00542">

Bear Co. has \$3,000,000 of apportionable business income. State X taxes corporate income at 8% and uses an equally weighted three-factor formula, and State Y has no corporate income tax. State X has 40% of Bear's sales, 70% of its property, and 50% of its payroll. Moving a warehouse to State Y would reduce State X's property factor to 40% without changing the other factors. How much State X income tax would the move save each year?

- \$0
  > This applies a single sales factor, under which moving property does not change State X's share. State X uses three equally weighted factors, so property counts for one-third of the formula.
- [o] \$24,000
  > State X's share falls from 53.33% to 43.33%, so \$300,000 less income is taxed there, which saves 8% × \$300,000.
- \$72,000
  > This uses the full 30-point drop in the property factor. Property is one of three equally weighted factors, so State X's share falls by only 10 points.
- \$300,000
  > This is the income that moves out of State X's tax base, not the tax on it. The saving is State X's 8% rate times that income.

Under the three-factor formula, State X's share is (40% + 70% + 50%) ÷ 3 = 53.33% before the move and (40% + 40% + 50%) ÷ 3 = 43.33% after it. The 10-point drop moves 10% × \$3,000,000 = \$300,000 of income out of State X, and State Y does not tax it, so Bear saves 8% × \$300,000 = \$24,000 of State X tax a year. In a single sales factor state, the same move would save nothing.

```drawing
id: FIG-TCP-00787
# One factor falls 30 points, and the average falls 10
text: A table. Sales, Before: 40%; After: 40%. Property, Before: 70%; After: 40%. Payroll, Before: 50%; After: 50%. Average, Before: 53.33%; After: 43.33%. That moves $300,000 of income away from an 8% tax.
table State X's share of | Before | After
- Sales | 40% | 40%
- Property | 70% | __40%__
- Payroll | 50% | 50%
- (total) Average | 53.33% | 43.33%
small That moves $300,000 of income away from an 8% tax.
```

</MultipleChoice>

#### Sourcing Sales for the Sales Factor {/* #sourcing-sales-for-the-sales-factor */}

<Picture name="delivery-truck" />

With most states relying on the sales factor alone, the rules that decide which state a sale belongs to matter as much as the formula itself. Sales of goods are sourced to the destination state, where the goods are delivered to the customer. When the seller is not taxable in the destination state, because it lacks nexus there or P.L. 86-272 protects it, the sale would otherwise be taxed nowhere. A **throwback** state adds such sales to its own numerator when the goods ship from that state. A **throwout** state removes them from the denominator, which raises its share less. A corporation can avoid both by becoming taxable in the destination states or by shipping from a state that has neither rule.

Sales of services are sourced one of two ways. The older **cost-of-performance** rule assigns all the receipts from a service to the state where the greater part of the costs of performing it is incurred. Most states now use **market-based sourcing**, which assigns receipts to the state where the customer receives the benefit. A service business with its staff in one state and customers everywhere has a large share in its home state under the first rule and a small share under the second.

> **Example:** Bear Co. ships all its goods from State A, which uses a single sales factor. Of its \$10,000,000 of sales, \$3,000,000 go to customers in State A, \$5,000,000 to states where Bear files returns, and \$2,000,000 to State C, which cannot tax Bear. State A's sales factor depends on its rule:
>
> - **Neither rule:** \$3,000,000 ÷ \$10,000,000 = **30%**
> - **Throwback:** (\$3,000,000 + \$2,000,000) ÷ \$10,000,000 = **50%**
> - **Throwout:** \$3,000,000 ÷ (\$10,000,000 - \$2,000,000) = **37.5%**

<MultipleChoice id="MCQ-TCP-00543">

Panda Industries ships all its products from State X, which taxes corporate income at 9% and has a single sales factor and a throwback rule. Its 2026 sales are \$12,000,000: \$3,000,000 to customers in State X, \$6,000,000 in states where it is taxable, and \$3,000,000 in State Z, where it is not taxable. Its apportionable business income is \$4,000,000, and 40% of its payroll is in State X. What is Panda's 2026 State X income tax?

- \$90,000
  > This sources the State Z sales to State Z and stops there. State X's throwback rule adds sales shipped from State X into a state that cannot tax Panda to State X's numerator.
- \$120,000
  > This drops the State Z sales from the denominator, which is the throwout rule. State X has a throwback rule, which adds them to its numerator instead.
- \$144,000
  > This apportions income by the 40% payroll factor. State X uses a single sales factor, so payroll does not affect its share.
- [o] \$180,000
  > Throwback adds the \$3,000,000 of State Z sales to State X's numerator, so State X's share is \$6,000,000 ÷ \$12,000,000 = 50%, and 50% × \$4,000,000 × 9% = \$180,000.

Sales of goods are sourced to the destination state, so State X's own customers account for \$3,000,000 of sales. Panda ships from State X into State Z, which cannot tax it, so State X's throwback rule adds those \$3,000,000 to State X's numerator. The sales factor is (\$3,000,000 + \$3,000,000) ÷ \$12,000,000 = 50%, State X's share of income is 50% × \$4,000,000 = \$2,000,000, and the tax is 9% × \$2,000,000 = \$180,000. Becoming taxable in State Z, or shipping from a state without a throwback rule, would cut the State X tax to \$90,000.

```drawing
id: FIG-TCP-00788
# State X claims the sales that State Z cannot tax
text: A bar. Panda's sales: $12,000,000: $3,000,000 (state X), $3,000,000 (state Z, thrown back to State X) and $6,000,000 (other states that tax Panda). State X taxes half of the $4,000,000 of income, at 9%.
stack max=12000000 Panda's sales: $12,000,000
- gray 3000000 $3,000,000 ;; State X
- green 3000000 $3,000,000 ;; State Z, thrown // back to State X
- (hatch) 6000000 $6,000,000 ;; Other states that tax Panda
small State X taxes half of the $4,000,000 of income, at 9%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00544">

Kodiak Corp. incurs all of its costs of performing consulting services in State M. Its 2026 receipts are \$5,000,000: \$1,000,000 from customers in State M and \$4,000,000 from customers in State N, where it is also taxable. Its apportionable business income is \$2,000,000. State M taxes corporate income at 8% and uses a single sales factor. What would Kodiak's 2026 State M income tax be under cost-of-performance sourcing and under market-based sourcing of service receipts, respectively?

- \$32,000; \$32,000
  > This sources the receipts to where the customers are under both rules. Cost of performance assigns all the receipts from a service to the state where most of the costs of performing it are incurred, which is State M.
- \$32,000; \$160,000
  > This reverses the two rules. Cost of performance follows where Kodiak does the work; market-based sourcing follows where its customers receive the benefit.
- [o] \$160,000; \$32,000
  > Under cost of performance all \$5,000,000 of receipts belong to State M, where all the costs are incurred, and under market-based sourcing only the \$1,000,000 from State M customers do.
- \$160,000; \$160,000
  > This assigns all the receipts to State M under both rules. Market-based sourcing assigns receipts to the state where the customer receives the benefit, so the \$4,000,000 from State N customers belong to State N.

Under cost of performance, every service receipt is assigned to State M, where Kodiak incurs all its costs, so the sales factor is 100% and the tax is 8% × \$2,000,000 = \$160,000. Under market-based sourcing, only the \$1,000,000 from State M customers is in the numerator, so the factor is \$1,000,000 ÷ \$5,000,000 = 20%, and the tax is 8% × 20% × \$2,000,000 = \$32,000. For a service business whose people are in one state and whose customers are elsewhere, the move to market-based sourcing shifts income toward the customers' states.

```drawing
id: FIG-TCP-00789
# Where the work is done, or where the customers are
text: Bars to compare. Cost of performance: the whole $5,000,000 is State M's: $5,000,000 (a tax of $160,000). Market-based: only State M's own customers count: $1,000,000 (a tax of $32,000) and $4,000,000 (state N).
stack max=5000000 Cost of performance: the whole $5,000,000 is State M's
- green 5000000 $5,000,000 ;; A tax of $160,000
stack max=5000000 Market-based: only State M's own customers count
- green 1000000 $1,000,000 ;; A tax of $32,000
- gray 4000000 $4,000,000 ;; State N
```

</MultipleChoice>

#### Moving Work Into a New State {/* #moving-work-into-a-new-state */}

Sending people to work in another state can create nexus there, and the change reaches the other states too. P.L. 86-272 protects a seller of goods only while asking for orders is all it does in the state. Repairing, installing, or training goes further, whether the people live in the state or only fly in, so the state can then tax the seller's income. Once it can, a throwback state stops counting the sales made there. To weigh a plan like this, compute every state's tax before and after the move, then set the difference against what the move saves.

> **Example:** Bruin Washers Inc. sells washing machines to hotels and ships them all from State A, where it has its factory and head office. It has \$4,000,000 of business income and \$100,000 of interest on bonds it holds as an investment. Broken machines from State C are shipped back to State A for free repairs, which costs \$60,000 a year in freight. Bruin is thinking of moving its repair team to State C, where a visiting salesperson now only asks for orders.
>
> | | State A | State B | State C |
> |---|---|---|---|
> | Sales delivered there (total \$10,000,000) | \$2,000,000 | \$5,000,000 | \$3,000,000 |
> | Formula | Sales only, with throwback | Sales, payroll, and property, equally weighted | Sales only |
> | Tax rate | 5% | 6% | 8% |
>
> State B has \$400,000 of Bruin's \$2,000,000 payroll and a rented warehouse at \$50,000 a year, which counts as 8 × \$50,000 = \$400,000 of its \$8,000,000 property. State B's share is (50% + 20% + 5%) ÷ 3 = 25%, before and after the move. The interest is nonbusiness income, so all of it goes to State A, Bruin's commercial domicile.
>
> | | Today | After the move |
> |---|---:|---:|
> | State A's share of the business income | 50%, or \$2,000,000 | 20%, or \$800,000 |
> | State A tax, with the interest | 5% × \$2,100,000 = \$105,000 | 5% × \$900,000 = \$45,000 |
> | State B tax | 6% × \$1,000,000 = \$60,000 | \$60,000 |
> | State C tax | \$0 | 8% × 30% × \$4,000,000 = \$96,000 |
> | **Total state income tax** | **\$165,000** | **\$201,000** |
>
> The move costs \$36,000 a year in tax. As a check, only the \$1,200,000 of income from State C's sales moved, from a 5% state to an 8% state: \$1,200,000 × 3% = \$36,000. It saves \$60,000 of freight, so Bruin is **\$24,000** a year better off. The team's own payroll does not matter: States A and C count only sales, and State B's payroll stays the same.
>
> If State A had no throwback rule, no state would tax that \$1,200,000 today. The move would then cost the whole \$96,000, and Bruin would end up **\$36,000** worse off.

```drawing
id: FIG-TCP-01181
# State C's gain is more than State A's loss
text: Two bars on one scale, for Bruin Washers Inc.'s state income tax. Today, it is $165,000: $105,000 in State A and $60,000 in State B. After the move, it is $201,000: $45,000 in State A, $96,000 in State C, and $60,000 in State B.
slide: tcp/10.2/after/4
stack max=201 Today: $165,000
- gray 105 $105,000 ;; State A
- gray 60 $60,000 ;; State B
stack max=201 After the move: $201,000
- gray 45 $45,000 ;; State A
- green 96 $96,000 ;; State C
- gray 60 $60,000 ;; State B
```

### Pass-Through Entity Taxes {/* #pass-through-entity-taxes */}

<Picture name="entity-pays-state-tax" />

A C corporation deducts its state income taxes in full. Individual owners of pass-through entities are limited by the **SALT cap** on itemized deductions for state and local taxes. Under OBBBA, the cap is \$40,400 for 2026 and rises 1% a year through 2029, but it is reduced by 30% of modified AGI above \$505,000 for 2026 (a threshold that also rises 1% a year), to no less than \$10,000, and it returns to \$10,000 in 2030. Many states let partnerships and S corporations elect a **pass-through entity tax (PTET)**: the entity pays the state tax and deducts it federally, so the owners' share of the tax never runs into the cap. OBBBA did not restrict these elections, so they remain valuable, especially for owners whose income phases them down to the \$10,000 floor.

<MultipleChoice id="MCQ-TCP-00545">

Kim, who files as single, owns all of the stock of Polar Inc., an S corporation. Polar's state allows a PTET election, but Polar has not made one. Kim's 2026 modified AGI is \$605,000. During 2026 she paid \$45,000 of state income tax, all of it on her share of Polar's income, and \$5,000 of real property tax on her home, and she itemizes her deductions. What amount of state and local taxes can Kim deduct for 2026?

- [o] \$10,400
  > Kim's modified AGI is \$100,000 over the \$505,000 threshold, so the \$40,400 cap falls by \$30,000, to \$10,400, which is above the \$10,000 floor.
- \$20,000
  > This subtracts the \$30,000 reduction from the \$50,000 of taxes Kim paid. The phase-down reduces the cap, not the taxes paid.
- \$40,400
  > This applies the full 2026 cap and ignores the phase-down, which reduces the cap by 30% of modified AGI above \$505,000.
- \$50,000
  > This deducts every dollar, as a C corporation could. Without a PTET election, the state tax on Kim's share of S corporation income is her own itemized deduction, subject to the SALT cap.

Kim's state income tax on her pass-through income and her property tax are both itemized deductions under the SALT cap. For 2026 the cap is \$40,400, reduced by 30% × (\$605,000 - \$505,000) = \$30,000, to \$10,400, which is not below the \$10,000 floor. Kim paid \$50,000, so she deducts \$10,400. Had Polar made a PTET election, it would have paid the state tax on its income and deducted it in full, outside the cap.

```drawing
id: FIG-TCP-00790
# At Kim's income, most of the cap is gone
text: Bars to compare. State and local taxes paid: $45,000 (income tax) and $5,000 (home). The 2026 cap: $40,400: $10,400 (deductible) and $30,000 (lost to Kim's high income).
stack max=50000 State and local taxes paid
- gray 45000 $45,000 ;; Income tax
- dark 5000 $5,000 ;; Home
stack max=50000 The 2026 cap: $40,400
- green 10400 $10,400 ;; Deductible
- (hatch) 30000 $30,000 ;; Lost to Kim's high income
```

</MultipleChoice>

---

## Timing Income and Deductions Around Rate and Law Changes {/* #timing-income-and-deductions-around-rate-and-law-changes */}

### The Basic Rule {/* #the-basic-rule */}

When rates are expected to change, shift income into the lower-rate year and deductions into the higher-rate year.

| Expected change | Income | Deductions |
|---|---|---|
| **Rates going up** | Accelerate into the current year | Defer to the later year |
| **Rates going down** | Defer to the later year | Accelerate into the current year |

> **Example:** Suppose Congress enacts an increase in the corporate rate from 21% to 28%, effective next year. Bear Co. has \$400,000 of discretionary expenses it can pay this year or next. Deferring them to next year makes them worth 7 points more, saving \$400,000 × 7% = **\$28,000**. Accelerating \$500,000 of income into this year saves \$500,000 × 7% = **\$35,000**.

<Picture name="order-before-year-end" />

Timing must stay within the corporation's accounting method. An accrual-method corporation includes income when all events have occurred that fix the right to it and the amount can be determined with reasonable accuracy, whether or not it has been collected.

<MultipleChoice id="MCQ-TCP-00546">

Assume that the corporate income tax rate will rise from 21% to 28% on January 1, 2027. Bear Co., a calendar-year, accrual-method corporation that recognizes revenue when it ships, plans \$200,000 of repairs in December 2026 and a \$150,000 shipment in January 2027. It could instead do the repairs in January and ship in December. It also accrues \$100,000 of interest income on a note each year. How much federal income tax can Bear save over 2026 and 2027 by changing its plan?

- \$0
  > The current plan defers income and accelerates deductions, which is right when rates are falling. With rates rising, Bear should do the opposite.
- \$10,500
  > This moves only the shipment. Doing the repairs in January also saves tax, because the deduction is then worth 28% instead of 21%.
- \$14,000
  > This moves only the repairs. Shipping in December also saves tax, because the \$150,000 of revenue is then taxed at 21% instead of 28%.
- [o] \$24,500
  > Shipping in December saves 7% × \$150,000 = \$10,500, and doing the repairs in January saves 7% × \$200,000 = \$14,000.

When rates are rising, income belongs in the low-rate year and deductions in the high-rate year. Bear should ship the order in December, so its revenue is taxed at 21%, and do the repairs in January, so they are deducted at 28%. Each move is worth the 7-point rate difference: \$10,500 + \$14,000 = \$24,500. The interest on the note does not change the answer: an accrual-method corporation accrues it as it is earned, so Bear cannot move it between years.

</MultipleChoice>

### Timing Tools {/* #timing-tools */}

| Tool | How it shifts income or deductions |
|---|---|
| **Bonus depreciation** | OBBBA made 100% bonus depreciation permanent for property acquired after January 19, 2025. A corporation can elect out, class by class, to spread the deductions over later years |
| **§179 expensing** | Expenses qualifying property up to an annual limit (\$2,560,000 for 2026; \$2,640,000 for 2027), reduced once purchases exceed a threshold, and limited to business taxable income |
| **Domestic research costs (§174A)** | Domestic research and experimental costs paid in tax years beginning after 2024 are deductible right away, or the corporation can elect to capitalize them and amortize them over at least 60 months; foreign research is still amortized over 15 years |
| **Business interest (§163(j))** | For tax years beginning after 2024, adjusted taxable income is again computed before depreciation and amortization, so accelerating depreciation no longer shrinks the 30% interest limit; disallowed interest carries forward indefinitely |
| **Year-end bonuses** | An accrual-method corporation can deduct bonuses to unrelated employees in the year accrued if they are paid within two and a half months after year-end; a bonus owed to a more-than-50% shareholder-employee is deductible only when paid (§267) |
| **Charitable contributions** | Deductible only above a 1% floor and up to a 10% cap of taxable income (below), so bunching gifts into one year can increase the total deduction |

<MultipleChoice id="MCQ-TCP-00547">

Bear Co., a calendar-year, accrual-method corporation, accrues the following year-end bonuses on December 31, 2026. Each is fixed in amount by that date, and each employee uses the cash method.

| Bonus | Amount | Paid |
|---|---:|---|
| Unrelated employees | \$80,000 | March 10, 2027 |
| Sales manager who owns 30% of Bear's stock | 50,000 | March 1, 2027 |
| President who owns 60% of Bear's stock | 40,000 | February 1, 2027 |
| Unrelated employees | 30,000 | April 1, 2027 |

The two shareholders are not related to each other. What amount of these bonuses must Bear wait to deduct until 2027?

- \$0
  > This deducts every accrued bonus in 2026. A bonus is deductible in the year accrued only if it is paid within two and a half months after year-end and the employee is not a related person.
- \$30,000
  > This catches the bonus paid April 1 but deducts the president's bonus in 2026. Because she owns more than 50% of the stock, §267 defers Bear's deduction until she includes the bonus in income, in 2027.
- \$40,000
  > This defers the president's bonus but misses that the \$30,000 paid April 1 is paid more than two and a half months after year-end, which falls on March 15, 2027.
- [o] \$70,000
  > The president's \$40,000 waits because she owns more than 50% of Bear, and the \$30,000 waits because it is paid after March 15, 2027.

Bear deducts \$130,000 for 2026: the \$80,000 to unrelated employees and the sales manager's \$50,000, both paid by March 15, 2027. A 30% owner is not a related person under §267, which requires more than 50% ownership, so her bonus follows the two-and-a-half-month rule like anyone else's. The president's \$40,000 is deductible only when she includes it in income, and the \$30,000 paid April 1 is deferred compensation deductible when paid. Both are deducted in 2027, for a total of \$70,000.

```drawing
id: FIG-TCP-00791
# Two bonuses fail a test, and both wait until 2027
text: Questions in order. Does the employee own over 50% of Bear? (Only the president does). If yes: $40,000 waits. Is it paid by March 15, 2027? (One bonus is paid on April 1). If no: $30,000 waits. At the end: $130,000 is deducted in 2026.
fork
- Does the employee own over 50% of Bear? ;; Only the president does | Yes > $40,000 waits
- Is it paid by March 15, 2027? ;; One bonus is paid on April 1 | No > $30,000 waits
- (end) $130,000 is deducted in 2026
```

</MultipleChoice>

#### Installment Sales {/* #installment-sales */}

<Picture name="seller-note" />

A sale of property with at least one payment due after the year of sale is reported on the **installment method** (§453) unless the seller elects out. Each year the seller recognizes the payments received times the **gross profit percentage** (gross profit divided by the contract price), so the gain follows the cash. The method does not apply to inventory or to publicly traded stock and securities, and depreciation recapture is taxed in full in the year of sale, whatever the payments. The election out is made by reporting the whole gain on a timely filed return, including extensions, for the year of sale.

Deferral is usually worth keeping, but not always. A corporation should elect out and recognize the whole gain now when rates are about to rise, or when it has a carryforward about to expire that the gain could absorb. When rates are about to fall, the installment method pushes gain into the lower-rate years.

> **Example:** In 2026, Bear Co. sells land it held as an investment, with a basis of \$300,000, for \$1,000,000. It receives \$200,000 at closing and \$200,000 in each of 2027 through 2030, with adequate interest. Suppose the corporate rate rises from 21% to 28% in 2027.
>
> 1. **Gross profit percentage:** \$700,000 ÷ \$1,000,000 = 70%
> 2. **Installment method:** 70% × \$200,000 = \$140,000 of gain in 2026 and in each later year
> 3. **Electing out:** all \$700,000 of gain is taxed in 2026 at 21%
> 4. **Tax saved by electing out:** 7% × \$560,000 = **\$39,200**, on the gain that would have been taxed after 2026
>
> The cost is paying that tax years earlier.

<MultipleChoice id="MCQ-TCP-00548">

In 2026, Kodiak Corp., a C corporation, sells investment land with a basis of \$200,000 for \$800,000: \$160,000 at closing and \$160,000 in each of the next four years, beginning in 2027, with adequate stated interest. It has a \$450,000 capital loss carryforward that expires after 2026 and no other capital gains or losses. Assume a 21% rate in every year, and ignore the time value of money. How much federal income tax does Kodiak save by electing out of the installment method?

- \$0
  > This assumes the total gain, and so the total tax, is the same either way. The installment method leaves most of the gain for years after the carryforward expires, when nothing offsets it.
- [o] \$69,300
  > Electing out puts the whole \$600,000 gain in 2026, so all \$450,000 of the carryforward is used instead of only \$120,000, and 21% × \$330,000 more of the gain is sheltered.
- \$94,500
  > This values the whole \$450,000 carryforward. Under the installment method Kodiak still uses \$120,000 of it in 2026, so electing out saves only the \$330,000 that would otherwise expire.
- \$100,800
  > This is the tax on the \$480,000 of gain the installment method defers past 2026. Electing out shelters only \$330,000 of it; the other \$150,000 is taxed in 2026.

The gross profit is \$800,000 - \$200,000 = \$600,000, and the gross profit percentage is \$600,000 ÷ \$800,000 = 75%. On the installment method, Kodiak recognizes 75% × \$160,000 = \$120,000 in 2026, which the carryforward offsets, and the other \$330,000 of the carryforward expires. The remaining \$480,000 of gain is taxed later, for 21% × \$480,000 = \$100,800. Electing out puts the whole \$600,000 in 2026; the carryforward offsets \$450,000, and the tax is 21% × \$150,000 = \$31,500. The saving is \$100,800 - \$31,500 = \$69,300.

```drawing
id: FIG-TCP-00792
# Electing out uses the whole carryforward before it expires
text: Bars to compare. Installment method: only $120,000 of gain in 2026: $120,000 (sheltered) and $480,000 (taxed later). Electing out: all $600,000 in 2026: $450,000 (sheltered) and $150,000 (taxed). At 21%, the tax is $100,800 or $31,500.
stack max=600000 Installment method: only $120,000 of gain in 2026
- green 120000 $120,000 ;; Sheltered
- gray 480000 $480,000 ;; Taxed later
stack max=600000 Electing out: all $600,000 in 2026
- green 450000 $450,000 ;; Sheltered
- gray 150000 $150,000 ;; Taxed
small At 21%, the tax is $100,800 or $31,500.
```

</MultipleChoice>

#### Prepaid Expenses and the 12-Month Rule {/* #prepaid-expenses-and-the-12-month-rule */}

<Picture name="insurance" />

Prepaying next year's expenses in December can move a deduction into the current year, within limits. Under the **12-month rule** (Reg. §1.263(a)-4(f)), a corporation does not have to capitalize a payment for a right or benefit that does not extend beyond the earlier of 12 months after the benefit begins or the end of the tax year after the year of payment. A payment that fails either limit is capitalized and deducted over the period it covers. For an accrual-method corporation, the payment must also meet the economic performance test, which insurance and service contracts meet when they are paid.

The planning follows the basic rule: when rates are about to fall, prepay qualifying expenses in December so they are deducted at the higher rate; when rates are about to rise, pay them in the new year.

> **Example:** On December 1, 2026, Bear Co. pays \$24,000 for a one-year insurance policy that begins that day. The benefit ends November 30, 2027, so Bear deducts all \$24,000 in 2026. If the policy began February 1, 2027, the benefit would run past the end of 2027, the year after payment, so Bear would capitalize the premium and deduct \$22,000 in 2027 and \$2,000 in 2028. A two-year policy beginning December 1, 2026, would also be capitalized, because it runs more than 12 months.

<MultipleChoice id="MCQ-TCP-00549">

Polar Inc., a calendar-year, accrual-method C corporation, makes the following payments on December 1, 2026:

| Payment | Amount | Coverage |
|---|---:|---|
| Property insurance | \$36,000 | December 1, 2026, through November 30, 2027 |
| Equipment service contract | 12,000 | January 1 through June 30, 2027 |
| Liability insurance | 18,000 | March 1, 2027, through February 29, 2028 |
| Cyber insurance | 48,000 | December 1, 2026, through November 30, 2028 |

What amount can Polar deduct for these payments in 2026?

- [o] \$50,000
  > The property insurance and the service contract qualify for the 12-month rule, and one month of the capitalized cyber policy, \$2,000, is deducted for December 2026.
- \$68,000
  > This also deducts the liability insurance. Its coverage runs into 2028, past the end of the tax year after the payment, so it must be capitalized.
- \$96,000
  > This deducts the cyber insurance in full. Its 24-month coverage runs more than 12 months, so it is capitalized and deducted over the coverage period.
- \$114,000
  > This deducts every payment in the year paid. Payments for benefits that run beyond the 12-month rule's limits must be capitalized.

Under the 12-month rule, a payment is deductible when made if its benefit ends by the earlier of 12 months after the benefit begins or the end of the tax year after the payment, here December 31, 2027. The property insurance (ending November 30, 2027) and the service contract (ending June 30, 2027) qualify, and as insurance and service contracts they meet economic performance when paid, so Polar deducts \$36,000 + \$12,000 = \$48,000. The liability insurance runs into 2028 and is capitalized, with nothing deducted in 2026. The cyber policy runs 24 months and is capitalized, so Polar deducts \$48,000 × 1/24 = \$2,000 for December 2026. The total is \$50,000.

```drawing
id: FIG-TCP-00793
# Coverage has to end by December 31, 2027
text: A table. Property insurance, Coverage ends: November 30, 2027; 2026 deduction: $36,000. Service contract, Coverage ends: June 30, 2027; 2026 deduction: 12,000. Liability insurance, Coverage ends: February 29, 2028; 2026 deduction: 0. Cyber insurance, Coverage ends: November 30, 2028; 2026 deduction: 1 month: 2,000. Total, 2026 deduction: $50,000.
table Payment | Coverage ends | 2026 deduction
- Property insurance | November 30, 2027 | $36,000
- Service contract | June 30, 2027 | 12,000
- Liability insurance | February 29, 2028 | 0
- Cyber insurance | November 30, 2028 | 1 month: 2,000
- (total) Total | | $50,000
[phone]
table Payment | Ends | Deduct
- Property | Nov. 2027 | $36,000
- Service | June 2027 | 12,000
- Liability | Feb. 2028 | 0
- Cyber: 1 month | Nov. 2028 | 2,000
- (total) In 2026 | | $50,000
```

</MultipleChoice>

### The Corporate Charitable Floor {/* #the-corporate-charitable-floor */}

For tax years beginning after December 31, 2025, OBBBA allows a corporation to deduct charitable contributions only to the extent they exceed **1%** of taxable income, and still not above **10%**. Contributions above the 10% cap carry forward 5 years. Contributions lost to the 1% floor carry forward only from a year in which the 10% cap was also exceeded; otherwise they are lost for good. The floor also creates a new book-tax difference.

> **Example:** Bear Co. has \$2,000,000 of taxable income (as computed for the charitable limit) every year, so its floor is \$20,000 and its cap is \$200,000. If it gives \$40,000 in each of two years, it deducts \$20,000 each year, a total of \$40,000, and the other \$40,000 is lost because the cap was never exceeded. If it gives the full \$80,000 in one year, it deducts \$60,000. Bunching adds \$20,000 of deductions and saves **\$4,200** (21% × \$20,000).

The year of a gift can be chosen after the year has ended. An accrual-method corporation may deduct a gift in the year its board authorized it, even if the money goes out later, as long as it pays by the 15th day of the 4th month after year-end (April 15 for a calendar year). Without that election, the gift counts in the year it is paid. Do not mix this up with the date for year-end bonuses, which is a month earlier, March 15.

> **Example:** On December 10, 2026, Bear Co.'s board authorizes a \$40,000 gift, which Bear pays on April 1, 2027. It plans another \$40,000 gift in December 2027. Bear can elect to deduct the first gift in 2026, or leave both in 2027 and lose only one year's floor. It can wait to decide until it files its 2026 return, when it knows its income for 2026. If it paid the first gift on May 1, it would have no choice: both would be 2027 gifts.

<MultipleChoice id="MCQ-TCP-00550">

Kodiak Corp. expects taxable income, as computed for the charitable contribution limits, of \$1,500,000 in both 2026 and 2027. It plans to give \$60,000 to charity, either \$30,000 in each year or all \$60,000 in 2026. It has no other contributions and no carryovers. How much less federal income tax will Kodiak pay for the two years combined if it gives all \$60,000 in 2026 rather than \$30,000 in each year?

- \$0
  > This assumes contributions lost to the 1% floor carry forward, so both plans deduct the same total. They carry forward only from a year in which contributions also exceed the 10% cap.
- [o] \$3,150
  > Giving \$30,000 a year deducts \$15,000 a year, or \$30,000 in all; giving \$60,000 at once deducts \$45,000. The extra \$15,000 of deductions saves 21% × \$15,000.
- \$6,300
  > This assumes that bunching escapes the floor, so the full \$60,000 is deducted. The floor applies in every year; bunching only means Kodiak pays it once instead of twice.
- \$9,450
  > This is the tax value of the whole \$45,000 deducted under the bunched plan. The question asks how much more the bunched plan saves than giving \$30,000 a year.

The floor is 1% × \$1,500,000 = \$15,000 a year, and the cap is 10% × \$1,500,000 = \$150,000. Giving \$30,000 a year deducts \$15,000 in each year, and the other \$15,000 a year is lost, because the cap is never exceeded. Giving \$60,000 in 2026 deducts \$60,000 - \$15,000 = \$45,000 that year. Bunching adds \$15,000 of deductions and saves 21% × \$15,000 = \$3,150.

```drawing
id: FIG-TCP-00794
# Giving once means losing to the floor once
text: Bars to compare. $30,000 in each year: $15,000 (floor, 2026), $15,000 (deducted), $15,000 (floor, 2027) and $15,000 (deducted). All $60,000 in 2026: $15,000 (floor, 2026) and $45,000 (deducted).
stack max=60000 $30,000 in each year
- (hatch) 15000 $15,000 ;; Floor, 2026
- green 15000 $15,000 ;; Deducted
- (hatch) 15000 $15,000 ;; Floor, 2027
- green 15000 $15,000 ;; Deducted
stack max=60000 All $60,000 in 2026
- (hatch) 15000 $15,000 ;; Floor, 2026
- green 45000 $45,000 ;; Deducted
```

</MultipleChoice>

---

## Estimated Tax Payments {/* #estimated-tax-payments */}

### Required Installments {/* #required-installments */}

<Picture name="four-envelopes" />

A corporation that expects to owe \$500 or more must pay estimated tax in four installments. For a calendar-year corporation, they are due April 15, June 15, September 15, and December 15. Each installment is 25% of the **required annual payment**, which is the lesser of:

- 100% of the **current year's** tax, or
- 100% of the **prior year's** tax, if the prior year was a full 12-month year with a positive tax.

A **large corporation** (taxable income of \$1 million or more in any of the 3 preceding years) can use the prior-year amount for its **first installment only**. Any shortfall from that choice must be made up with the second installment, and the remaining installments must be based on the current year.

> **Example:** Bear Co. owed \$80,000 last year and expects to owe \$120,000 this year. It is not a large corporation, so it can pay 25% of \$80,000, or **\$20,000**, each quarter and owe no penalty, then pay the remaining \$40,000 with its return.
>
> Grizzly Inc. is a large corporation. It owed \$300,000 last year and expects \$480,000 this year. Its installments are:
>
> | Installment | Amount | Basis |
> |---|---|---|
> | 1st | \$75,000 | 25% of last year's \$300,000 |
> | 2nd | \$165,000 | 25% of \$480,000 (\$120,000) plus the \$45,000 the first installment fell short |
> | 3rd | \$120,000 | 25% of \$480,000 |
> | 4th | \$120,000 | 25% of \$480,000 |
> | **Total** | **\$480,000** | |

```drawing
id: FIG-TCP-00109
# In June, Grizzly makes up what April fell short
text: Grizzly Inc.'s four installments. In April, it pays $75,000, a quarter of last year's tax, which is all that the safe harbor asks for then. In June, it pays the regular $120,000 and the $45,000 that April fell short, $165,000 in all. In September and December, it pays $120,000 each.
columns h=400 $ stacked
- (legend) gray A quarter of the year's tax
- (legend) green Made up for April
- April 15 | 75000
- June 15 | 120000 | 45000
- September 15 | 120000
- December 15 | 120000
[phone]
columns h=400 $ stacked
- (legend) gray A quarter of the year's tax
- (legend) green Made up for April
- April | 75
- June | 120 | 45
- Sept. | 120
- Dec. | 120
small In thousands of dollars
```

<MultipleChoice id="MCQ-TCP-00551">

Panda Industries, a calendar-year corporation, has had taxable income of more than \$1,000,000 in each of the last 3 years. Its tax for 2025 was \$400,000, and it expects its 2026 tax to be \$560,000. It pays the smallest first installment of 2026 estimated tax that the rules allow. What is the smallest second installment, due June 15, 2026, that avoids an underpayment penalty?

- \$100,000
  > This bases every installment on last year's tax, which only a corporation that is not large may do. A large corporation can use the prior-year amount for its first installment only.
- \$140,000
  > This is 25% of the current year's tax but does not make up the \$40,000 by which the first installment fell short of that amount.
- [o] \$180,000
  > The second installment is 25% of \$560,000 (\$140,000) plus the \$40,000 by which the first installment, based on last year's tax, fell short.
- \$280,000
  > This is the cumulative amount due by June 15 (50% of \$560,000). The \$100,000 paid with the first installment counts toward it.

Panda is a large corporation, because its taxable income was \$1,000,000 or more in at least one of the 3 preceding years. It may base its first installment on last year's tax, 25% × \$400,000 = \$100,000, but every later installment must be based on the current year. The second installment is 25% × \$560,000 = \$140,000 plus the \$40,000 shortfall from the first, or \$180,000. The third and fourth installments are \$140,000 each, for \$560,000 in all.

```drawing
id: FIG-TCP-00795
# June makes up what April was short
text: Bars to compare. April 15: 25% of last year's tax: $100,000 and $40,000 short. June 15: $180,000: $140,000 (25% of this year's tax) and $40,000 (from April).
stack max=180000 April 15: 25% of last year's tax
- gray 100000 $100,000
- (hatch) 40000 $40,000 short
stack max=180000 June 15: $180,000
- gray 140000 $140,000 ;; 25% of this year's tax
- green 40000 $40,000 ;; From April
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00552">

Cub Inc., a calendar-year C corporation, has never had taxable income of \$1 million or more. Its tax was \$100,000 for 2024. For 2025, a full 12-month year, it had a net operating loss and owed no tax. Cub expects its 2026 tax to be \$120,000 and plans to pay equal quarterly installments. What is the smallest quarterly installment of 2026 estimated tax that avoids an underpayment penalty?

- \$0
  > This uses the prior year's zero tax as the required annual payment. The prior-year option is available only if the prior year's tax was positive.
- \$25,000
  > This bases the installments on 2024, two years back. The prior-year option looks only at the immediately preceding year.
- \$27,000
  > This uses the individual safe harbor of 90% of the current year's tax. A corporation's current-year option is 100% of the current year's tax.
- [o] \$30,000
  > Cub owed no tax for 2025, so it cannot use the prior-year option and must pay 25% of its expected 2026 tax of \$120,000 each quarter.

The required annual payment is the lesser of 100% of the current year's tax or 100% of the prior year's tax, but the prior-year option applies only if the prior year was a full 12-month year with a positive tax. Cub's 2025 tax was zero, so the only option is 100% of the 2026 tax, \$120,000, paid in four installments of \$30,000. Cub's 2024 tax plays no part, and whether Cub is a large corporation does not matter here.

</MultipleChoice>

### Annualized Income Installment Method {/* #annualized-income-installment-method */}

A corporation whose income comes late in the year can base each installment on the income actually earned so far, annualized. Under the standard periods, income is annualized and a cumulative percentage of the resulting tax is due by each installment:

| Installment | Income period | Annualize by | Cumulative share of annualized tax |
|---|---|---|---|
| 1st | First 3 months | × 12/3 | 25% |
| 2nd | First 3 months | × 12/3 | 50% |
| 3rd | First 6 months | × 12/6 | 75% |
| 4th | First 9 months | × 12/9 | 100% |

The second installment uses the same 3 months as the first, because on June 15 the second quarter is not over yet. Only the share of the tax that is due goes up. Each installment is the lesser of the annualized amount or the regular 25% installment.

A corporation may elect other periods instead: 2, 4, 7, and 10 months, or 3, 5, 8, and 11 months. It must choose by the due date of the first installment, and the choice holds for the whole year. The best set depends on when the income comes in. A tax preparation firm that has earned \$300,000 after 6 months and \$320,000 after 8 would annualize to \$600,000 for its September installment under the standard periods, but to only \$320,000 × 12/8 = \$480,000 under the 3, 5, 8, and 11 set, because the quiet summer counts too.

> **Example:** Panda Industries earns most of its income in the second half of the year. Its taxable income is \$100,000 for the first 3 months, \$300,000 for the first 6 months, and \$600,000 for the first 9 months.
>
> | Installment | Annualized income | Annualized tax (21%) | Cumulative due | Installment |
> |---|---|---|---|---|
> | 1st | \$400,000 | \$84,000 | \$21,000 | \$21,000 |
> | 2nd | \$400,000 | \$84,000 | \$42,000 | \$21,000 |
> | 3rd | \$600,000 | \$126,000 | \$94,500 | \$52,500 |
> | 4th | \$800,000 | \$168,000 | \$168,000 | \$73,500 |
>
> The method keeps cash in the business early in the year, when the income has not yet been earned.

```drawing
id: FIG-TCP-00110
# Panda pays as the income comes in
text: A running total of Panda Industries' four installments under the annualized method. It pays $21,000 in April and $21,000 in June, when little has been earned, then $52,500 in September and $73,500 in December, for $168,000 in all.
bridge h=400 $
- (start) April 15 | 21000
- June 15 | +21000
- September 15 | +52500
- December 15 | +73500
- (total) The year | 168000
[phone]
stack max=168000 The year's $168,000 of installments
- gray 21000 $21,000 ;; April 15
- gray 21000 $21,000 ;; June 15
- dark 52500 $52,500 ;; September 15
- green 73500 $73,500 ;; December 15
```

<MultipleChoice id="MCQ-TCP-00553">

For 2026, Panda Industries, a calendar-year corporation that is not a large corporation, uses the annualized income installment method with the standard periods. Its taxable income was \$100,000 for the first 3 months and \$250,000 for the first 6 months, and its first two installments were \$21,000 each. Its 2025 tax, for a full 12-month year, was \$240,000, and it expects its 2026 tax to be higher. What is the smallest third installment, due September 15, 2026, that avoids an underpayment penalty?

- \$10,500
  > This pays the tax on the income actually earned so far (21% × \$250,000 = \$52,500) less the \$42,000 already paid. The method annualizes that income and requires 75% of the tax on it by the third installment.
- \$21,000
  > This annualizes the first 3 months' income again, which applies only to the first two installments. The third installment annualizes the first 6 months.
- \$26,250
  > This is 25% of the annualized tax of \$105,000. The shares in the method are cumulative: 75% of the annualized tax is due by the third installment, less what has already been paid.
- [o] \$36,750
  > Six months' income annualized is \$500,000, and the tax on it is \$105,000. By the third installment, 75% of that (\$78,750) must be paid, and \$42,000 already has been.

For the third installment, the first 6 months' income is annualized: \$250,000 × 12/6 = \$500,000, with a tax of 21% × \$500,000 = \$105,000. The cumulative amount due is 75% × \$105,000 = \$78,750, and the first two installments paid \$42,000, so the third is \$36,750. That is less than the regular installment based on last year's tax (25% × \$240,000 = \$60,000), so Panda may pay the smaller amount. If its income keeps rising, the fourth installment will be larger.

```drawing
id: FIG-TCP-00796
# By September, 75% of the annualized tax is due
text: A bar. Tax on $500,000, the first 6 months annualized: $105,000: $21,000 (april), $21,000 (june), $36,750 (September) and $26,250 (not due yet). The regular installment would be $60,000.
stack max=105000 Tax on $500,000, the first 6 months annualized: $105,000
- gray 21000 $21,000 ;; April
- gray 21000 $21,000 ;; June
- green 36750 __$36,750__ ;; September
- (hatch) 26250 $26,250 ;; Not due yet
small The regular installment would be $60,000.
```

</MultipleChoice>

#### Returning to the Regular Installment {/* #returning-to-the-regular-installment */}

<Picture name="catch-up-payment" />

The annualized method lowers early installments, but the savings are borrowed, not forgiven. Once the annualized amount for an installment is larger than the regular installment, the corporation must pay the regular installment **plus** every reduction it took on earlier installments. Put another way, the total paid by each due date only has to reach the smaller of the cumulative annualized amount or the cumulative regular amount. A corporation whose income arrives late can therefore pay little early in the year, but it catches up to the regular schedule as soon as its annualized income passes it.

> **Example:** Kodiak Corp., which is not a large corporation, owed \$200,000 of tax last year, so its regular installments are \$50,000. It earns \$100,000 of taxable income in the first 3 months and \$500,000 in the first 6.
>
> 1. **First and second installments:** annualizing gives \$21,000 each, which is \$29,000 below the regular amount each time
> 2. **Third installment, annualized:** 6 months' income annualizes to \$1,000,000, so the amount is 75% × (21% × \$1,000,000) - \$42,000 = \$115,500
> 3. **Third installment, regular amount plus the earlier reductions:** \$50,000 + \$29,000 + \$29,000 = \$108,000
> 4. **Third payment:** the smaller, **\$108,000**
>
> Kodiak's payments then total \$150,000, exactly 75% of last year's tax.

<MultipleChoice id="MCQ-TCP-00554">

For 2026, Bear Co., a calendar-year corporation that is not a large corporation, uses the annualized income installment method with the standard periods. Its taxable income was \$200,000 for the first 3 months and \$800,000 for the first 6 months, and its first two installments were \$42,000 each, the annualized amounts. Its 2025 tax, for a full 12-month year, was \$320,000, and it expects its 2026 tax to be higher. What is the smallest third installment, due September 15, 2026, that avoids an underpayment penalty?

- \$80,000
  > This pays only the regular installment of 25% × \$320,000. Because the annualized amount now exceeds it, Bear must also make up the \$38,000 by which each earlier installment fell short of the regular amount.
- [o] \$156,000
  > The regular installment of \$80,000 plus the \$76,000 of earlier reductions is less than the \$168,000 annualized amount, so Bear pays \$156,000.
- \$168,000
  > This is the annualized amount. Each installment is the smaller of the annualized amount and the regular installment plus earlier reductions, which is \$156,000 here.
- \$252,000
  > This is the cumulative annualized amount due by the third installment, without subtracting the \$84,000 already paid.

Bear's regular installment is 25% of its 2025 tax, 25% × \$320,000 = \$80,000, because last year's tax is lower than this year's. Its first two installments were \$38,000 below that amount each, \$76,000 in all. For the third installment, the first 6 months' income is annualized to \$1,600,000, with a tax of \$336,000; 75% of that is \$252,000, less the \$84,000 already paid, so the annualized amount is \$168,000. Because it exceeds the regular installment, Bear pays the regular installment plus the earlier reductions, \$80,000 + \$76,000 = \$156,000. Its payments then total \$240,000, which is 75% of \$320,000.

```drawing
id: FIG-TCP-00797
# When income jumps, the skipped amounts come due
text: Bars to compare. By the annualized method: $168,000. By the regular method, which is less: $156,000: $80,000 (September's own) and $76,000 (skipped in April and June).
stack max=168000 By the annualized method
- gray 168000 $168,000
stack max=168000 By the regular method, which is less: $156,000
- dark 80000 $80,000 ;; September's own
- green 76000 $76,000 ;; Skipped in April and June
```

</MultipleChoice>

### The Underpayment Penalty {/* #the-underpayment-penalty */}

The penalty works like interest. It is computed on the amount by which each installment fell short, at the federal short-term rate plus 3 percentage points, from the installment's due date until the earlier of the date paid or the return's original due date. Paying the shortfall early therefore cuts the penalty, and no penalty applies when the tax for the year is less than \$500.

> **Example:** On September 15, Grizzly Inc. pays \$20,000 less than its required installment. It finds the mistake and pays the \$20,000 on December 15, 91 days later. If the federal short-term rate is 4%, the penalty rate is 7%, and the penalty is \$20,000 × 7% × 91/365 = **\$349**.

<MultipleChoice id="MCQ-TCP-00555">

Bear Co., a calendar-year corporation, paid its September 15, 2026, installment of estimated tax \$50,000 short. It paid the \$50,000 on November 27, 2026, 73 days later, and it paid every other installment in full and on time. The federal short-term rate was 5% for the entire period. Using a 365-day year, what is Bear's underpayment penalty for 2026?

- \$500
  > This uses the 5% federal short-term rate alone. The penalty rate is the short-term rate plus 3 percentage points.
- [o] \$800
  > The penalty is 8% (5% + 3%) a year on the \$50,000 shortfall for the 73 days it was unpaid: \$50,000 × 8% × 73/365.
- \$2,323
  > This runs the penalty to April 15, 2027, the return's original due date. The penalty stops on the earlier of that date or the date the shortfall is paid.
- \$4,000
  > This charges a full year at 8%. The penalty runs only for the 73 days the shortfall was outstanding.

The penalty is figured on each installment's shortfall, at the underpayment rate (the federal short-term rate plus 3 points, here 8%), from the installment's due date until the shortfall is paid, but not past the return's original due date. Bear's \$50,000 was outstanding for 73 days: \$50,000 × 8% × 73/365 = \$800. Catching up a short installment quickly stops the penalty from growing; a later installment's payment is applied first to the earliest shortfall.

```drawing
id: FIG-TCP-00798
# The penalty runs only while the money is missing
text: A timeline. September 15, 2026: $50,000 short. November 27, 2026: Paid. April 15, 2027: The latest it could run. A period: 73 days at 8%: $800.
timeline 0..212
- 0 w=420 September 15, 2026 ;; $50,000 short
- 73 w=420 __November 27, 2026__ ;; Paid
- 212 w=420 April 15, 2027 ;; The latest it could run
- span green 0..73 73 days at 8%: $800
```

</MultipleChoice>

---

## Transactions After Formation {/* #transactions-after-formation */}

### Contributing Property {/* #contributing-property */}

A later contribution of property is tax-free under §351 only if the contributing shareholders have 80% control immediately afterward. A shareholder who already owns 80% or more meets the test alone.

| Property | Planning point |
|---|---|
| **Appreciated property** | The shareholder defers the gain, but the corporation takes a carryover basis, so the gain will be taxed to the corporation on a sale, and again when the proceeds are distributed |
| **Property worth less than its basis** | The loss is not recognized. It stays in the shareholder's stock basis, and the corporation's basis in net built-in loss property is generally limited to FMV (§362(e)(2)), so the loss is not duplicated |
| **Selling instead of contributing** | A sale lets the shareholder recognize a loss, but not if the shareholder owns more than 50% of the corporation (§267) |

:::warning

A shareholder who wants a current deduction for a loss should sell the property to an unrelated party, recognize the loss, and contribute the cash. Contributing the property defers the loss, and selling it to a more-than-50%-owned corporation disallows it.

:::

Section 362(e)(2) applies when the property a shareholder contributes has a total basis above its total FMV. The corporation's basis in the loss property is reduced by that net built-in loss, while the shareholder's new stock still takes the property's full basis, so the loss survives once, in the stock. The shareholder and the corporation can instead elect to reduce the shareholder's stock basis to the property's FMV, which leaves the corporation the full carryover basis. The election suits a shareholder who expects to keep the stock and a corporation that expects to sell or depreciate the property.

> **Example:** Marisol owns all of Polar Inc. and contributes a truck (FMV \$50,000, adjusted basis \$70,000), and nothing else, for more stock. Her \$20,000 loss is not recognized.
>
> | | Basis of her new stock | Polar's basis in the truck |
> |---|---:|---:|
> | General rule | \$70,000 | \$50,000 |
> | If both of them elect | \$50,000 | \$70,000 |
>
> Either way, the \$20,000 loss is still there once, not twice. If she had contributed the truck together with land that had a larger built-in gain, the total basis would be below the total FMV, and §362(e)(2) would not apply.

<MultipleChoice id="MCQ-TCP-00556">

Dana owns all of the stock of Polar Inc. In 2026, she contributes equipment with an adjusted basis of \$90,000 and an FMV of \$60,000, and no other property, for 20 more shares. She and Polar make no election about the built-in loss. Later in 2026, before claiming any depreciation, Polar sells the equipment to an unrelated buyer for \$55,000. What are Dana's basis in her new shares and Polar's loss on the sale, respectively?

- \$60,000; \$5,000
  > This limits both bases to FMV. Without the election, only the corporation's basis in the property is reduced; Dana's stock takes her \$90,000 basis in the equipment.
- \$60,000; \$35,000
  > This is the result of the built-in loss stock-basis election, which reduces Dana's stock basis instead of Polar's basis in the equipment. Dana and Polar did not make it.
- [o] \$90,000; \$5,000
  > Dana's new shares take her \$90,000 basis in the equipment, and Polar's basis in it is reduced to its \$60,000 FMV, so the sale for \$55,000 produces a \$5,000 loss.
- \$90,000; \$35,000
  > This gives both Dana and Polar the \$90,000 carryover basis. That would let the same \$30,000 loss be deducted twice, which §362(e)(2) prevents.

Dana owns 100% after the transfer, so §351 applies, and she recognizes no loss. Her stock takes a substituted basis of \$90,000. Because the equipment's \$90,000 basis exceeds its \$60,000 FMV, §362(e)(2) reduces Polar's basis by the \$30,000 net built-in loss, to \$60,000, and Polar's loss on the sale is \$60,000 - \$55,000 = \$5,000. The \$30,000 built-in loss is preserved only in Dana's stock. Had Dana sold the equipment to an unrelated buyer and contributed the cash, she could have deducted the \$30,000 loss herself in 2026.

```drawing
id: FIG-TCP-00799
# Polar can deduct only the drop that came after the transfer
text: Dana's basis in the new shares is $90,000. Polar's basis in the equipment is $60,000, without the $30,000 built-in loss. The sale for $55,000 is a $5,000 loss to Polar.
stack max=90000 Dana's basis in the new shares
- gray 90000 $90,000
stack max=90000 Polar's basis: $60,000, without the $30,000 built-in loss
- gray 55000 $55,000 ;; Sale price
- green 5000 $5,000 ;; Loss
- (hatch) 30000
```

</MultipleChoice>

#### Adding Capital Later {/* #adding-capital-later */}

<Picture name="failed-store" />

How a shareholder adds capital to a small corporation after formation decides how a later loss on the investment is treated. Under **§1244**, an individual who acquired stock directly from a small business corporation can deduct a loss on it as an ordinary loss, up to \$50,000 a year (\$100,000 on a joint return), instead of a capital loss. A corporation qualifies only if the money and property it has received for stock and as contributions to capital total no more than \$1,000,000 when the stock is issued.

A contribution to capital without new shares raises the basis of the shareholder's existing stock, but the Section 1244 rules treat that increase as stock that is not §1244 stock. If the stock is later sold or becomes worthless, the loss is divided between the two in proportion to their bases, and only the part on the original §1244 basis is ordinary. A loan is not stock at all. When the corporation is still under the \$1,000,000 limit, the better plan is to take newly issued shares for the new money, because those shares can qualify under §1244 on their own.

> **Example:** Morgan, who is single, paid \$30,000 for Grizzly Inc. stock at formation, and the stock qualifies under §1244. Two years later, Morgan contributes another \$20,000 to Grizzly's capital without receiving shares. When the stock becomes worthless in 2026, Morgan's \$50,000 loss is a **\$30,000** ordinary loss (the part on the original \$30,000 of basis) and a \$20,000 capital loss. Had Morgan taken new shares for the \$20,000, all \$50,000 could have been ordinary.

<MultipleChoice id="MCQ-TCP-00557">

Casey, who files as single, bought 1,000 shares of Section 1244 stock directly from Kodiak Corp. in 2021 for \$30,000 of cash. In 2024, Casey contributed another \$20,000 to Kodiak's capital without receiving any shares. In 2026, when her salary is \$140,000, she sells all 1,000 shares to an unrelated buyer for \$10,000. What amount of ordinary loss can Casey deduct for 2026?

- \$0
  > This treats the later contribution as disqualifying all of the stock. Only the basis increase from the contribution is treated as stock that is not §1244 stock.
- \$16,000
  > This is the part of the loss on the \$20,000 contributed later, which is a capital loss. The ordinary loss is the part on the original \$30,000 of basis.
- \$20,000
  > This subtracts all of the \$10,000 sale price from the original \$30,000 of basis. The loss is divided between the original stock and the later contribution in proportion to their bases.
- [o] \$24,000
  > Casey's \$40,000 loss is divided in proportion to basis: \$30,000 of her \$50,000 basis is §1244 stock, so 60% of the loss, \$24,000, is ordinary.

Casey's basis is \$30,000 + \$20,000 = \$50,000, and her loss is \$50,000 - \$10,000 = \$40,000. The \$20,000 contribution raised her basis, but that increase is treated as stock that is not §1244 stock, so the loss is apportioned by basis: \$40,000 × \$30,000/\$50,000 = \$24,000 is an ordinary loss, within the \$50,000 limit for a single taxpayer, and the other \$16,000 is a capital loss. Her salary does not affect the §1244 computation. Had Casey received new shares for the \$20,000, all \$40,000 could have been ordinary.

```drawing
id: FIG-TCP-00800
# Money added without new shares earns no ordinary loss
text: Bars to compare. What Casey paid in: $50,000: $30,000 (for shares) and $20,000 (for no shares). The $40,000 loss, split the same way: $24,000 (ordinary) and $16,000 (capital).
stack max=50000 What Casey paid in: $50,000
- green 30000 $30,000 ;; For shares
- gray 20000 $20,000 ;; For no shares
stack max=50000 The $40,000 loss, split the same way
- green 24000 $24,000 ;; Ordinary
- gray 16000 $16,000 ;; Capital
```

</MultipleChoice>

#### Leasing Property Instead of Contributing It {/* #leasing-property-instead-of-contributing-it */}

<Picture name="landlord" />

Property that is likely to grow in value, land and buildings above all, is usually better kept out of a C corporation. Inside, the growth is taxed twice: to the corporation when it sells or distributes the property, and to the shareholder when the money comes out. A shareholder who keeps the property and leases it to the corporation is taxed on the growth once.

> **Example:** Polar Inc. needs Marisol's land (basis \$80,000) for its trucks. She expects it to be sold for \$280,000 some years from now, and pays 20% on dividends and long-term capital gains.
>
> | The \$200,000 gain | She contributes the land | She keeps and leases it |
> |---|---:|---:|
> | Polar's tax at 21% | \$42,000 | \$0 |
> | Marisol's tax at 20% | \$31,600 on a \$158,000 dividend | \$40,000 on the gain |
> | **Both taxes** | **\$73,600** | **\$40,000** |
>
> Keeping the land saves **\$33,600**. The \$158,000 is what is left of the gain after Polar's tax.

The rent helps too. Polar deducts it, so a fair rent of \$24,000 a year saves Polar 21% × \$24,000 = \$5,040, and only Marisol is taxed on it. A \$24,000 dividend would save Polar nothing. The lease should be in writing, at a fair market rent. Rent above that is a constructive dividend, which Marisol still reports and Polar cannot deduct.

```drawing
id: FIG-TCP-01184
# Inside the corporation, the same gain is taxed twice
text: Bars to compare the tax on a $200,000 gain on Marisol's land. If she contributes the land, Polar Inc. pays $42,000 and she pays $31,600, $73,600 in all. If she keeps it and leases it to Polar, she pays $40,000.
stack max=73600 She contributes the land: $73,600
- green 42000 $42,000 ;; Polar Inc.
- gray 31600 $31,600 ;; Marisol
stack max=73600 She keeps it and leases it: $40,000
- gray 40000 $40,000 ;; Marisol
```

### Distributing Property {/* #distributing-property */}

A distribution of appreciated property is taxed twice: the corporation recognizes gain as if it sold the property, and the shareholder has a dividend equal to its FMV (to the extent of E&P).

> **Example:** Polar Inc. distributes land (FMV \$300,000, basis \$180,000) to its sole shareholder, Dana, and has ample E&P. Polar recognizes a \$120,000 gain and pays \$25,200 of tax (21%). Dana has a \$300,000 dividend; at a 23.8% rate (20% plus the net investment income tax) she owes \$71,400. The distribution costs **\$96,600** in total.

A corporation recognizes **no loss** when it distributes property worth less than its basis, and the shareholder takes an FMV basis, so the loss disappears. The better plan is to sell the property to an unrelated buyer, deduct the loss, and distribute the cash.

```drawing
id: FIG-TCP-00111
# Polar's land is taxed twice on its way to Dana
text: Polar Inc. hands its sole shareholder, Dana, land worth $300,000 with a basis of $180,000. Polar pays $25,200 of tax on its $120,000 gain. Dana pays $71,400 on a $300,000 dividend. The distribution costs $96,600.
svg h=430
<picture name="brick-shop" x="170" y="270" width="300" height="270" /><picture name="farmland" x="840" y="270" width="300" height="200" /><picture name="signing" x="1470" y="270" width="300" height="250" />
<road y="215" from="350" to="680" /><road y="215" from="1000" to="1290" />
<text x="170" y="340" text-anchor="middle" font-weight="500">Polar pays $25,200</text><text class="ax" x="170" y="386" text-anchor="middle">21% of its gain</text>
<text x="840" y="340" text-anchor="middle" font-weight="500">Land worth $300,000</text><text class="ax" x="840" y="386" text-anchor="middle">Basis of $180,000</text>
<text x="1470" y="340" text-anchor="middle" font-weight="500">Dana pays $71,400</text><text class="ax" x="1470" y="386" text-anchor="middle">23.8% of the dividend</text>
[phone]
cards
- ![farmland] Land worth $300,000 ;; Basis of $180,000
- ![brick-shop] Polar pays $25,200 ;; 21% of its $120,000 gain
- ![signing] Dana pays $71,400 ;; 23.8% of the $300,000 dividend
```

> **Example:** Polar Inc. also has a truck worth \$36,000 with an adjusted basis of \$60,000, and Dana would like to have its value.
>
> | | Polar distributes the truck | Polar sells it and distributes the cash |
> |---|---:|---:|
> | Dana's dividend | \$36,000 | \$36,000 |
> | Loss Polar deducts | \$0 | \$24,000 |
> | Polar's tax saved at 21% | \$0 | **\$5,040** |
>
> The buyer cannot be Dana. She owns more than 50% of Polar, so a loss on a sale to her is disallowed (§267).

Before any distribution of property, ask whether the shareholder needs to own it. If Dana only wants to use the land in the first example, she can rent it from Polar at a fair price, with no gain to Polar and no dividend to her. Using it for free, or for less than a fair rent, would be a constructive dividend of the difference.

<MultipleChoice id="MCQ-TCP-00558">

Polar Inc., a C corporation with ample E&P, plans to distribute equipment it has used for 4 years (adjusted basis \$100,000, FMV \$40,000) to its sole shareholder, Dana. Polar pays tax at 21% and has enough other income to use any loss, and Dana pays 23.8% on dividends. How much federal income tax would be saved if Polar instead sold the equipment to an unrelated buyer for \$40,000 and distributed the cash?

- \$0
  > This assumes Polar can deduct the loss when it distributes the equipment. A corporation recognizes no loss on a distribution of property (§311(a)), so the loss is available only through a sale.
- \$8,400
  > This applies 21% to the equipment's \$40,000 value. The sale's deduction is the \$60,000 loss, not the value of the equipment.
- [o] \$12,600
  > A sale lets Polar deduct the \$60,000 loss (\$100,000 - \$40,000), which saves 21% × \$60,000. Dana's \$40,000 dividend is the same either way.
- \$14,280
  > This applies Dana's 23.8% dividend rate to the loss. The loss is Polar's deduction, so it saves tax at Polar's 21% rate; Dana's dividend does not change.

If Polar distributes the equipment, it recognizes no loss, Dana has a \$40,000 dividend and takes a \$40,000 basis, and the \$60,000 decline in value is never deducted by anyone. If Polar sells the equipment first, it deducts a \$60,000 loss, saving 21% × \$60,000 = \$12,600, and Dana still receives \$40,000, now in cash, as a dividend. The planning rule is the mirror image of the one for appreciated property: distribute loss property only after selling it.

```drawing
id: FIG-TCP-00801
# Dana gets the same $40,000, but only a sale saves the loss
text: A table. Dana's dividend, Distribute it: $40,000; Sell it first: $40,000. Loss Polar deducts, Distribute it: $0; Sell it first: $60,000. Tax saved at 21%, Distribute it: $0; Sell it first: $12,600.
table | Distribute it | Sell it first
- Dana's dividend | $40,000 | $40,000
- Loss Polar deducts | $0 | $60,000
- (total) Tax saved at 21% | $0 | __$12,600__
[phone]
table | Distribute | Sell first
- Dana's dividend | $40,000 | $40,000
- Polar's loss | $0 | $60,000
- (total) Tax saved | $0 | __$12,600__
```

</MultipleChoice>

### Stock Redemptions {/* #stock-redemptions */}

<Picture name="company-buys-its-shares" />

When a corporation buys back its own stock, the shareholder gets **exchange** treatment (capital gain or loss) only if the redemption meets one of the §302(b) tests. Otherwise the whole amount is a §301 distribution: a **dividend** to the extent of E&P, then a tax-free return of basis, then capital gain. The basis of the redeemed shares is not lost; whatever the distribution does not use generally moves to the shares the shareholder still owns.

| Test | Requirement |
|---|---|
| **Substantially disproportionate (§302(b)(2))** | After the redemption, the shareholder owns less than 50% of the voting power and less than 80% of the percentage owned before |
| **Complete termination (§302(b)(3))** | The shareholder's entire interest is redeemed; family attribution can be waived if the shareholder keeps no interest in the corporation, not even as an officer, director, or employee, acquires none for 10 years, and files an agreement with the IRS |
| **Not essentially equivalent to a dividend (§302(b)(1))** | A meaningful reduction in the shareholder's interest, based on the facts |

Ownership is measured after the **constructive ownership** rules of §318, which attribute stock owned by a spouse, children, grandchildren, and parents (but not siblings or grandparents), and by related entities, to the shareholder.

> **Example:** Alex owns 60 of Bear Co.'s 100 shares, and an unrelated investor owns the other 40. Bear Co. redeems 30 of Alex's shares. Afterward Alex owns 30 of 70 shares, or 42.9%. That is less than 50%, and less than 80% of his former 60% (48%), so the redemption is substantially disproportionate and Alex has a capital gain or loss. If the other 40 shares belonged to Alex's daughter, Alex would be treated as owning all 70 remaining shares, and the redemption would be a dividend to the extent of Bear Co.'s E&P.

```drawing
id: FIG-TCP-00112
# Who owns the other shares decides Alex's tax
text: Alex's share of Bear Co. before and after it buys back 30 shares. Before, Alex owns 60%. Afterward, if an unrelated investor owns the other shares, Alex owns 42.9%, below the 48% limit, so the payment is a sale. If Alex's daughter owns them, Alex counts as owning 100%, and the payment is a dividend.
stack max=100 Before the buyback
- dark 60 60% ;; Alex
- gray 40 40% ;; The other owner
stack max=100 After it, with an unrelated investor: a sale
- dark 42.9 42.9% ;; Alex, below the limit of 48%
- gray 57.1 57.1% ;; The investor
stack max=100 After it, with Alex's daughter: a dividend
- green 100 100% ;; Counts as Alex's
```

The case that settled how much the family counts was [*United States v. Davis*](https://www.law.cornell.edu/supremecourt/text/397/301), which the Supreme Court decided in 1970. Davis had paid \$25,000 for preferred stock in a company, and in 1963 the company bought it back for the same \$25,000. He reported a sale with no gain. But he owned 250 of the 1,000 shares of common stock, and his wife and two children owned the other 750, so he counted as owning all of it, both before and after the redemption. The Court held that the payment was a dividend. The business reason behind the buyback did not matter: a redemption is "not essentially equivalent to a dividend" only if it meaningfully reduces the shareholder's interest in the corporation, and his had not gone down at all.

Because the main test turns on exact percentages, compute them before the buyback, when its size can still change. Divide by the shares that are left, not by the shares there were.

> **Example:** Leo owns 600 of Koala Inc.'s 1,000 shares, and his sister owns 300. A sister's shares are not attributed to him, so he starts at 60% and has to end below 80% × 60% = 48%.
>
> | Koala Inc. redeems | Leo's shares after | Total shares after | Leo's share | Below 50% and 48%? |
> |---|---:|---:|---:|---|
> | 220 shares | 380 | 780 | 48.7% | No, it misses 48% |
> | 240 shares | 360 | 760 | 47.4% | **Yes, a sale** |
>
> Twenty more shares make the redemption substantially disproportionate. At 220 shares, Leo could still argue that giving up control is a meaningful reduction, but that depends on the facts. If the 300 shares were his daughter's instead, neither size would pass.

An owner who wants to leave a family corporation has to leave completely. To waive attribution for a complete termination, the shareholder may stay on only as a creditor, so the corporation can pay for the shares with a note. Shares that come by inheritance do not break the 10-year promise. The waiver is not available if shares moved between the shareholder and a family member within the 10 years before the redemption and avoiding tax was a principal purpose.

Two more points matter for planning. A publicly traded corporation pays a **1% excise tax** on the value of stock it repurchases (§4501). And in a closely held corporation, a **buy-sell agreement** funded with corporate-owned life insurance has an estate tax cost: in *Connelly v. United States* (2024), the Supreme Court held that the insurance proceeds increase the value of the corporation's stock and are not offset by the corporation's obligation to redeem the deceased owner's shares. A cross-purchase agreement, in which the owners insure each other, avoids that result.

<MultipleChoice id="MCQ-TCP-00559">

Grizzly Inc. has 100 shares of common stock outstanding, its only class. Sam owns 50 shares, his daughter Pat owns 20, and an unrelated investor owns 30. Grizzly redeems 30 of Sam's shares for \$150,000. Sam's basis in the redeemed shares is \$45,000, and Grizzly's current and accumulated E&P total \$120,000. What amount of dividend income should Sam report?

- \$0
  > This counts only the shares Sam owns directly, 20 of 70 (28.6%), which would pass the substantially disproportionate test. Under §318 he also owns his daughter's 20 shares, so he owns 40 of 70 (57.1%).
- \$105,000
  > This subtracts Sam's \$45,000 basis, as if the redemption were a sale. When a redemption is treated as a distribution, the dividend is not reduced by the basis of the shares.
- [o] \$120,000
  > The redemption fails the §302(b) tests, so the \$150,000 is a distribution, and it is a dividend up to Grizzly's \$120,000 of E&P.
- \$150,000
  > This treats the whole payment as a dividend. A distribution is a dividend only to the extent of E&P; the other \$30,000 is a tax-free return of basis.

With attribution, Sam owns 70 of 100 shares (70%) before the redemption and 40 of 70 (57.1%) after it. That is not less than 50%, nor less than 80% of 70% (56%), so the redemption is not substantially disproportionate; it is not a complete termination; and because he still owns a majority, Sam has no meaningful reduction. The \$150,000 is therefore a §301 distribution: a \$120,000 dividend to the extent of E&P, then a \$30,000 tax-free return of basis. The basis of the redeemed shares that the return of capital does not use moves to Sam's remaining shares.

```drawing
id: FIG-TCP-00802
# With his daughter's shares, Sam still has a majority
text: Bars to compare. Before: Sam and Pat have 70%: 50 shares (Sam), 20 shares (Pat) and 30 shares (the investor). After: Sam and Pat have 57.1%: 20 shares (Sam), 20 shares (Pat) and 30 shares (the investor).
stack max=100 Before: Sam and Pat have 70%
- dark 50 50 shares ;; Sam
- green 20 20 shares ;; Pat
- gray 30 30 shares ;; The investor
stack max=100 After: Sam and Pat have 57.1%
- dark 28.55 20 shares ;; Sam
- green 28.55 20 shares ;; Pat
- gray 42.9 30 shares ;; The investor
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00560">

Alex owns 60 of the 100 outstanding shares of Polar Inc.'s only class of stock, and his brother, Jordan, owns the other 40. Alex's basis in his 60 shares is \$120,000. Polar redeems 30 of Alex's shares for \$180,000, and Alex remains a director of Polar. Polar's current and accumulated E&P total \$500,000. What amount of capital gain does Alex recognize on the redemption?

- \$0
  > This attributes Jordan's shares to Alex, which would make the redemption a dividend. Section 318 does not attribute stock between siblings.
- \$60,000
  > This subtracts Alex's basis in all 60 of his shares. Only the \$60,000 basis of the 30 shares redeemed is recovered; the rest stays with the shares he keeps.
- [o] \$120,000
  > Alex owns 42.9% afterward, less than 50% and less than 48%, so the redemption is substantially disproportionate, and his gain is \$180,000 - \$60,000.
- \$180,000
  > This treats the whole payment as gain. In an exchange, Alex recovers the basis of the shares redeemed before he has any gain.

Siblings are not related under §318, so Alex owns only his own shares: 60 of 100 (60%) before the redemption and 30 of 70 (42.9%) after it. That is less than 50% of the vote and less than 80% of his former 60% (48%), so the redemption is substantially disproportionate under §302(b)(2), and Alex gets exchange treatment despite Polar's large E&P. His basis in the 30 shares redeemed is \$120,000 × 30/60 = \$60,000, so his capital gain is \$180,000 - \$60,000 = \$120,000. Staying on as a director matters only for waiving family attribution in a complete termination.

```drawing
id: FIG-TCP-00803
# A brother's shares stay out of the count
text: A table. Alex's own shares, Before: 60 of 100; After: 30 of 70. Jordan's shares, Before: Not counted; After: Not counted. Alex's share, Before: 60%; After: 42.9%. Below 50%, and below 48% (80% of 60%): an exchange.
table | Before | After
- Alex's own shares | 60 of 100 | 30 of 70
- Jordan's shares | __Not counted__ | __Not counted__
- (total) Alex's share | 60% | 42.9%
small Below 50%, and below 48% (80% of 60%): an exchange.
```

</MultipleChoice>

#### Partial Liquidations {/* #partial-liquidations */}

<Picture name="one-division-closed" />

A pro rata redemption normally fails every §302(b) test, because no shareholder's interest shrinks. One more test looks at the corporation instead of the shareholder. A redemption of stock held by a shareholder that is **not a corporation** is an exchange if the distribution is in **partial liquidation** of the corporation (§302(b)(4)): it is not essentially equivalent to a dividend, judged at the corporate level by whether the business genuinely contracts, and it is made under a plan within the year the plan is adopted or the next year. The clearest case is the safe harbor of §302(e)(2): the corporation stops conducting a business it has actively conducted for at least 5 years (and did not acquire in a taxable transaction during that time), distributes that business's assets or the proceeds of selling them, and still actively conducts another such business afterward. Whether the distribution is pro rata does not matter. A corporate shareholder cannot use this test, so its redemption is tested under the others, and a pro rata redemption is a dividend.

The corporation is taxed on the business's gain either way: on a sale, or under §311(b) if it distributes the assets. The benefit goes to individual owners, who recover basis and have capital gain instead of a dividend.

> **Example:** Bear Co. has run a bakery and a catering business for 10 years each. In 2026, under a plan adopted that year, it sells the catering business and distributes the \$600,000 of proceeds pro rata, redeeming 30% of each shareholder's stock. Alex, an individual, owns 50 of the 100 shares, with a basis of \$100,000. He surrenders 15 shares, with a basis of \$30,000, for \$300,000 and has a **\$270,000** capital gain instead of a \$300,000 dividend.

<MultipleChoice id="MCQ-TCP-00561">

Panda Industries, which has ample E&P, has operated a retail business for 12 years and a delivery business, which it started itself, for 8 years. It sells the delivery business in 2026, keeps the retail business, and, under a plan adopted that year, distributes \$400,000 of the proceeds pro rata in redemption of 20% of each shareholder's shares. Sam, an individual, owns 60 of its 100 shares (basis \$90,000), and Polar Inc., a C corporation, owns 40. What are Sam's capital gain and Polar's dividend income, respectively?

- \$0; \$160,000
  > This tests Sam's redemption only at the shareholder level, where a pro rata redemption is a dividend. A distribution in partial liquidation is an exchange for a shareholder that is not a corporation.
- \$150,000; \$160,000
  > This subtracts the \$90,000 basis of all 60 of Sam's shares. Only the \$18,000 basis of the 12 shares redeemed is recovered; the rest stays with the shares he keeps.
- \$222,000; \$0
  > This gives Polar exchange treatment as well. Partial liquidation treatment applies only to shareholders that are not corporations, so Polar's pro rata redemption is a dividend.
- [o] \$222,000; \$160,000
  > Sam's redemption is an exchange: \$240,000 less the \$18,000 basis of his 12 shares redeemed. Polar, a corporation, has a \$160,000 dividend.

Panda ends a business it actively conducted for more than 5 years and did not acquire in a taxable transaction, distributes the proceeds under a plan in the same year, and continues another such business, so the distribution is in partial liquidation. Sam receives 60% × \$400,000 = \$240,000 for 12 of his 60 shares, whose basis is \$90,000 × 12/60 = \$18,000, so he has a \$222,000 capital gain even though the redemption is pro rata. Polar receives \$160,000 for 8 shares. As a corporation, it must meet one of the shareholder-level tests, and a pro rata redemption meets none, so its \$160,000 is a dividend out of Panda's ample E&P.

```drawing
id: FIG-TCP-00804
# One distribution, a sale for Sam and a dividend for Polar
text: Panda distributes $400,000 pro rata: Sam, an individual: $240,000 is an exchange: a $222,000 gain; Polar, a corporation: $160,000 is a dividend.
tree
- Panda distributes $400,000 pro rata
  - Sam, an individual ;; $240,000 is an exchange: a $222,000 gain
  - Polar, a corporation ;; $160,000 is a dividend
```

</MultipleChoice>

### Compensation Planning {/* #compensation-planning */}

| Item | Rule |
|---|---|
| **Reasonable compensation** | Deductible by the corporation and taxed once to the employee-shareholder |
| **Unreasonable compensation** | The excess is not deductible and is treated as a dividend |
| **§162(m)** | A public corporation cannot deduct more than \$1,000,000 a year of pay to a covered employee; for tax years beginning after 2025, pay from every member of the controlled group counts toward the limit |
| **Nonqualified deferred compensation** | §409A governs when the employee is taxed; the corporation deducts the pay when the employee includes it |

<MultipleChoice id="MCQ-TCP-00562">

Grizzly Inc., a closely held C corporation, pays its sole shareholder and chief executive, Morgan, a \$900,000 salary for 2026. On audit, the IRS determines, and Grizzly agrees, that reasonable compensation for Morgan's services is \$600,000. Grizzly has ample E&P. Morgan's marginal rate on wages is 37%, and Morgan pays 23.8% on qualified dividends. How much additional federal income tax does Grizzly owe for 2026 as a result of the determination?

- [o] \$63,000
  > The \$300,000 paid above reasonable compensation is not deductible, and losing that deduction costs Grizzly 21% × \$300,000.
- \$71,400
  > This applies Morgan's 23.8% dividend rate. The question asks about Grizzly's tax, which rises at the 21% corporate rate.
- \$111,000
  > This applies Morgan's 37% rate on wages. That rate measures Morgan's tax, not Grizzly's.
- \$189,000
  > This disallows the whole \$900,000 salary. Only the \$300,000 above reasonable compensation is recharacterized as a dividend; the rest is deductible.

The \$300,000 excess is treated as a dividend, so Grizzly loses the deduction for it and owes 21% × \$300,000 = \$63,000 more. Morgan now reports \$300,000 of dividends taxed at 23.8% instead of wages taxed at 37%, but, ignoring payroll taxes, the combined tax on that \$300,000 rises from \$111,000 (taxed once, as wages) to \$63,000 + \$71,400 = \$134,400 (taxed twice). That is why owner-employees document the reasonableness of their pay before the IRS asks.

```drawing
id: FIG-TCP-00805
# As a dividend, the $300,000 is taxed twice
text: Columns. As wages: $111,000 (Morgan's tax). As a dividend: $71,400 (Morgan's tax), $63,000 (Grizzly's tax).
columns h=360 $ stacked
- (legend) gray Morgan's tax
- (legend) green Grizzly's tax
- As wages | 111000
- As a dividend | 71400 | 63000
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| NOL savings | Deduction (limited to 80% of taxable income) × 21%; accelerate income or slow deductions to use NOLs sooner |
| §382 planning | Annual limit = stock value × long-term tax-exempt rate; value NOLs at the present value of the limited deductions |
| Capital loss carryovers | 3 years back, 5 forward; harvest capital or §1231 gains before the carryforward expires |
| SALT | Single sales factor states tax by customer location; PTET elections let owners avoid the individual SALT cap |
| Rate changes | Accelerate income and defer deductions when rates are rising; reverse when falling |
| Timing tools | 100% bonus depreciation (elect out to defer), §179, §174A domestic research expensing, the two-and-a-half-month bonus rule; §163(j) again uses an EBITDA-based limit |
| Charitable floor | Deductible only between 1% and 10% of taxable income (2026 and later); bunching gifts reduces the floor's cost |
| Estimated taxes | Lesser of 100% of current or prior-year tax; large corporations use prior year only for the first installment; annualization helps seasonal businesses |
| Contributions | §351 defers gain and loss; sell loss property to an unrelated party to deduct the loss |
| Property distributions | Corporate gain on appreciated property plus a dividend of FMV; no corporate loss |
| Redemptions | Exchange if substantially disproportionate, a complete termination, or a meaningful reduction (after §318 attribution); otherwise a dividend |
| Compensation | Reasonable pay is deductible; §162(m) caps public-company pay at \$1,000,000 per covered employee, now counting the whole controlled group |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00563">

Polar Inc., a calendar-year C corporation, has never had taxable income of \$1 million or more. Its tax for 2025, a full 12-month year, was \$30,000. Polar has \$600,000 of NOL carryforward left from 2023 and expects \$500,000 of taxable income for 2026 before the NOL deduction. It plans to pay equal quarterly installments. What is the smallest quarterly installment of 2026 estimated tax that avoids an underpayment penalty?

- \$0
  > This lets the NOL offset all of 2026's income. An NOL that arose after 2017 offsets at most 80% of taxable income, so Polar still owes tax on \$100,000.
- [o] \$5,250
  > The NOL deduction is limited to \$400,000, so the 2026 tax is 21% × \$100,000 = \$21,000. That is less than last year's \$30,000, and a quarter of it is \$5,250.
- \$7,500
  > This bases the installments on last year's \$30,000 tax. The required annual payment is the lesser of the current year's tax and last year's, and the current year's is lower.
- \$26,250
  > This leaves out the NOL deduction and pays a quarter of 21% × \$500,000. The NOL deduction reduces the 2026 tax that the installments must cover.

The NOL deduction is limited to 80% × \$500,000 = \$400,000, so Polar's 2026 taxable income is \$100,000 and its tax is 21% × \$100,000 = \$21,000. A corporation that is not large may pay the lesser of 100% of the current year's tax or 100% of last year's tax, if last year was a full year with a positive tax. The lesser amount is \$21,000, or \$5,250 a quarter. The remaining \$200,000 of the NOL carries forward to 2027.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00564">

At the end of 2026, Bear Co. buys 70% of the stock of Polar Inc., an ownership change, when the stock is worth \$4,000,000 and the long-term tax-exempt rate is 3.5%. Polar has \$3,000,000 of NOL carryforwards and a large net unrealized built-in gain, and it expects \$1,000,000 of taxable income in 2027. Which of the following would let Polar use more of its pre-change NOLs in 2027?

- [o] Recognizing a built-in gain on land in 2027
  > Polar has a net unrealized built-in gain, so built-in gain it recognizes within 5 years after the change increases that year's §382 limitation.
- Earning more taxable income in 2027 than it expects
  > The \$140,000 §382 limitation is already far below 80% of Polar's expected income, so more income does not raise the cap on pre-change NOLs.
- Closing when the long-term tax-exempt rate is lower
  > The limitation is the stock's value times the long-term tax-exempt rate, so a lower rate lowers it.
- Increasing the stock's value after Bear Co. buys in
  > The limitation uses the stock's value immediately before the ownership change, so an increase afterward does not raise it.

Polar's annual §382 limitation is \$4,000,000 × 3.5% = \$140,000, which is far less than 80% of its expected \$1,000,000 of income, so the limitation is what caps its use of pre-change NOLs. Because Polar has a net unrealized built-in gain, any built-in gain it recognizes in the 5 years after the change, such as gain on land that had appreciated before the change, increases the limitation for the year recognized. More income, a lower rate, or a value measured after the change does not help.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00565">

Grizzly Inc., a calendar-year C corporation, has a \$70,000 capital loss carryforward from 2021, which it can use through 2026, and no other capital gains or losses. In December 2026, it distributes Kodiak Corp. stock that it has held for 6 years (FMV \$200,000, basis \$120,000) to its sole shareholder, Alex. Grizzly has ample E&P and ample ordinary income. How much federal income tax does Grizzly owe because of the distribution?

- [o] \$2,100
  > Grizzly recognizes an \$80,000 capital gain on the distribution, the carryforward offsets \$70,000 of it, and 21% × \$10,000 is \$2,100.
- \$16,800
  > This taxes the whole \$80,000 gain and leaves out the carryforward. A gain recognized on a distribution of a capital asset is capital gain, which the expiring carryforward can offset.
- \$27,300
  > This subtracts the carryforward from the stock's \$200,000 FMV without first subtracting Grizzly's \$120,000 basis. The corporation's gain is FMV minus basis.
- \$42,000
  > This taxes the stock's full \$200,000 FMV. Grizzly recognizes gain as if it sold the stock, so its \$120,000 basis is subtracted.

A corporation that distributes appreciated property recognizes gain as if it had sold the property: \$200,000 - \$120,000 = \$80,000, a long-term capital gain because the Kodiak stock is a capital asset held for 6 years. The 2021 carryforward, in its last year, offsets \$70,000 of the gain, so Grizzly is taxed on \$10,000, which is \$2,100 at 21%. The distribution also uses a carryforward that would otherwise have expired. Alex has a \$200,000 dividend.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00566">

Bear Co. has \$3,000,000 of apportionable business income and will be taxable in State A and State B, each with 20% of its sales, wherever it builds a plant. State A has an 8% tax and a single sales factor; State B has a 6% tax and an equally weighted three-factor formula. The state with the plant will have 50% of Bear's property and payroll, and State C, which has no income tax, the rest. How much more combined state income tax will Bear pay each year if it builds in State B rather than State A?

- \$0
  > This treats State B like State A, where the plant's location does not matter. State B's three-factor formula counts property and payroll, so building the plant there raises State B's share.
- \$24,000
  > This compares State B's tax with the plant (\$72,000) with State A's tax (\$48,000). The comparison is of combined tax under the two plans, and State A's tax is \$48,000 under both.
- [o] \$60,000
  > Building in State B raises State B's share from 6.67% to 40% while State A's share stays at 20%, so combined tax rises from \$60,000 to \$120,000.
- \$72,000
  > This is State B's whole tax with the plant there. With the plant in State A, State B still taxes its 6.67% share, \$12,000, so the increase is \$60,000.

State A uses a single sales factor, so its share is 20% either way, and its tax is 8% × 20% × \$3,000,000 = \$48,000. State B's share is (20% + 0% + 0%) ÷ 3 = 6.67% with the plant in State A, for a tax of \$12,000, and (20% + 50% + 50%) ÷ 3 = 40% with the plant in State B, for a tax of 6% × 40% × \$3,000,000 = \$72,000. Combined tax is \$60,000 with the plant in State A and \$120,000 with it in State B, a difference of \$60,000 a year. The single sales factor state is the better home for the plant.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00567">

Grizzly Inc., a calendar-year C corporation whose average annual gross receipts are far above the small business threshold, computes its 2026 taxable income as \$180,000 after deducting all \$320,000 of its business interest expense, \$300,000 of bonus depreciation, and \$100,000 of amortization of intangibles. Grizzly has no business interest income, no floor plan financing interest, and no disallowed interest carried forward. What amount of business interest expense can Grizzly deduct for 2026?

- \$150,000
  > This computes adjusted taxable income before interest but after depreciation and amortization, the rule for 2022 through 2024. For tax years beginning after 2024, depreciation and amortization are added back too.
- \$174,000
  > This adds back the depreciation and amortization but not the interest expense itself. Adjusted taxable income is computed before the business interest deduction.
- \$240,000
  > This adds back the interest and the depreciation but leaves out the \$100,000 of amortization, which is also added back.
- [o] \$270,000
  > Adjusted taxable income is \$180,000 + \$320,000 + \$300,000 + \$100,000 = \$900,000, and 30% of it is \$270,000.

Under §163(j), business interest expense is deductible up to business interest income plus 30% of adjusted taxable income. For tax years beginning after 2024, adjusted taxable income is computed without the business interest deduction, depreciation, or amortization: \$180,000 + \$320,000 + \$300,000 + \$100,000 = \$900,000. The limit is 30% × \$900,000 = \$270,000, and the other \$50,000 of interest carries forward indefinitely.

```drawing
id: FIG-TCP-00806
# The limit starts from income before the big deductions
text: A running total: Taxable income, $180,000; interest, plus $320,000; depreciation, plus $300,000; amortization, plus $100,000; adjusted taxable income, $900,000. Grizzly deducts 30% of it, $270,000, and carries $50,000 forward.
bridge h=360 $
- (start) Taxable // income | 180000
- Interest | +320000
- Depreciation | +300000
- Amortization | +100000
- (total) Adjusted taxable // income | 900000
small Grizzly deducts 30% of it, $270,000, and carries $50,000 forward.
[phone]
table | Amount
- Taxable income | $180,000
- Interest | 320,000
- Depreciation | 300,000
- Amortization | 100,000
- (total) Adjusted taxable income | $900,000
small Grizzly deducts 30% of it, $270,000, and carries $50,000 forward.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00568">

Assume that the corporate income tax rate will rise from 21% to 28% on January 1, 2027. Panda Industries plans to give \$100,000 to charity, all in December 2026 or all in January 2027. Its taxable income for the charitable contribution limits is \$3,000,000 in each year, and it has no other contributions or carryovers. How much more federal income tax will Panda save by giving in January 2027 instead of December 2026?

- \$0
  > This looks only at the deduction, which is \$70,000 in either year. The rate rise makes the 2027 deduction worth 7 points more.
- [o] \$4,900
  > Either way Panda deducts \$100,000 less the \$30,000 floor, or \$70,000, and that deduction is worth 7 points more at 28%.
- \$7,000
  > This applies the 7-point difference to the whole \$100,000 gift. The first \$30,000 falls below the 1% floor and is not deducted in either year.
- \$19,600
  > This is the whole saving from the 2027 deduction (28% × \$70,000). The question asks how much more it saves than the 2026 deduction, which saves \$14,700.

The floor is 1% × \$3,000,000 = \$30,000 and the cap is 10% × \$3,000,000 = \$300,000 in each year, so a \$100,000 gift is deductible to the extent of \$70,000 whichever year it is made, and the \$30,000 below the floor is lost because the cap is not exceeded. In 2026 the deduction saves 21% × \$70,000 = \$14,700; in 2027 it saves 28% × \$70,000 = \$19,600. With rates rising, deductions belong in the later year, and waiting saves \$4,900.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00569">

Kodiak Corp. has 200 shares of a single class of stock outstanding. Riley owns 120 shares, with a basis of \$180,000, and an unrelated investor owns the other 80. Kodiak redeems 60 of Riley's shares in exchange for land it has held as an investment, with an FMV of \$240,000 and a basis of \$100,000. Kodiak has ample E&P. What gains do Kodiak and Riley recognize on the redemption, respectively?

- \$0; \$150,000
  > This treats the redemption as tax-free to Kodiak. A corporation that distributes appreciated property, in a redemption or otherwise, recognizes gain as if it had sold the property.
- \$140,000; \$60,000
  > This subtracts the \$180,000 basis of all of Riley's shares. Only the \$90,000 basis of the 60 shares redeemed is recovered; the rest stays with the shares she keeps.
- [o] \$140,000; \$150,000
  > Kodiak recognizes the land's \$140,000 of appreciation. Riley's redemption is substantially disproportionate, so she has an exchange: \$240,000 less the \$90,000 basis of the shares redeemed.
- \$140,000; \$240,000
  > This treats Riley's whole \$240,000 as gain. In an exchange, Riley recovers the basis of the shares redeemed before she has any gain.

Kodiak recognizes gain on the land as if it sold it: \$240,000 - \$100,000 = \$140,000. Riley owned 60% before the redemption and 60 of 140 shares, or 42.9%, after it. That is less than 50% and less than 80% of 60% (48%), so the redemption is substantially disproportionate and an exchange. Her basis in the 60 shares redeemed is \$180,000 × 60/120 = \$90,000, so her capital gain is \$240,000 - \$90,000 = \$150,000, and her basis in the land is its \$240,000 FMV.

```drawing
id: FIG-TCP-00807
# The same land brings a gain to each side
text: Columns. Kodiak's land: $100,000 (Basis), $140,000 (Gain). Riley's 60 shares: $90,000 (Basis), $150,000 (Gain).
columns h=360 $ stacked
- (legend) gray Basis
- (legend) green Gain
- Kodiak's land | 100000 | 140000
- Riley's 60 shares | 90000 | 150000
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00570">

Bear Co. has 100 shares of a single class of stock outstanding. Morgan owns 40 shares, with a basis of \$80,000, and her son, Riley, owns the other 60. Bear redeems all 40 of Morgan's shares for \$200,000 of cash. Morgan resigns as an officer of Bear but stays on its board of directors. Bear's current and accumulated E&P total \$150,000. What amount of capital gain does Morgan recognize on the redemption?

- [o] \$0
  > Because Morgan stays on as a director, she cannot waive family attribution, so the redemption is a dividend of \$150,000 and a \$50,000 return of basis.
- \$50,000
  > This treats the \$50,000 paid beyond E&P as gain. In a distribution, the amount above E&P is first a tax-free return of basis, and Morgan's \$80,000 basis absorbs it.
- \$120,000
  > This treats the redemption as a complete termination. Family attribution can be waived only if Morgan keeps no interest in Bear, not even as a director.
- \$200,000
  > This treats the whole payment as gain. Even in an exchange, Morgan would first recover the \$80,000 basis of her shares.

Under §318, Morgan owns her son's 60 shares, so she still owns 100% of Bear after the redemption. A complete termination would let her waive family attribution, but only if she keeps no interest in the corporation, not even as an officer, director, or employee. Staying on the board rules that out, and with no reduction in her ownership, no other §302(b) test is met. The \$200,000 is a §301 distribution: a \$150,000 dividend to the extent of E&P, then a \$50,000 tax-free return of basis. Morgan has no capital gain, and her unused basis moves to her son's shares.

```drawing
id: FIG-TCP-00808
# Staying on the board keeps her son's shares in the count
text: Questions in order. Did Bear redeem all of Morgan's own shares? If no: Not a termination. Did she give up every role at Bear? (She is still a director). If no: Riley's 60 shares count as hers. At the end: A complete termination. The $200,000 is a $150,000 dividend and a $50,000 return of basis.
fork
- Did Bear redeem all of Morgan's own shares? | No > Not a termination
- Did she give up every role at Bear? ;; She is still a director | No > __Riley's 60 shares count as hers__
- (end) A complete termination
small The $200,000 is a $150,000 dividend and a $50,000 return of basis.
```

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00571">

Bear Co., an accrual-method C corporation, owes its chief financial officer a \$90,000 bonus for services performed in 2026. The amount is fixed on December 31, 2026, and will be paid in January 2029 under a nonqualified deferred compensation plan that meets the Internal Revenue Code's requirements. When can Bear deduct the bonus?

- [o] In 2029, when the officer reports it as income
  > A deduction for nonqualified deferred compensation waits until the year the employee includes the pay in income, which is 2029, the year it is paid.
- In 2026, when the officer performs the services
  > This applies the accrual rules alone. The deduction for deferred compensation is matched to the employee's inclusion, not to when the services are performed.
- In equal parts over 2026 through 2029
  > This spreads the deduction over the deferral period. Deferred compensation is deducted all at once, in the year the employee includes it.
- Never, because the plan is not a qualified plan
  > Nonqualified means the plan does not meet the qualified plan rules. The employer's deduction is deferred, not lost.

Bear's liability is fixed at the end of 2026, but compensation paid under a nonqualified deferred compensation plan is deductible only in the year the employee includes it in income. Under §409A, the officer is taxed when the bonus is paid in 2029, so Bear deducts it in 2029. Had the bonus been paid by March 15, 2027, it would not be deferred compensation, and Bear could have deducted it for 2026.

```drawing
id: FIG-TCP-00809
# The deduction waits for the officer's income
text: A timeline. December 31, 2026: Amount is fixed. March 15, 2027: Last day to pay it and deduct it for 2026. January 2029: Paid, taxed, and deducted.
timeline 2026..2029.5
- 2027 w=420 December 31, 2026 ;; Amount is fixed
- 2027.2 ^ w=520 March 15, 2027 ;; Last day to pay it and deduct it for 2026
- 2029 w=420 __January 2029__ ;; Paid, taxed, and deducted
```

</MultipleChoice>
