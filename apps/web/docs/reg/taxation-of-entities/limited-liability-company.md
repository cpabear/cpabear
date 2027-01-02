---
uid: reg-limited-liability-company
description: "How an LLC is taxed: default classification, elections, and what follows from each choice. Free REG chapter with practice questions."
---

# Limited Liability Company

<Picture name="statehouse" />

A **limited liability company (LLC)** is a business entity created under state law that gives its owners, called **members**, corporate-style protection from the entity's debts. For federal income tax, though, an LLC is not a tax system of its own. It is taxed as a sole proprietorship, a partnership, a C corporation, or an S corporation, depending on how many members it has and what it elects.

The REG blueprint asks candidates to recall these classification options, so this chapter is short: the default rules, the elections, and what each choice means for the rest of the analysis.

## Core legal and tax profile {/* #core-legal-and-tax-profile */}

- **Owners:** Members (one or more).
- **Liability:** Members generally are not personally liable for the LLC's debts.
- **Federal return:** Depends on the tax classification.
- **Tax character:** Disregarded entity, partnership, C corporation, or S corporation.

## Default classification rules {/* #default-classification-rules */}

Under the "check-the-box" regulations, a domestic LLC that makes no election is classified by its number of members:

| Members | Default Classification | Federal Reporting |
|---|---|---|
| One | **Disregarded entity** | On the owner's return (Schedule C, E, or F for an individual owner) |
| Two or more | **Partnership** | Form 1065, with a K-1 for each member |

<Picture name="wall" />

A disregarded entity is ignored only for federal income tax. When the single member is a corporation or a partnership, the LLC's income and deductions go straight onto the owner's own return, as if the LLC were a division of the owner. The LLC still exists under state law, so it keeps its liability protection, and it is treated as a separate entity for some employment and excise taxes.

<RealExample logos="chrysler" title="One company, both default rules">

In 2013, the carmaker Chrysler was an example of both defaults. Chrysler Group LLC had two members at the end of that year: Fiat, with 58.5%, and a trust for retired workers' health care, with 41.5%. So it was taxed as a partnership. Nearly all of the U.S. subsidiaries that it owned alone were LLCs too, and for federal tax they were disregarded, according to its 2013 Form 10-K (the notes on [ownership](https://www.sec.gov/Archives/edgar/data/1513153/000119312514086806/R9.htm) and on [income taxes](https://www.sec.gov/Archives/edgar/data/1513153/000119312514086806/R21.htm)).

```drawing
id: FIG-REG-00236
# Both default rules in one company, in 2013
text: Three stages, from owners to subsidiaries, at the end of 2013. Fiat, with 58.5%, and a health care trust, with 41.5%, owned Chrysler Group LLC. It had two members, so it was taxed as a partnership. It owned LLCs of its own, each with one member, so they were disregarded.
slide: reg/12.9/hook/3
svg w=1800 h=400
<picture name="car-showroom" x="90" y="160" width="180" height="156" /><text x="200" y="82" font-weight="500">Fiat</text><text class="ax" x="200" y="130">58.5%</text>
<picture name="hospital" x="90" y="376" width="180" height="156" /><text x="200" y="298" font-weight="500">Health care trust</text><text class="ax" x="200" y="346">41.5%</text>
<road curve="370 90 520 90 540 130 700 130" class="green" />
<road curve="550 296 640 296 600 190 700 190" class="green" />
<picture name="new-sedan" x="870" y="220" width="260" height="200" /><text x="870" y="278" text-anchor="middle" font-weight="500">Chrysler Group LLC</text><text class="ax" x="870" y="326" text-anchor="middle">Two members</text><text x="870" y="380" text-anchor="middle">A partnership</text>
<road y="150" from="1030" to="1380" class="green" />
<picture name="factory" x="1540" y="220" width="240" height="200" /><text x="1540" y="278" text-anchor="middle" font-weight="500">LLCs that it owned alone</text><text class="ax" x="1540" y="326" text-anchor="middle">One member each</text><text x="1540" y="380" text-anchor="middle">Disregarded</text>
[phone]
tree
- Fiat, 58.5%, and a trust, 41.5%
  - Chrysler Group LLC ;; Two members: a partnership
    - LLCs that it owned alone ;; One member each: disregarded
```

</RealExample>

<MultipleChoice id="MCQ-REG-00729">

Bear Co., a calendar-year C corporation, forms Cub Logistics LLC, a domestic LLC, with Bear as its only member. Cub never files Form 8832 or Form 2553, and in its first year it earns \$200,000 of net income from trucking services. How is Cub's income reported for federal income tax purposes?

- [o] On Bear's own Form 1120
  > A single-member LLC that makes no election is disregarded, so its income is reported on its owner's return. Its owner is a corporation, so the income goes on Bear's Form 1120.
- On Schedule C of a Form 1040
  > Schedule C is where a disregarded LLC's income goes when its single owner is an individual. Cub's owner is a corporation.
- On a Form 1065 filed by Cub
  > Partnership treatment is the default for an LLC with two or more members. Cub has only one.
- On a separate Form 1120 filed by Cub
  > A corporate owner does not make the LLC a corporation. Cub would be taxed as a corporation only if it elected to be on Form 8832; with a C corporation as its only member, it could not elect S status on Form 2553.

Classification depends on the number of members, not on who they are. A domestic LLC with one member that makes no election is a disregarded entity, so its activity is reported on the owner's return as if the owner had earned it directly. Because Bear is a C corporation, the \$200,000 is part of Bear's own taxable income on its Form 1120, and Cub files no income tax return of its own.

</MultipleChoice>

### When the number of members changes {/* #when-the-number-of-members-changes */}

Because the default classification turns on the number of members, it changes by itself when that number changes. A single-member LLC that admits a second member becomes a partnership on that date, and an LLC taxed as a partnership becomes a disregarded entity when it is left with one member. No election or form is needed.

<Picture name="handover" />

How the new member comes in decides whether anyone is taxed on the change. If the new member contributes cash or property to the LLC, the original owner is treated as contributing all of the LLC's assets to a new partnership, and the new member as contributing the cash or property, so neither generally recognizes gain or loss. If the new member instead buys part of the owner's interest, the owner is treated as selling that share of each LLC asset, a taxable sale, before both contribute their shares to the partnership.

```drawing
id: FIG-REG-00237
# Who gets the new member's money?
text: Two ways to join an LLC that had one owner. If the money goes into the LLC, both are treated as contributing to a new partnership, with no gain or loss. If it goes to the original owner, the owner is treated as selling a share of each asset, which is taxable.
slide: reg/12.9/two/5
buckets h=200
- ![shop] The LLC
  - Both contribute to a new partnership
  - __No gain or loss__
- ![owner] The original owner
  - The owner sells a share of each asset
  - __=yellow A taxable sale__
```

The two ways leave different amounts behind, even when the new member ends up with the same share. Kate is the only member of Panda Chairs LLC, whose assets are worth \$300,000 and have a \$120,000 basis. Dan comes in for 20%. He can put \$75,000 into the LLC, which makes it worth \$375,000, or he can pay Kate \$60,000 for 20% of what she owns:

| | Dan pays the LLC | Dan pays Kate |
|---|---:|---:|
| Kate's amount realized | \$0 | \$60,000 |
| Basis of what she sold (20% × \$120,000) | 0 | (24,000) |
| **Kate's gain** | **\$0** | **\$36,000** |
| Kate's outside basis | 120,000 | 96,000 |
| Dan's outside basis | 75,000 | 60,000 |

The character of Kate's \$36,000 depends on the assets, because she is treated as selling a share of each one rather than an interest in a partnership. The reverse is different. When an LLC taxed as a partnership drops to one member because one member buys out the other, the seller is treated as selling a partnership interest and may have a gain or a loss on it.

Elected classification works differently. An LLC that has elected to be taxed as a corporation stays a corporation however many members it has, so a corporate LLC that drops to one member does not become disregarded.

> **Example:** Cub Logistics LLC, owned by Bear Co. alone, is disregarded. On July 1, 2026, Polar Inc. contributes \$300,000 of cash to Cub for a 40% interest. From July 1, Cub is a partnership and files Form 1065 for the rest of 2026, while its results before July 1 stay on Bear's Form 1120. Neither Bear nor Polar recognizes gain on the change.

```drawing
id: FIG-REG-00238
# Cub changes in the middle of its year
text: A timeline of 2026. Through June 30, Cub's results go on Bear's Form 1120. Polar joins on July 1, and from then on Cub files its own Form 1065.
slide: reg/12.9/two/2
timeline 0..12 pad=0
- year gray 0..12 2026
- 6 w=300 July 1 ;; Polar joins
- span gray 0..6 On Bear's Form 1120
- span green 6..12 On Cub's Form 1065
```

<MultipleChoice id="MCQ-REG-00730">

Taylor is the only member of Cub Catering LLC, a domestic LLC that has never filed Form 8832 or Form 2553. On April 1, 2026, Riley contributes \$50,000 of cash to Cub Catering for a 25% interest, and Taylor keeps the other 75%. How is Cub Catering's 2026 income reported?

- [o] On Taylor's Schedule C through March 31, then on a Form 1065
  > Cub Catering becomes a partnership on April 1, when it gains a second member. Its results before then belong to Taylor as the owner of a disregarded entity, and its results from April 1 go on its first Form 1065.
- On Taylor's Schedule C for all of 2026, as Taylor still owns 75%
  > Default classification depends on the number of members, not on how much the largest member owns. With two members, Cub Catering is a partnership.
- On Taylor's Schedule C for all of 2026, as no Form 8832 was filed
  > No election is needed. A change in the number of members changes the default classification automatically, without Form 8832.
- On a Form 1065 for all of 2026, as it has two members at year-end
  > Classification changes on the date the second member joins, not for the whole year. Before April 1, Cub Catering was disregarded.

A domestic LLC's default classification follows its number of members, and it changes when that number changes. Cub Catering was disregarded until April 1, so its income through March 31 is reported on Taylor's Schedule C. From April 1 it is a partnership and files Form 1065, with K-1s for Taylor and Riley. Because Riley contributed cash to the LLC rather than buying part of Taylor's interest, Taylor is treated as contributing the LLC's assets to the new partnership, and neither member recognizes gain.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00731">

Kodiak Holdings LLC, a domestic LLC formed in 2020 with three members, elected on Form 8832 to be taxed as a C corporation effective January 1, 2024. On June 1, 2026, two members sell their entire interests to the third, who becomes the only member. Which of the following describes Kodiak Holdings' classification after the sale?

- It becomes a disregarded entity on June 1.
  > Only a default classification follows the number of members. An LLC that has elected to be taxed as a corporation keeps that classification when it drops to one member.
- [o] It remains a C corporation and files Form 1120.
  > An elected corporate classification is not affected by a change in the number of members, so Kodiak Holdings stays a C corporation.
- It must file Form 8832 to stay a C corporation.
  > No new filing is needed. The earlier election stays in effect after the change in membership.
- It becomes an S corporation with one shareholder.
  > S status requires a Form 2553 election. Having one shareholder does not by itself make a corporation an S corporation.

Default classification depends on the number of members, but elected classification does not. Kodiak Holdings elected to be taxed as a C corporation, and an LLC classified as a corporation stays one however many members it has, so it continues to file Form 1120 after June 1. To become a disregarded entity, it would have to elect that status on Form 8832, which the 60-month rule generally bars until January 1, 2029.

```drawing
id: FIG-REG-01024
# The election outlasts two of the members
text: A timeline. 2020: Three members. January 1, 2024: The election. June 1, 2026: Down to one member. January 1, 2029: Soonest another election can start. A period: Partnership. A period: C corporation.
timeline 2020..2029.6
- 2020 w=300 2020 ;; Three members
- 2024 w=340 January 1, 2024 ;; The election
- 2026.4 ^ w=460 June 1, 2026 ;; Down to one member
- 2029 w=480 January 1, 2029 ;; Soonest another election can start
- span gray 2020..2024 Partnership
- span green 2024..2029 C corporation
```

</MultipleChoice>

## Elections {/* #elections */}

<Picture name="form" />

An LLC that wants a different result can elect it:

- **Corporate classification.** The LLC files **Form 8832** to be taxed as a C corporation. It then files Form 1120 and pays corporate tax, and its members are shareholders for tax purposes.
- **S corporation status.** An LLC that meets the S corporation requirements (domestic, no more than 100 eligible shareholders, one class of stock) can file **Form 2553**. Filing Form 2553 is treated as also electing corporate classification, so no separate Form 8832 is needed.

Together with the defaults, that gives a domestic LLC four ways to be taxed.

```drawing
id: FIG-REG-00239
# What an LLC files decides how it is taxed
text: A tree for a domestic LLC. With no election, one member makes it disregarded, on the owner's return, and two or more make it a partnership, with Form 1065. Form 8832 makes it a C corporation, with Form 1120. Form 2553 makes it an S corporation, with Form 1120-S.
slide: reg/12.9/elect
tree
- A domestic LLC
  - No election
    - One member ;; Disregarded: the owner's return
    - Two or more ;; Partnership: Form 1065
  - Files Form 8832
    - C corporation ;; Form 1120
  - Files Form 2553
    - S corporation ;; Form 1120-S
[phone]
table The LLC files | It is taxed as
- Nothing, with one member | Disregarded
- Nothing, with two or more | Partnership
- Form 8832 | C corporation
- Form 2553 | S corporation
```

After an LLC changes its classification by election, it generally cannot change again for 60 months. An election that takes effect on the date the LLC is formed is not a change, so it does not start the 60 months. Neither does a change that comes only from a new number of members, because no one elected it. The 60 months run from the date the election takes effect, not from the date the members change their minds, and the IRS can allow a change sooner if more than half of the LLC belongs to new owners.

> **Example:** Cub Entertainment LLC has two members and makes no election, so it files Form 1065 as a partnership. After a few profitable years, it files Form 2553 to be taxed as an S corporation. From then on it files Form 1120-S, and a member who works in the business must be paid reasonable W-2 compensation.

<MultipleChoice id="MCQ-REG-00732">

Grizzly Design LLC is a domestic LLC with one member, an individual who is a U.S. citizen. It has never filed Form 8832. Early in the current year, it filed a timely Form 2553, and it meets every S corporation requirement. Which of the following returns should Grizzly Design file for the current year?

- Schedule C of the member's Form 1040
  > A single-member LLC is disregarded and reported on its owner's return only by default. The valid Form 2553 overrides the default.
- Form 1065
  > Form 1065 is the default return for an LLC with two or more members. Grizzly Design has one member and has elected S status.
- Form 1120
  > An LLC files Form 1120 when it elects to be taxed as a C corporation. Filing Form 2553 is treated as electing corporate classification and S status together, so the LLC is an S corporation, not a C corporation.
- [o] Form 1120-S
  > An eligible LLC that files a timely Form 2553 is taxed as an S corporation. It needs no separate Form 8832, because the S election is treated as also electing corporate classification.

By default, a single-member LLC is a disregarded entity reported on its owner's return. An LLC can change that by election: Form 8832 to be taxed as a C corporation, or Form 2553 to be taxed as an S corporation, which is treated as electing corporate classification at the same time. Grizzly Design filed a timely Form 2553 and meets the S corporation requirements, so it files Form 1120-S, and its member reports the K-1 items on his or her own return.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00733">

Polar Ventures LLC, formed in 2019 with three members and taxed as a partnership by default, elected on Form 8832 to be taxed as a C corporation effective January 1, 2025. In 2027, with no change in ownership and no request to the IRS to change sooner, the members want partnership status again. Which of the following describes when Polar Ventures can change its classification?

- It can elect partnership status for 2028 by filing a new Form 8832.
  > This ignores the 60-month rule. After an LLC changes its classification by election, it generally cannot change again for 60 months.
- [o] It cannot elect a new classification effective before January 1, 2030.
  > The 60 months run from January 1, 2025, the effective date of the election to be taxed as a C corporation, so the earliest effective date for a new election is January 1, 2030.
- It cannot elect a new classification effective before January 1, 2032.
  > This counts 60 months from 2027, when the members decided to change. The 60 months run from the effective date of the earlier election.
- It can never be taxed as a partnership again, because the election is permanent.
  > A classification election is not permanent. The 60-month rule only delays the next change.

An LLC that changes its classification by election generally cannot change it again for 60 months after the election takes effect. Polar Ventures' election to be taxed as a C corporation took effect on January 1, 2025, so it may not elect another classification effective before January 1, 2030. Until then it files Form 1120 and pays corporate tax.

</MultipleChoice>

### LLCs that cannot elect S status {/* #llcs-that-cannot-elect-s-status */}

An LLC can elect S status only if it could qualify as an S corporation, and two features common in LLCs can stand in the way.

The first is its members. Each member is treated as a shareholder, and every shareholder must be eligible: individuals who are U.S. citizens or residents, estates, certain trusts, and certain tax-exempt organizations. An LLC with a member that is a corporation, a partnership (including an LLC taxed as one), or a nonresident alien cannot elect S status.

<Picture name="contract" />

The second is its operating agreement. An S corporation may have only one class of stock, so every member's interest must carry identical rights to distributions and liquidation proceeds. Operating agreements written for partnership taxation often give one member a preferred return, special allocations, or liquidation rights based on capital accounts, and provisions like these can create a second class of stock. An LLC planning an S election usually amends its agreement first so that distributions follow ownership. Differences in voting or management rights alone are allowed.

An LLC that elects S status and later admits an ineligible member loses its S election on that date. Its election of corporate classification stays in effect, so from then on it is taxed as a C corporation, not as a partnership.

<MultipleChoice id="MCQ-REG-00734">

Four domestic LLCs each have fewer than 100 members, and none of them has filed Form 8832. Which of the following may elect S corporation status by filing Form 2553?

- An LLC whose members are Bear Co. and two U.S. citizens
  > Bear Co. is a corporation, and a corporation is not an eligible shareholder, so this LLC cannot be an S corporation.
- An LLC whose operating agreement gives one member a preferred return
  > A preferred return gives one member different rights to distributions, which creates a second class of stock. An S corporation may have only one.
- An LLC whose members include a nonresident alien individual
  > A nonresident alien is not an eligible shareholder, so an LLC with one as a member cannot elect S status.
- [o] An LLC whose members are U.S. citizens with different voting rights
  > U.S. citizens are eligible shareholders, and differences in voting rights alone do not create a second class of stock.

An LLC that elects S status must meet every S corporation requirement, with its members treated as shareholders. Every member must be an eligible shareholder, which rules out a corporation such as Bear Co. and a nonresident alien, and the members' interests must carry identical rights to distributions and liquidation proceeds, which a preferred return for one member violates. Different voting rights are allowed, so the LLC owned by U.S. citizens with different voting rights may elect S status.

</MultipleChoice>

### Tax effect of changing classification {/* #tax-effect-of-changing-classification */}

An election to change classification is more than new paperwork. The regulations treat the LLC as carrying out a set of transactions on the day the election takes effect, and those deemed transactions decide whether anyone is taxed:

| Change | Deemed transactions | Usual result |
|---|---|---|
| Partnership to corporation | The partnership contributes all its assets and liabilities to the corporation for stock, then distributes the stock to its members in liquidation | Generally tax free (§351 and partnership liquidation rules) |
| Disregarded entity to corporation | The owner contributes all of the LLC's assets and liabilities to the corporation for stock | Generally tax free (§351) |
| Corporation to partnership | The corporation distributes all its assets and liabilities to its members in complete liquidation, and they contribute them to a new partnership | Taxable liquidation |
| Corporation to disregarded entity | The corporation distributes all its assets and liabilities to its single member in complete liquidation | Taxable liquidation if the member is an individual |

<Picture name="llc-tax-hat-swap" />

Moving into corporate status is usually tax free, because the members control the corporation they are treated as forming. Moving out is expensive. In a complete liquidation, the corporation recognizes gain as if it had sold its assets at fair market value, and the members recognize gain or loss on their interests, so the appreciation is taxed twice.

> **Example:** Polar Ventures LLC, taxed as a C corporation, elects to be taxed as a partnership effective January 1, 2030. Its assets have a fair market value of \$900,000 and an adjusted basis of \$600,000. Polar Ventures is treated as liquidating, so it recognizes \$300,000 of gain on its final Form 1120, and each member recognizes gain or loss equal to the value received less the basis of his or her interest. The members' deemed contribution of the assets to the new partnership is tax free.

The basis that the members bring in follows them. Say that Panda Chairs LLC, a partnership in which Kate's outside basis is \$120,000 and Dan's is \$75,000, elects to be a C corporation. Neither recognizes gain, and their stock takes the same \$195,000 of basis. One thing can make the move in taxable: if the debts that the corporation takes over are more than the basis of the assets, the excess is gain, as in any §351 exchange.

Years later, Panda Chairs elects to be a partnership again, when its assets are worth \$700,000 and have a \$200,000 basis. Now both levels are taxed:

1. **The corporation.** Its gain is \$700,000 - \$200,000 = \$500,000, and its tax is \$500,000 × 21% = **\$105,000**.
2. **The members.** They are treated as receiving \$700,000 - \$105,000 = \$595,000 for stock with a basis of \$195,000, so together they have **\$400,000** of gain.

Nobody bought anything, so no money came in to pay either tax. What the members get for it is a new basis: the assets go into the new partnership with a basis of \$700,000.

```drawing
id: FIG-REG-01403
# The same growth is taxed at both levels
text: Two bars. The corporation's assets are worth $700,000: $200,000 is their basis, and $500,000 is gain taxed to the corporation. After its tax, $595,000 is left for the members: $195,000 is the basis of their stock, and $400,000 is gain taxed to them.
slide: reg/12.12/out/3
stack max=700000 The corporation's assets: $700,000
- gray 200000 $200,000 ;; Their basis
- green 500000 $500,000 ;; Gain, taxed to the corporation
stack max=700000 Left for the members: $595,000
- gray 195000 $195,000 ;; Basis of their stock
- green 400000 $400,000 ;; Gain, taxed again
```

An LLC with one member is treated the same way when that member is an individual. When the one member is a corporation, the LLC is its subsidiary, and closing a subsidiary into its parent is generally tax free to both.

<MultipleChoice id="MCQ-REG-00735">

Which of the following changes in classification is generally a taxable event for the LLC and its members?

- A two-member LLC taxed as a partnership elects C corporation status
  > The partnership is treated as contributing its assets to a corporation for stock and distributing the stock to its members, which is generally tax free under §351 and partnership liquidation rules.
- A single-member LLC owned by an individual elects C corporation status
  > The owner is treated as contributing the LLC's assets to a corporation for all of its stock, which is generally tax free under §351.
- [o] A two-member LLC taxed as a C corporation elects partnership status
  > The corporation is treated as distributing all of its assets to its members in complete liquidation, which is taxable to both the corporation and the members.
- A two-member LLC taxed as a partnership files Form 2553 for S status
  > Filing Form 2553 is treated as electing corporate classification, so the deemed transactions are the tax-free ones for a partnership that becomes a corporation.

The regulations treat a classification election as a set of deemed transactions. Becoming a corporation is treated as a contribution of assets for stock, generally tax free under §351 because the owners control the corporation, followed, for a partnership, by a tax-free liquidating distribution of the stock. Leaving corporate status is treated as a complete liquidation: the corporation recognizes gain as if it had sold its assets at fair market value, and the members recognize gain or loss on their interests. That is why an LLC taxed as a C corporation that elects partnership status generally pays tax on the change.

```drawing
id: FIG-REG-01025
# Becoming a corporation is tax free, and leaving is not
text: Becoming a corporation: Assets go in for stock; The owners control it; No gain or loss. Leaving corporate status: Treated as a liquidation; The corporation is taxed on its gain; The members are taxed on theirs.
buckets
- Becoming a corporation
  - Assets go in for stock
  - The owners control it
  - No gain or loss
- Leaving corporate status
  - Treated as a liquidation
  - The corporation is taxed on its gain
  - __=yellow The members are taxed on theirs__
```

</MultipleChoice>

## Why LLCs are popular {/* #why-llcs-are-popular */}

LLCs combine **limited liability**, which a partnership's general partners lack, with **tax flexibility**: the default pass-through treatment of a partnership or sole proprietorship, plus the option to elect corporate or S corporation status later. That combination makes LLCs common for closely held businesses, real estate ventures, and professional practices.

## How classification drives the analysis {/* #how-classification-drives-the-analysis */}

<Picture name="sorter" />

Always identify how the LLC is taxed before analyzing basis, distributions, or owner compensation.

- **Disregarded entity:** use the sole proprietorship rules. The owner pays self-employment tax on net profit.
- **Partnership:** use the partnership rules for basis (including shares of LLC debt), distributions, and guaranteed payments. A member who works in the business is not an employee; payments for services are guaranteed payments, generally subject to self-employment tax.
- **C corporation:** use the corporate rules, including double taxation of distributed profits.
- **S corporation:** use the S corporation rules. Member-employees receive W-2 wages subject to payroll taxes, and their share of the remaining income is not self-employment income.

> **Example:** Two members each contribute \$30,000 to an LLC, which borrows \$80,000 from a bank that neither member guarantees. Taxed as a partnership, the LLC's debt is nonrecourse to the members and is shared between them, so each member's outside basis is \$30,000 + \$40,000 = \$70,000. Taxed as an S corporation, the same LLC gives each member a stock basis of only \$30,000, because entity-level debt never adds to a shareholder's basis.

```drawing
id: FIG-REG-00240
# The loan adds to basis only in a partnership
text: Two columns for one member's basis. Taxed as a partnership, it is $70,000: $30,000 of cash and $40,000, half of the LLC's loan. Taxed as an S corporation, it is only the $30,000 of cash.
slide: reg/12.9/owners/4
columns h=360 $ stacked
- (legend) gray Cash contributed
- (legend) green Half of the LLC's loan
- Taxed as a // partnership | 30000 | 40000
- Taxed as an // S corporation | 30000
```

<MultipleChoice id="MCQ-REG-00736">

Kodiak Ventures LLC, owned equally by Jamie and Sarah, filed a timely Form 2553, effective from its formation on January 1, 2026, and meets every S corporation requirement. Each member contributed \$30,000 of cash. In 2026, the LLC borrowed \$80,000 from a bank, which neither member guaranteed, reported a \$10,000 ordinary loss, and made no distributions. What is Jamie's basis in her LLC interest at December 31, 2026?

- \$20,000
  > This charges Jamie with the LLC's entire \$10,000 loss. Each shareholder takes a pro rata share, so Jamie's share is \$5,000.
- [o] \$25,000
  > The LLC is taxed as an S corporation, so Jamie's basis is her \$30,000 contribution less her \$5,000 share of the loss. Entity-level debt is not part of a shareholder's basis.
- \$30,000
  > This leaves out Jamie's share of the loss. A shareholder's stock basis is reduced by her pro rata share of the corporation's losses.
- \$65,000
  > This adds half of the bank loan, the rule for an LLC taxed as a partnership. Under S corporation rules, debt of the entity never adds to a shareholder's basis.

Find the classification first. Kodiak Ventures elected S status, so it is analyzed as an S corporation, and each member's basis is stock basis: \$30,000 contributed, less a 50% share of the \$10,000 loss, or \$25,000. The bank loan does not count, because an S corporation shareholder gets debt basis only for loans the shareholder makes to the corporation, not for the entity's own borrowing. Had the LLC kept its default partnership status, Jamie's basis would have been \$30,000 + \$40,000 - \$5,000 = \$65,000.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00737">

Morgan is the sole member of Honey Consulting LLC, a domestic LLC. In 2026, the LLC's net profit is \$90,000 before any payment to Morgan, and Morgan withdraws \$40,000 of cash during the year. What amounts of the LLC's income are self-employment income to Morgan, before the 92.35% adjustment, if the LLC keeps its default classification, and if it instead has a valid S election and pays Morgan \$50,000 of reasonable W-2 wages, respectively?

- \$0; \$0
  > This treats the owner of a disregarded LLC as an investor because the LLC gives limited liability. A disregarded LLC is analyzed under the sole proprietorship rules, so its net profit is self-employment income.
- \$40,000; \$0
  > This counts only the cash Morgan withdraws. A sole proprietor's self-employment income is the business's net profit, whether or not it is withdrawn.
- [o] \$90,000; \$0
  > By default the LLC is disregarded, and Morgan pays self-employment tax on its whole \$90,000 net profit. As an S corporation, it pays him wages subject to payroll taxes, and his share of the rest is not self-employment income.
- \$90,000; \$40,000
  > This treats the S corporation's income beyond Morgan's wages as self-employment income. A shareholder's share of S corporation income is not self-employment income.

Identify the classification first. With no election, a single-member LLC is a disregarded entity, so Morgan reports the business on Schedule C and all \$90,000 of net profit is self-employment income; the \$40,000 he withdraws does not matter. With a valid S election, Morgan is an employee: his \$50,000 of wages are subject to payroll taxes rather than self-employment tax, and the remaining income passes through to him on a K-1 as income that is not self-employment income.

```drawing
id: FIG-REG-01026
# What an S election does to the same $90,000
text: Bars to compare. No election: the business is Morgan's own: $90,000 (all of it is self-employment income). S election: Morgan is also an employee: $50,000 (wages, with payroll taxes) and The rest (on a K-1, with neither tax).
stack max=90000 No election: the business is Morgan's own
- green 90000 $90,000 ;; All of it is self-employment income
stack max=90000 S election: Morgan is also an employee
- gray 50000 $50,000 ;; Wages, with payroll taxes
- (hatch) 40000 The rest ;; On a K-1, with neither tax
```

</MultipleChoice>

## Advantages and disadvantages {/* #advantages-and-disadvantages */}

| Topic | LLC |
| --- | --- |
| Liability protection | Generally strong |
| Tax flexibility | Very high |
| Administrative burden | Usually lower than a corporation |
| Investor preferences | Some institutional investors prefer corporations |
| Exam complexity | Must identify the tax classification first |

## REG quick hits {/* #reg-quick-hits */}

- An LLC is a **legal form**, not a federal tax regime.
- One member: disregarded by default. Two or more: partnership by default.
- Form 8832 elects corporate classification; Form 2553 elects S status (and is treated as electing corporate classification too).
- A classification change by election generally cannot be changed again for 60 months.
- Analyze the LLC under the rules for its classification.

## Bottom line {/* #bottom-line */}

An LLC is often the most flexible choice for a closely held business. The exam trap is assuming every LLC is taxed the same way. Find the classification first, and the rest of the question follows the rules for that classification.

## Summary {/* #summary */}

| Classification | How Obtained | Federal Return | Owner Pay & Entity Debt in Basis |
|---|---|---|---|
| **Disregarded entity** | Default for 1 member | Owner's return (Schedule C, E, or F for individuals; Form 1120 for C corp owner) | Not W-2 wages; individual pays SE tax on net profit; still separate for employment/excise taxes and state-law liability |
| **Partnership** | Default for 2+ members | **Form 1065** (Schedules K-1) | Guaranteed payments (not W-2); members include shares of LLC debt in outside basis |
| **C corporation** | Elect on **Form 8832** | **Form 1120** | W-2 wages for working members; double taxation on dividends; no debt in stock basis |
| **S corporation** | Elect on **Form 2553** (no separate Form 8832 needed; must meet S eligibility and 1-class-of-stock rules) | **Form 1120-S** (Schedules K-1) | Reasonable W-2 wages for working members; flow-through income not SE income; entity debt adds \$0 to basis |
| **Member count changes** | Default classification switches automatically on the date count changes | Short-period split on change date | Contribution to LLC = generally tax free; purchase from original owner = taxable asset sale; elected corporate status never reverts automatically |
| **Changing elections** | **60-month lock-in** after an elective change (initial formation election excluded) | Deemed transactions apply | Into corporation = generally tax free (§351); out of corporation = taxable complete liquidation (double tax) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00738">

Grizzly Inc., a C corporation, is the only member of Grizzly Freight LLC, a domestic LLC that has never filed Form 8832 or Form 2553. Grizzly Freight has 20 employees and its own employer identification number. Which of the following is true of Grizzly Freight for federal tax purposes?

- [o] It is the employer for its employees' payroll taxes.
  > A disregarded entity is treated as a separate entity for employment taxes, so Grizzly Freight reports and pays payroll taxes on its employees under its own name and number.
- It files its own Form 1120 and pays corporate tax.
  > A single-member LLC is taxed as a corporation only if it elects to be. With a C corporation as its only member, Grizzly Freight could elect only on Form 8832, not Form 2553, and it has made no election, so it is disregarded for income tax.
- It files Form 1065 and gives Grizzly Inc. a K-1.
  > Partnership treatment is the default only for an LLC with two or more members. Grizzly Freight has one.
- It is ignored for every federal tax, including payroll taxes.
  > A disregarded entity is ignored for federal income tax, but it is treated as a separate entity for some employment and excise taxes.

With one member and no election, Grizzly Freight is a disregarded entity: it files no income tax return, and its income and deductions go on Grizzly Inc.'s Form 1120. For employment taxes, though, it is treated as a separate entity, so it is the employer of its 20 workers and reports their payroll taxes under its own employer identification number. Under state law it also keeps its liability protection.

```drawing
id: FIG-REG-01027
# Disregarded for income tax, and for nothing else here
text: Income tax: On Grizzly Inc.'s Form 1120. Payroll taxes: Its own, as the employer. State law: A company of its own.
cards h=200
- ![tax-return] Income tax ;; On Grizzly Inc.'s Form 1120
- ![pay-stubs] Payroll taxes ;; __Its own, as the employer__
- ![shield] State law ;; A company of its own
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00739">

Panda Studio LLC, a domestic LLC owned equally by Jamie and Sarah, filed a timely Form 2553 effective January 1, 2025, and qualified as an S corporation. On September 1, 2026, it admits Grizzly Partners, a general partnership, as a third member. How is Panda Studio taxed beginning September 1, 2026?

- As a partnership, its default classification as an LLC
  > Losing S status does not undo the election of corporate classification that the Form 2553 made at the same time. The LLC stays a corporation and does not return to its default classification.
- [o] As a C corporation, because its S election has ended
  > A partnership is not an eligible shareholder, so the S election terminates on September 1, and the LLC remains a corporation.
- As an S corporation, because it has only three owners
  > The 100-shareholder limit is met, but every shareholder must also be eligible, and a partnership is not.
- As an S corporation until December 31, then a C corporation
  > A termination caused by an ineligible shareholder takes effect on the date of the event, not at the end of the year.

Filing Form 2553 made Panda Studio both a corporation and an S corporation. When it admits a partnership, an ineligible shareholder, the S election terminates on that date, September 1, 2026. Its election of corporate classification remains in effect, so from September 1 it is a C corporation. Its 2026 tax year is split into an S short year ending August 31 and a C short year beginning September 1.

```drawing
id: FIG-REG-01028
# The S election ends, and the corporation goes on
text: A timeline. January 1, 2025: Form 2553 takes effect. September 1, 2026: A partnership joins. A period: S corporation. A period: C corporation.
timeline 0..27
- 0 w=440 January 1, 2025 ;; Form 2553 takes effect
- 20 w=420 September 1, 2026 ;; A partnership joins
- span green 0..20 S corporation
- span gray 20..27 C corporation
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00740">

Polar Ventures LLC, which has three members, elected on Form 8832 to be taxed as a C corporation. For 2026, it has \$100,000 of taxable income, pays federal income tax at 21%, and distributes all of its after-tax income to its members as qualified dividends, which are taxed to them at 15%. What is the total federal income tax that Polar Ventures and its members pay on the \$100,000 of income?

- \$11,850
  > This counts only the members' tax on the dividends. A C corporation also pays tax on its income before it distributes anything.
- \$21,000
  > This counts only the corporate tax. The members are taxed again when the after-tax income is distributed to them as dividends.
- [o] \$32,850
  > The corporation pays 21% × \$100,000 = \$21,000, and the members pay 15% on the \$79,000 they receive, \$11,850.
- \$36,000
  > This taxes dividends of the full \$100,000. The members receive only what is left after the \$21,000 of corporate tax, \$79,000.

Because Polar Ventures elected to be taxed as a C corporation, it pays tax at the entity level: 21% × \$100,000 = \$21,000. The \$79,000 left is distributed as dividends, and the members pay 15% × \$79,000 = \$11,850, for a total of \$32,850. Had the LLC kept its default partnership classification, the \$100,000 would have passed through and been taxed once, on the members' own returns.

```drawing
id: FIG-REG-01029
# One income, taxed two times
text: A bar. The LLC's income: $100,000: $21,000 (the LLC's tax), $11,850 (members' tax) and $67,150 (kept). The members pay 15% of the $79,000 that the LLC has left.
stack max=100000 The LLC's income: $100,000
- green 21000 $21,000 ;; The LLC's tax
- dark 11850 $11,850 ;; Members' // tax
- gray 67150 $67,150 ;; Kept
small The members pay 15% of the $79,000 that the LLC has left.
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00741">

Grizzly Outfitters LLC is a domestic LLC with two members, Sarah and Pat, and it has never filed Form 8832 or Form 2553. In 2026 it pays Sarah \$50,000 for managing the business full time, an amount set without regard to its income. How should Grizzly Outfitters report the \$50,000?

- As W-2 wages, with income tax and FICA withheld
  > Wages are the rule for a member who works for an LLC taxed as an S or C corporation. A member who works for an LLC taxed as a partnership is a partner, not an employee.
- As a distribution that reduces Sarah's basis
  > A distribution is a withdrawal of profits and is not deductible. A payment for services fixed without regard to income is compensation, so it is a guaranteed payment.
- As a dividend paid out of its earnings and profits
  > Dividends come from corporations. With two members and no election, Grizzly Outfitters is taxed as a partnership.
- [o] As a guaranteed payment deducted from its income
  > With two members and no election, the LLC is a partnership, and a payment to a member for services, set without regard to income, is a guaranteed payment.

Identify the classification first: a domestic LLC with two members and no election is taxed as a partnership, so the partnership rules apply. A member who works in the business is not an employee, and a fixed payment for services is a guaranteed payment. Grizzly Outfitters deducts the \$50,000 in computing ordinary business income and reports it on Sarah's K-1, and Sarah reports it as ordinary income, generally subject to self-employment tax.

</MultipleChoice>
