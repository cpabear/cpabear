---
uid: tcp-tax-planning-for-partnerships
description: "Partnership planning: built-in gain property, payments to partners, and selling an interest. Free TCP chapter with practice questions."
---

# Tax Planning for Partnerships

<Picture name="partners" />

Partnerships are the most flexible entity in the Code. Partners can contribute property tax-free with no control test, divide income by agreement, and take most distributions without tax. That flexibility is also what makes planning necessary, because the same transaction can be taxed very differently depending on how it is structured. The TCP blueprint asks you to compute the tax result of contributing appreciated or depreciated property, of guaranteed payments and nonliquidating distributions, and of a proposed sale of a partnership interest. This chapter builds on the rules in [Partnerships](../entity-tax-compliance/partnerships.md) and takes those three areas in turn, then compares the alternatives side by side.

The One Big Beautiful Bill Act (OBBBA, P.L. 119-21, signed July 4, 2025) left the partnership contribution, allocation, and distribution rules unchanged. Its one partnership change makes the disguised payment rule of §707(a)(2) apply without waiting for regulations, for services performed and property transferred after July 4, 2025.

---

## Contributing Appreciated or Depreciated Property {/* #contributing-appreciated-or-depreciated-property */}

### Appreciated Property and §704(c) {/* #appreciated-property-and-704c */}

<Picture name="partnership-basis-stepup" />

A contribution of appreciated property is tax-free under §721, and the partnership takes the partner's basis. The gain is deferred, not forgiven. **Section 704(c)** requires the partnership to allocate the **built-in gain**, the excess of FMV over basis at contribution, back to the contributing partner when the property is sold. Only appreciation after the contribution is shared under the partnership agreement.

> **Example:** Jordan contributes land (FMV \$300,000, adjusted basis \$100,000) to Kodiak Partners for a 50% interest, and Dana contributes \$300,000 cash for the other 50%. Neither recognizes gain. Jordan's outside basis is \$100,000, and Kodiak's basis in the land is \$100,000. Later, Kodiak sells the land for \$350,000, a \$250,000 tax gain:
>
> | Allocation | Jordan | Dana |
> |---|---|---|
> | Built-in gain at contribution (\$300,000 - \$100,000) | \$200,000 | \$0 |
> | Appreciation after contribution (\$50,000, split 50/50) | \$25,000 | \$25,000 |
> | **Total gain** | **\$225,000** | **\$25,000** |

```drawing
# Section 704(c): how Kodiak splits the $250,000 gain on Jordan's land
text: Stacked bar breaking Kodiak Partners' $350,000 land sale into $100,000 carryover basis, $200,000 pre-contribution built-in gain allocated solely to Jordan under §704(c), and $50,000 post-contribution appreciation split 50/50 ($25,000 each). Below, a summary table shows total gain allocated: $225,000 to Jordan and $25,000 to Dana.
stack max=350000 Kodiak Partners sells Jordan's contributed land for $350,000
- gray 100000 $100,000 ;; Carryover basis
- dark 200000 $200,000 built-in gain ;; All to Jordan (§704(c))
- green 50000 $50,000 later gain ;; Split 50/50 // ($25K each)
table Partner | Pre-contribution gain | Post-contribution gain | Total gain
- (hl) Jordan (contributor) | $200,000 | $25,000 | **$225,000**
- Dana (cash partner) | $0 | $25,000 | $25,000
[phone]
stack max=350000 Land sold for $350,000
- gray 100000 $100,000 ;; Carryover basis
- dark 200000 $200,000 ;; Built-in gain (Jordan)
- green 50000 $50,000 ;; Later gain ($25K each)
table Partner | Built-in | Later | Total
- (hl) Jordan | $200K | $25K | **$225K**
- Dana | $0 | $25K | $25K
```

<MultipleChoice id="MCQ-TCP-00605">

Riley contributes land (FMV \$240,000, adjusted basis \$90,000) to Bruin Partners for a one-third interest, and Dana and Sam each contribute \$240,000 of cash for one-third interests. The partnership agreement shares all items equally, and Bruin uses the traditional method for contributed property. Three years later, Bruin sells the land to an unrelated buyer for \$300,000. What amount of the gain on the sale is allocated to Riley?

- \$20,000
  > This gives Riley only his one-third share of the appreciation after the contribution. The \$150,000 of built-in gain at contribution is allocated to him alone.
- \$70,000
  > This splits the whole \$210,000 tax gain equally. Section 704(c) allocates the built-in gain to the contributing partner first.
- \$150,000
  > This is only the built-in gain at contribution. Riley also shares in the \$60,000 of appreciation after the contribution, and one-third of it is his.
- [o] \$170,000
  > Riley is allocated the \$150,000 built-in gain plus his one-third share of the \$60,000 of appreciation after the contribution.

Bruin's tax gain is \$300,000 - \$90,000 = \$210,000. Under §704(c), the \$150,000 built-in gain at contribution (\$240,000 - \$90,000) goes to Riley. The other \$60,000 arose while the partnership held the land and is shared equally, \$20,000 to each partner. Riley is allocated \$150,000 + \$20,000 = \$170,000, and Dana and Sam \$20,000 each. Because the tax gain exceeds the built-in gain, the ceiling rule does not come into play.

</MultipleChoice>

### Section 704(c) Methods {/* #section-704c-methods */}

The built-in gain also affects depreciation. A partnership keeps two sets of numbers for contributed property: **book** amounts based on FMV at contribution, and **tax** amounts based on the carryover basis. The goal is to give the noncontributing partners tax depreciation equal to their share of book depreciation. When there is not enough tax depreciation to do that, the partnership's choice of method decides what happens.

| Method | How it works | Result |
|---|---|---|
| **Traditional** | Allocates tax items to make up the book-tax difference, but never more tax items than actually exist (the **ceiling rule**) | Simplest; the ceiling rule can leave the noncontributing partner short |
| **Traditional with curative allocations** | Makes up the shortfall with other partnership tax items of the same character | Fixes the distortion if other items are available |
| **Remedial** | Creates offsetting notional tax items: a deduction for the noncontributing partner and equal income for the contributor | Always eliminates the distortion |

> **Example:** Suppose instead that Jordan had contributed equipment (FMV \$100,000, basis \$40,000) with 5 years of recovery left, and Dana had contributed \$100,000 cash. Book depreciation is \$20,000 a year, \$10,000 for each partner. Tax depreciation is only \$8,000 a year. Under the traditional method, Dana gets all \$8,000 of tax depreciation and Jordan gets none. The ceiling rule leaves Dana \$2,000 short of her \$10,000 book share each year. A curative allocation would shift \$2,000 of other tax deductions (or income) to fix the gap; the remedial method would give Dana \$2,000 of notional depreciation and Jordan \$2,000 of notional income.

The ceiling rule also applies when the partnership sells contributed property that has lost value since the contribution. The tax gain is then smaller than the built-in gain, and there is a book loss to share. Under the traditional method, the contributor is allocated only the tax gain that actually exists, and the other partners get no tax loss to match their share of the book loss. The remedial method fixes this with notional items: a tax loss for the noncontributing partners and an equal amount of extra gain for the contributor.

```drawing
# Comparing the three §704(c) methods on Jordan's equipment
text: Bar showing Dana's $10,000 annual book depreciation share on Jordan's contributed equipment (FMV $100,000, basis $40,000, 5 years left), compared with Kodiak's $8,000 of actual annual tax depreciation and the $2,000 ceiling-rule shortfall. Below, a comparison table contrasts the three §704(c) methods: Traditional gives Dana $8,000 and Jordan $0 (leaving the $2,000 gap unfixed); Curative shifts $2,000 of other matching partnership items (fixing the gap if items exist); Remedial creates $2,000 of notional depreciation for Dana and $2,000 of notional income for Jordan (always eliminating the distortion).
stack max=10000 Dana's $10,000 annual book depreciation target
- gray 8000 $8,000 actual tax depreciation ;; Allocated to Dana first
- (hatch) 2000 $2,000 shortfall ;; __=yellow Ceiling rule__
table Method | Dana (noncontributor) | Jordan (contributor) | Fixes distortion?
- Traditional | ($8,000) depreciation | $0 | No (ceiling rule)
- Curative | ($10,000) using other items | +$2,000 shifted | If matching items exist
- (hl) Remedial | ($10,000) with notional item | +$2,000 notional income | Always
[phone]
stack max=10000 Dana's $10,000 annual book share
- gray 8000 $8,000 ;; Actual tax depreciation
- (hatch) 2000 $2,000 ;; __=yellow Ceiling-rule gap__
table Method | Dana | Jordan | Fixes gap?
- Traditional | ($8K) | $0 | No
- Curative | ($10K) | +$2K | If items
- (hl) Remedial | ($10K) | +$2K | Always
```

<MultipleChoice id="MCQ-TCP-00606">

Jordan contributes land (FMV \$210,000, adjusted basis \$90,000) to Kodiak Partners for a one-third interest, and Dana and Sam each contribute \$210,000 of cash for one-third interests. Two years later, Kodiak sells the land to an unrelated buyer for \$180,000. Kodiak uses the traditional method for contributed property and has no other gains or losses that year. What amount of gain on the sale is allocated to Jordan?

- \$30,000
  > This splits the \$90,000 tax gain equally among the three partners. Section 704(c) allocates gain on contributed property to the partner who contributed the built-in gain.
- [o] \$90,000
  > The whole \$90,000 tax gain goes to Jordan. Dana and Sam each have a \$10,000 book loss, but there is no tax loss to give them, and the traditional method cannot create one.
- \$110,000
  > This is Jordan's gain under the remedial method: the \$120,000 built-in gain less his \$10,000 share of the later decline, achieved with notional items. The traditional method allocates only the tax gain that exists.
- \$120,000
  > This allocates the full built-in gain at contribution. The land lost \$30,000 of value afterward, so Kodiak's tax gain is only \$90,000, and the ceiling rule caps the allocation there.

Kodiak's tax gain is \$180,000 - \$90,000 = \$90,000, and its book loss is \$210,000 - \$180,000 = \$30,000, or \$10,000 for each partner. Ideally Jordan would bear his \$120,000 built-in gain less his \$10,000 share of the book loss, and Dana and Sam would each get a \$10,000 tax loss. The traditional method can allocate only real tax items, so all \$90,000 of tax gain goes to Jordan and Dana and Sam get no tax loss (the ceiling rule). The \$20,000 shortfall shifts tax away from Jordan until Dana and Sam sell their interests or the partnership liquidates.

</MultipleChoice>

### Depreciated Property {/* #depreciated-property */}

<Picture name="basis-two-way-tanks" />

A contribution of property worth less than its basis is also tax-free, and the built-in loss is likewise reserved for the contributor. Under **§704(c)(1)(C)**, the built-in loss can be taken into account **only by the contributing partner**. For allocations to the other partners, the property's basis is treated as its FMV at contribution, so no one else can deduct a loss that arose before the contribution.

> **Example:** Alex and Sam are equal partners in Grizzly Partners. Alex contributes equipment (FMV \$60,000, adjusted basis \$100,000), a \$40,000 built-in loss. The partnership later sells it for \$50,000:
>
> | Calculation | Amount |
> |---|---|
> | Total tax loss (\$100,000 - \$50,000) | \$50,000 |
> | Built-in loss, allocated only to Alex | \$40,000 |
> | Loss after contribution (\$60,000 - \$50,000), split 50/50 | \$5,000 each |
> | **Alex's loss** | **\$45,000** |
> | **Sam's loss** | **\$5,000** |

<MultipleChoice id="MCQ-TCP-00607">

Jordan contributes land held for investment (FMV \$120,000, adjusted basis \$150,000) to Kodiak Partners for a 40% interest in capital and profits. The other partners contribute \$180,000 of cash for the remaining 60%. Three years later, Kodiak sells the land to an unrelated buyer for \$100,000. What amount of the loss on the sale is allocated to Jordan?

- \$8,000
  > This is only Jordan's 40% share of the \$20,000 decline after the contribution. The \$30,000 built-in loss is not lost; it is reserved for Jordan.
- \$20,000
  > This splits the whole \$50,000 tax loss 40/60 under the partnership agreement. The \$30,000 of loss that arose before the contribution goes only to Jordan.
- \$30,000
  > This allocates the built-in loss to Jordan but leaves out his 40% share of the \$20,000 decline in value after the contribution.
- [o] \$38,000
  > Jordan takes the \$30,000 built-in loss plus 40% of the \$20,000 loss that arose after the contribution (\$8,000).

Kodiak's tax loss is \$100,000 - \$150,000 = \$50,000. Under §704(c)(1)(C), the \$30,000 built-in loss (\$150,000 basis - \$120,000 FMV at contribution) can be taken into account only by Jordan. For the other partners, the land's basis is treated as its \$120,000 FMV, so they share only the \$20,000 decline after the contribution: \$12,000 for them and \$8,000 for Jordan. Jordan's total is \$30,000 + \$8,000 = \$38,000. Had Jordan sold the land to an unrelated buyer and contributed cash instead, he could have deducted the \$30,000 loss at once.

</MultipleChoice>

### Planning Points for Contributions {/* #planning-points-for-contributions */}

| Strategy | Description |
|---|---|
| **Contribute appreciated property to defer gain** | No tax now; the contributor bears the built-in gain when the partnership sells |
| **Sell depreciated property first** | The contributor can sell to an unrelated buyer, deduct the loss now, and contribute cash, instead of waiting for the partnership to sell. A loss on a sale to a partnership in which the seller owns more than 50% is disallowed (§707(b)) |
| **Watch liabilities** | If the net debt relief on mortgaged property exceeds the contributor's basis, the excess is taxed now; paying down the debt first avoids that |
| **Choose the §704(c) method deliberately** | The traditional method can favor the contributor through the ceiling rule; the remedial method protects the other partners |

<MultipleChoice id="MCQ-TCP-00608">

Jordan contributes a building (FMV \$400,000, adjusted basis \$60,000) subject to a \$100,000 recourse mortgage to Grizzly Partners for a 25% interest in capital and profits. Grizzly assumes the mortgage and has no other liabilities, and Jordan's share of partnership liabilities is 25%. What amount of gain does Jordan recognize on the contribution?

- \$0
  > This treats a contribution as tax-free in every case under §721. Relief from a liability is treated as a distribution of money, and money in excess of the partner's basis is gain.
- [o] \$15,000
  > Jordan's net debt relief is \$75,000 (\$100,000 less his 25% share, \$25,000), which exceeds his \$60,000 basis in the building by \$15,000.
- \$40,000
  > This compares the whole \$100,000 mortgage with Jordan's basis. Jordan keeps a 25% share of the debt as a partner, so his net relief is only \$75,000.
- \$75,000
  > This is the net debt relief itself. Only the part of the deemed distribution that exceeds Jordan's \$60,000 basis is gain.

Jordan's outside basis starts at his \$60,000 basis in the building, increases by his \$25,000 share of the partnership's new liability, and decreases by the \$100,000 of his debt that the partnership assumed. The net decrease of \$75,000 is a deemed cash distribution; it exceeds his \$60,000 basis by \$15,000, which he recognizes as gain, and his outside basis is zero. Paying the mortgage down by at least \$20,000 before the contribution would have avoided the gain, because each dollar paid down reduces his net relief by 75 cents.

</MultipleChoice>

### Character of Contributed Property (§724) {/* #character-of-contributed-property-724 */}

<Picture name="handover" />

Section 704(c) decides **who** is taxed on a built-in gain or loss; **§724** decides its **character**. Without it, a partner could turn ordinary income into capital gain, or a capital loss into an ordinary loss, by contributing property to a partnership that holds it for a different purpose. Section 724 ties the character to the property as it was in the contributor's hands:

| Contributed property | Character of the partnership's gain or loss |
|---|---|
| **Unrealized receivables** | Ordinary, whenever the partnership disposes of them |
| **Inventory items** | Ordinary, if disposed of within 5 years after the contribution |
| **Capital assets worth less than their basis** | Capital loss, up to the built-in loss, if disposed of within 5 years after the contribution |

Outside these rules, character depends on how the partnership holds the property. For a capital asset with a built-in loss, any loss beyond the built-in loss takes the partnership's character.

The planning point is for depreciated property. A partner cannot turn a capital loss on investment land into an ordinary loss by contributing the land to a partnership that deals in land and letting it sell soon. The built-in loss stays capital, and §704(c)(1)(C) still reserves it for the contributor, so selling the land first and contributing the cash gives the same capital loss sooner.

> **Example:** Sam contributes land he held as an investment (FMV \$80,000, basis \$100,000) to Bruin Partners, which develops lots and sells them to customers. Three years later, Bruin sells the land for \$70,000. Of the \$30,000 loss, the \$20,000 built-in loss goes to Sam alone and is a capital loss under §724. The other \$10,000 arose while Bruin held the land as inventory, so it is an ordinary loss, shared by all the partners.

<MultipleChoice id="MCQ-TCP-00609">

Dana contributes land she has held as an investment (FMV \$150,000, basis \$190,000) to Kodiak Partners, a real estate dealer that holds land for sale to customers, for a 40% interest in capital and profits. The other partners contribute \$225,000 of cash. Two years later, Kodiak sells the land to a customer for \$120,000. What amounts of capital loss and ordinary loss from the sale are allocated to Dana, respectively?

- \$0; \$52,000
  > This gives the whole loss the partnership's character. Under §724, a built-in loss on contributed capital loss property stays a capital loss if the property is sold within 5 years.
- [o] \$40,000; \$12,000
  > The \$40,000 built-in loss goes to Dana and stays capital under §724. The \$30,000 decline while Kodiak held the land is ordinary, and 40% of it is Dana's.
- \$40,000; \$30,000
  > This gives Dana all of the decline after the contribution. Only the built-in loss is reserved for Dana; the later \$30,000 loss is shared, and her share is 40%.
- \$52,000; \$0
  > This treats all of Dana's loss as capital. Section 724 keeps only the built-in loss capital; the loss that arose while Kodiak held the land as inventory is ordinary.

Kodiak's tax loss is \$190,000 - \$120,000 = \$70,000. The \$40,000 built-in loss at contribution (\$190,000 basis - \$150,000 FMV) can be taken into account only by Dana under §704(c)(1)(C), and because the land was a capital asset in her hands and was sold within 5 years, §724 makes it a capital loss. The other \$30,000 arose while Kodiak held the land for sale to customers, so it is an ordinary loss, shared 40% to Dana (\$12,000) and 60% to the other partners. Dana has a \$40,000 capital loss and a \$12,000 ordinary loss.

</MultipleChoice>

---

## Payments to Partners {/* #payments-to-partners */}

### Guaranteed Payments (§707(c)) {/* #guaranteed-payments-707c */}

<Picture name="two-partners" />

A **guaranteed payment** is a payment to a partner for services or for the use of capital that is fixed without regard to the partnership's income. It works like a salary: ordinary income to the partner, a deduction for the partnership (unless it must be capitalized), and, when paid for services, subject to self-employment tax. The partner includes it in the tax year in which the partnership's year ends. It does not reduce the partner's outside basis directly; instead, the partnership's deduction reduces every partner's distributive share.

> **Example:** Pat is a 40% partner in Sun Bear Partners and receives a guaranteed payment of \$100,000 for managing the business. Before the payment, the partnership has \$300,000 of ordinary income.
>
> | Item | Pat (40%) | Other partners (60%) |
> |---|---|---|
> | Guaranteed payment | \$100,000 | \$0 |
> | Share of remaining \$200,000 of income | \$80,000 | \$120,000 |
> | **Total ordinary income** | **\$180,000** | **\$120,000** |

| Factor | Guaranteed payment | Distributive share |
|---|---|---|
| **Amount** | Fixed or set by formula, regardless of income | Depends on partnership income |
| **Partnership's income** | Deducted in computing it | An allocation of it |
| **Self-employment tax** | Yes, if paid for services | Yes for general partners; no for limited partners, whose self-employment income is limited to guaranteed payments for services |
| **QBI deduction** | Not qualified business income to the partner | Generally qualified business income |
| **Planning effect** | Gives the working partner a priority claim and a steady income | Varies with results |

:::tip[Exam Tip]

Distinguish a guaranteed payment from a §707(a) payment. A guaranteed payment is for services the partner performs **as a partner**. A §707(a) payment is for services the partner performs as an outsider would, and it is taxed exactly as if paid to a nonpartner, including when it is reported. Whether a §707(a) payment is subject to self-employment tax depends on the partner's own business, not on the partnership.

:::

<MultipleChoice id="MCQ-TCP-00610">

Pat is a 40% partner in Sun Bear Partners and receives a \$90,000 guaranteed payment for managing the business in 2026. Before the guaranteed payment, Sun Bear has \$50,000 of ordinary income for 2026 and no other items. Pat's outside basis is large enough to absorb any loss. What net amount of ordinary income does Pat report from Sun Bear for 2026?

- [o] \$74,000
  > The guaranteed payment turns Sun Bear's \$50,000 of income into a \$40,000 loss. Pat's 40% share of that loss, \$16,000, offsets part of her \$90,000 guaranteed payment.
- \$90,000
  > This counts only the guaranteed payment. Sun Bear deducts the payment, which leaves a \$40,000 ordinary loss, and Pat takes 40% of it.
- \$106,000
  > This adds Pat's \$16,000 share of the loss to the guaranteed payment instead of subtracting it.
- \$110,000
  > This adds 40% of the \$50,000 of income before the guaranteed payment. The partnership deducts the guaranteed payment first and divides what is left.

A guaranteed payment is fixed without regard to partnership income, so Pat reports all \$90,000 even though Sun Bear earned less than that. Sun Bear deducts the payment, turning \$50,000 of income into a \$40,000 ordinary loss, which is allocated 40% (\$16,000) to Pat and 60% (\$24,000) to the other partners. Pat's net ordinary income is \$90,000 - \$16,000 = \$74,000. Like a salary, the guaranteed payment gives Pat a priority claim on the partnership's income, and here it shifts part of the partnership's loss to the other partners.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00611">

In 2026, Sun Bear Partners pays Riley, a limited partner who takes no part in managing it, a \$30,000 guaranteed payment for marketing services performed as a partner. Riley's distributive share of its ordinary income after that payment is \$50,000, and Riley also receives a \$20,000 cash distribution. What are Riley's 2026 net earnings from self-employment from Sun Bear, before the 92.35% adjustment?

- \$0
  > This treats a limited partner as never having self-employment income. A limited partner's guaranteed payments for services are still subject to self-employment tax.
- [o] \$30,000
  > A limited partner's self-employment income is limited to guaranteed payments for services, so only the \$30,000 payment counts.
- \$50,000
  > This reverses the rule, counting the distributive share and leaving out the guaranteed payment. For a limited partner, the payment for services is included and the distributive share is not.
- \$80,000
  > This treats Riley as a general partner, who pays self-employment tax on the distributive share as well as on guaranteed payments for services.

Self-employment income from a partnership depends on the kind of partner. A general partner includes both guaranteed payments for services and the distributive share of ordinary income. A limited partner's self-employment income is limited to guaranteed payments for services, so Riley's is \$30,000. The payment is a §707(c) guaranteed payment, not a §707(a) payment, because it is for services Riley performs as a partner rather than as an outsider would. His \$50,000 distributive share is still taxable income, just not self-employment income, and the \$20,000 cash distribution reduces his outside basis without affecting either amount.

</MultipleChoice>

#### Minimum Guaranteed Amounts {/* #minimum-guaranteed-amounts */}

<Picture name="ledger" />

Partnership agreements often give a working partner a percentage of income but promise at least a minimum amount. Only the part of the minimum that the percentage share does not cover is a guaranteed payment (Reg. §1.707-1(c)). First compute the partner's share as if there were no guaranteed payment. If that share meets the minimum, all of it is distributive share and there is no guaranteed payment. If it falls short, the shortfall is a guaranteed payment, which the partnership deducts before dividing the rest of its income, and the partner's distributive share stays at the amount first computed.

The split matters beyond labels. The guaranteed payment part is not qualified business income, and for a limited partner who earns it for services it is self-employment income, while the distributive share part is neither.

> **Example:** Pat is entitled to 30% of Sun Bear Partners' ordinary income, computed before guaranteed payments, but not less than \$100,000. In a year with \$400,000 of income, Pat's 30% share is \$120,000, all of it distributive share. In a year with \$200,000 of income, the 30% share is only \$60,000, so \$40,000 is a guaranteed payment. Sun Bear deducts it, leaving \$160,000 of ordinary income, of which \$60,000 is Pat's distributive share and \$100,000 belongs to the other partners. Pat receives the \$100,000 minimum.

<MultipleChoice id="MCQ-TCP-00612">

Riley is a general partner in Kodiak Partners. The partnership agreement gives her 25% of Kodiak's ordinary income, computed before guaranteed payments, but not less than \$80,000 a year. Riley's outside basis at the start of 2026 is \$50,000, and Kodiak's ordinary income for 2026, before guaranteed payments, is \$240,000. What are Riley's guaranteed payment and her distributive share of Kodiak's ordinary income for 2026, respectively?

- \$0; \$80,000
  > This treats the whole minimum as distributive share. When the percentage share falls short of the minimum, the shortfall is a guaranteed payment.
- \$20,000; \$55,000
  > This applies the 25% to income after deducting the guaranteed payment. The distributive share is the 25% computed before guaranteed payments, \$60,000.
- [o] \$20,000; \$60,000
  > Riley's 25% share is \$60,000, so the \$20,000 needed to reach her \$80,000 minimum is a guaranteed payment, and \$60,000 is her distributive share.
- \$80,000; \$0
  > This treats the whole minimum as a guaranteed payment. Only the part of the minimum that the percentage share does not cover is guaranteed.

Riley's share computed before guaranteed payments is 25% × \$240,000 = \$60,000, which is \$20,000 short of her \$80,000 minimum. The \$20,000 shortfall is a guaranteed payment: Kodiak deducts it, leaving \$220,000 of ordinary income, of which \$60,000 is Riley's distributive share and \$160,000 goes to the other partners. Riley reports \$80,000 of ordinary income in all, but only the \$60,000 distributive share increases her outside basis.

</MultipleChoice>

### Nonliquidating Distributions {/* #nonliquidating-distributions */}

| Distribution | Tax result | Planning point |
|---|---|---|
| **Cash up to outside basis** | No gain; basis is reduced | Tax-free way to take money out |
| **Cash above outside basis** | Gain, generally capital | Check basis before large distributions |
| **Property** | No gain or loss; the partner takes the lesser of inside basis or remaining outside basis | A partner with low outside basis takes a reduced basis in the property |
| **Contributed property to another partner within 7 years** | The contributing partner recognizes the remaining built-in gain or loss (§704(c)(1)(B)) | Wait 7 years, or distribute the property back to its contributor |

<Picture name="tilted-scale" />

When a partner receives cash and property in the same distribution, the cash comes first. It reduces outside basis, and the property then takes the lesser of its inside basis or the outside basis that is left. For example, if Sam's outside basis is \$30,000 and he receives \$10,000 of cash and equipment with an inside basis of \$25,000, the cash reduces his basis to \$20,000, and the equipment takes a \$20,000 basis. Sam recognizes no gain, and his outside basis falls to zero; the lower basis in the equipment means more gain when he sells it.

The 7-year rule closes an obvious loophole. Without it, a partner could contribute appreciated property, let the partnership hand it to another partner, and escape the built-in gain. A companion rule (§737) taxes the contributor if, within the same 7 years, the contributor receives **other** property while the partnership still holds the appreciated property the contributor put in.

> **Example:** Go back to Jordan's land, with its \$200,000 built-in gain, before Kodiak Partners sells it. Suppose Jordan contributed it in 2024, and in 2027, when the land is worth \$350,000, Kodiak distributes it to Dana. Because this is within 7 years, Jordan recognizes the **\$200,000** of precontribution gain (but not the later appreciation), even though he receives nothing. His outside basis and Kodiak's basis in the land each increase by \$200,000, so Dana takes the land with a \$300,000 basis (assuming her outside basis is at least that much).

<MultipleChoice id="MCQ-TCP-00613">

Alex's outside basis in Grizzly Partners is \$40,000. In a nonliquidating distribution, Grizzly distributes to Alex \$15,000 of cash and a parcel of land with an inside basis of \$45,000 and an FMV of \$55,000. Grizzly bought the land years ago, Alex has contributed only cash to Grizzly, and Grizzly has no hot assets. What is Alex's basis in the land?

- [o] \$25,000
  > The cash first reduces Alex's outside basis to \$25,000, and the land takes the lesser of its \$45,000 inside basis or that \$25,000.
- \$40,000
  > This applies the outside basis limit before subtracting the cash. The cash is distributed first, so only \$25,000 of outside basis is left for the land.
- \$45,000
  > This carries over the partnership's inside basis without the limit. In a nonliquidating distribution, property cannot take more basis than the partner's remaining outside basis.
- \$55,000
  > This is the land's FMV, the basis a shareholder takes in property distributed by a corporation. A partner takes a carryover basis, limited by outside basis.

The \$15,000 of cash is less than Alex's \$40,000 outside basis, so he recognizes no gain, and his basis drops to \$25,000. The land then takes the lesser of Grizzly's \$45,000 inside basis or Alex's \$25,000 remaining outside basis, and his outside basis falls to zero. The lower basis defers gain rather than forgiving it: if Alex later sells the land for \$55,000, he recognizes \$30,000 of gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00614">

In 2023, Alex contributed land (FMV \$120,000, adjusted basis \$70,000) to Kodiak Partners for a one-third interest. In 2026, when the land is worth \$150,000, Kodiak distributes it to Sam, another partner, in a nonliquidating distribution. Sam's outside basis is \$200,000, and Alex receives nothing in 2026. What amount of gain does Alex recognize in 2026 because of the distribution?

- \$0
  > This assumes a partner who receives nothing has nothing to report. Distributing contributed property to another partner within 7 years triggers the contributor's precontribution gain.
- \$30,000
  > This is the appreciation after the contribution, which is not taxed now. The rule reaches only the built-in gain that existed when Alex contributed the land.
- [o] \$50,000
  > The land went to another partner within 7 years of its contribution, so Alex recognizes the \$50,000 of built-in gain that existed when he contributed it.
- \$80,000
  > This taxes all of the land's appreciation, before and after the contribution. Alex recognizes only the \$50,000 of precontribution gain.

Under §704(c)(1)(B), when a partnership distributes contributed property to another partner within 7 years of the contribution, the contributing partner recognizes his remaining precontribution gain, here \$120,000 - \$70,000 = \$50,000, even though he receives nothing. The \$30,000 of later appreciation is not taxed now. Alex's outside basis and Kodiak's basis in the land each increase by \$50,000, so the land's inside basis becomes \$120,000, and Sam takes that basis because his outside basis is larger.

</MultipleChoice>

#### Receiving Other Property Within 7 Years (§737) {/* #receiving-other-property-within-7-years-737 */}

<Picture name="two-debts" />

Section 737 is the other half of the 7-year rules. It applies when a partner who contributed appreciated property receives **other** property in a distribution within 7 years after the contribution, while the partnership still holds the property contributed. Without it, the partner would have swapped the appreciated property for the other property tax-free. The partner recognizes gain equal to the **lesser** of:

1. The FMV of the other property received, minus the partner's outside basis just before the distribution (reduced by any money received in the same distribution), or
2. The partner's **net precontribution gain**: the gain the partner would recognize under §704(c)(1)(B) if the partnership distributed all of the contributed property it still holds to another partner.

The gain increases the partner's outside basis before the distributed property's basis is determined, and it increases the partnership's basis in the contributed property. Distributing the contributed property itself back to its contributor does not count, and the rule ends once 7 years have passed.

> **Example:** In 2023, Riley contributed land (FMV \$200,000, basis \$80,000) to Kodiak Partners. In 2026, while Kodiak still holds the land, it distributes equipment (FMV \$150,000, inside basis \$110,000) to Riley, whose outside basis is \$90,000. Riley's gain is the lesser of \$60,000 (\$150,000 - \$90,000) or her \$120,000 net precontribution gain, so she recognizes **\$60,000**. Her outside basis rises to \$150,000, the equipment takes Kodiak's \$110,000 basis, and her outside basis falls to \$40,000. Kodiak's basis in the land rises to \$140,000, so \$60,000 of Riley's built-in gain remains.

<MultipleChoice id="MCQ-TCP-00615">

In 2022, Sam contributed land he held as an investment (FMV \$180,000, basis \$60,000) to Bruin Partners. In 2026, while Bruin still holds the land, it distributes to Sam \$20,000 of cash and equipment that Bruin bought in 2024 (FMV \$140,000, inside basis \$130,000). Sam's outside basis just before the distribution is \$100,000, and he has made no other contributions. What amount of gain does Sam recognize on the distribution?

- \$0
  > This applies the general rule that a property distribution produces no gain. Because Sam contributed appreciated land within the last 7 years and Bruin still holds it, §737 taxes him on receiving other property.
- \$40,000
  > This measures the excess against Sam's full \$100,000 outside basis. The basis is first reduced by the \$20,000 of cash received in the same distribution.
- [o] \$60,000
  > The equipment's \$140,000 FMV exceeds Sam's outside basis after the cash, \$80,000, by \$60,000, which is less than his \$120,000 net precontribution gain.
- \$120,000
  > This is Sam's whole net precontribution gain. Section 737 taxes the lesser of that amount and the excess of the other property's value over his outside basis.

The \$20,000 of cash is less than Sam's \$100,000 outside basis, so it produces no gain itself and reduces his basis to \$80,000 for the §737 computation. The equipment is worth \$60,000 more than that, and Sam's net precontribution gain is \$180,000 - \$60,000 = \$120,000, so he recognizes the lesser amount, \$60,000. His outside basis becomes \$140,000, the equipment takes Bruin's \$130,000 basis, and Bruin's basis in the land rises to \$120,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00616">

In 2022, Alex contributed land (FMV \$100,000, basis \$40,000) to Bruin Partners, which still holds it. Bruin also owns equipment, worth \$90,000, that it bought in 2024. Alex's outside basis is \$40,000. Which of the following distributions in 2026 would cause Alex to recognize gain?

- Bruin distributes the land back to Alex
  > Distributing contributed property back to its contributor is not a distribution of other property, so Alex simply takes the land with his \$40,000 basis.
- Bruin distributes \$30,000 of cash to Alex
  > Cash is not other property for §737, and \$30,000 is less than Alex's \$40,000 outside basis, so it is a tax-free reduction of basis.
- Bruin distributes the equipment to Dana, another partner
  > The 7-year rule for distributions to another partner reaches only property Alex contributed. The equipment was bought by Bruin, so its distribution to Dana does not tax Alex.
- [o] Bruin distributes the equipment to Alex
  > Alex receives other property within 7 years while Bruin still holds his appreciated land, so §737 taxes him on the lesser of \$50,000 or his \$60,000 net precontribution gain.

Section 737 applies when the contributor of appreciated property receives other property within 7 years while the partnership still holds the contributed property. If Bruin distributes the equipment to Alex, he recognizes the lesser of its \$90,000 value minus his \$40,000 outside basis (\$50,000) or his \$60,000 net precontribution gain, so \$50,000. Receiving his own land back, receiving cash within his basis, and a distribution of purchased equipment to another partner do not trigger gain.

</MultipleChoice>

#### Character of Distributed Property (§735) {/* #character-of-distributed-property-735 */}

<Picture name="loss-four-hurdles" />

Section 735 is the distribution counterpart of §724. When a partner sells property that a partnership distributed, the character of the gain or loss depends on what the property was to the partnership. Gain or loss on **unrealized receivables** is ordinary whenever the partner disposes of them. Gain or loss on **inventory items** is ordinary if the partner disposes of them within 5 years after the distribution; after that, character depends on how the partner holds them. The partner's holding period includes the partnership's, except that the 5 years for inventory run only from the distribution.

So a partner who receives land the partnership held for years can sell it at once for long-term capital gain, but a partner who takes inventory to hold as an investment cannot turn its gain into capital gain without waiting more than 5 years.

> **Example:** Grizzly Partners, a retailer, distributes inventory (inside basis \$30,000, FMV \$45,000) and land it has held for 10 years to Riley, whose outside basis is large enough to take both at Grizzly's basis, and §751(b) does not apply. If Riley sells the inventory 2 years later for \$45,000, her \$15,000 gain is ordinary income, even though she held it as an investment. If she sells the land 3 months after the distribution, her gain is long-term capital gain, because her holding period includes Grizzly's 10 years.

<MultipleChoice id="MCQ-TCP-00617">

In a nonliquidating distribution, Kodiak Partners, a cash-method partnership, distributes to Sam accounts receivable (inside basis \$0, FMV \$20,000) and inventory (inside basis \$12,000, FMV \$18,000). Sam's outside basis is \$50,000, and the disproportionate distribution rules do not apply. Sam collects the receivables in full two years later and, six years after the distribution, sells the inventory, held as an investment, for \$25,000. What total amount of ordinary income does Sam report from these assets?

- \$0
  > This treats the receivables as capital assets in Sam's hands. Unrealized receivables distributed by a partnership produce ordinary income whenever the partner collects or sells them.
- [o] \$20,000
  > The receivables are always ordinary, but the inventory was sold more than 5 years after the distribution, so its \$13,000 gain takes the character it has in Sam's hands, capital.
- \$26,000
  > This keeps the \$6,000 of inventory gain that existed at the distribution ordinary. After 5 years, none of the inventory gain is ordinary under §735, and Sam held it as an investment.
- \$33,000
  > This treats the inventory gain as ordinary. The 5-year rule for distributed inventory has run out, so the gain is capital because Sam held the inventory as an investment.

Sam takes Kodiak's basis in each item: \$0 in the receivables and \$12,000 in the inventory. Under §735, the receivables produce ordinary income whenever he disposes of them, so collecting them gives him \$20,000 of ordinary income. Distributed inventory is ordinary only if it is sold within 5 years after the distribution; Sam waited six years and held it as an investment, so his \$25,000 - \$12,000 = \$13,000 gain is capital gain.

</MultipleChoice>

### Comparing Payment Types {/* #comparing-payment-types */}

| Payment | Character to the partner | Self-employment tax | Effect on outside basis |
|---|---|---|---|
| **Guaranteed payment** | Ordinary income | Yes, for services | Indirect, through the smaller distributive share |
| **Cash distribution** | Tax-free to the extent of basis; capital gain above it | No | Reduces it |
| **Draw against the distributive share** | Treated as a distribution | No | Reduces it |

<Picture name="camp-gear" />

A working partner usually prefers a guaranteed payment for its certainty, and the other partners benefit from the partnership's deduction. A distribution costs the partnership nothing in deductions but is tax-free to the recipient only to the extent of basis.

```drawing
# Four ways a partnership pays a partner
text: Comparison table of the four ways to pay a partner across income character, self-employment tax, QBI eligibility, and outside basis effect. Guaranteed payments (§707(c)) are ordinary income, subject to SE tax for services, not QBI, and affect basis indirectly through the partnership's deduction. Distributive shares keep item character, bear SE tax for general partners (not limited partners), generally qualify for QBI, and increase outside basis. Non-partner payments (§707(a)) are taxed as if paid to an outsider with no direct basis effect. Cash distributions and draws are tax-free up to outside basis (capital gain above), bear no SE tax, are not QBI, and reduce outside basis. Below, a stacked bar illustrates Pat's $300,000 Sun Bear Partners example: a $100,000 guaranteed payment leaves $200,000 split 40/60 ($80,000 Pat, $120,000 others), giving Pat $180,000 total ordinary income.
table Payment type | Character to partner | SE tax | QBI? | Outside basis
- Guaranteed (§707(c)) | Ordinary income | Yes (for services) | No | Indirect only
- (hl) Distributive share | Keeps item character | General: yes; limited: no | Yes | Increases basis
- Outsider (§707(a)) | Taxed as nonpartner | Per own business | Per business | No effect
- Cash distribution / draw | Tax-free up to basis | No | No | Reduces basis
stack max=300000 Sun Bear Partners' $300,000 profit before Pat's $100,000 guaranteed payment (Pat owns 40%)
- dark 100000 $100,000 ;; Pat's guaranteed // payment (not QBI)
- green 80000 $80,000 ;; Pat's 40% share // (QBI)
- gray 120000 $120,000 ;; Other partners' 60% share
[phone]
buckets
- Taxable as income
  - Guaranteed (§707(c)) ;; Ordinary; SE tax (services); not QBI; indirect basis
  - Distributive share ;; Keeps character; SE (general only); __QBI__; raises basis
  - Outsider (§707(a)) ;; Taxed as nonpartner; no direct basis effect
- Return of capital
  - Cash distribution or draw ;; Tax-free up to basis; no SE tax; lowers basis
stack max=300000 Sun Bear ($300K before Pat's $100K GP)
- dark 100000 $100,000 ;; Pat's GP (not QBI)
- green 80000 $80,000 ;; Pat's 40% share (QBI)
- gray 120000 $120,000 ;; Other partners (60%)
```

<MultipleChoice id="MCQ-TCP-00618">

At the start of 2026, Morgan's outside basis in Kodiak Partners is \$50,000. For 2026, Morgan receives a \$40,000 guaranteed payment for services and \$30,000 of cash draws against her distributive share. Her distributive share of Kodiak's ordinary income, after the partnership deducts all guaranteed payments, is \$60,000, and her share of Kodiak's liabilities increases by \$10,000 during the year. What is Morgan's outside basis at the end of 2026?

- \$30,000
  > This leaves out Morgan's \$60,000 distributive share. Her share of partnership income increases her basis before the draws reduce it.
- \$50,000
  > This treats the guaranteed payment as a distribution that reduces basis. A guaranteed payment is taxed like a salary and does not change outside basis directly.
- \$80,000
  > This leaves out the \$10,000 increase in Morgan's share of partnership liabilities, which is treated as a contribution of money and increases her basis.
- [o] \$90,000
  > Morgan's basis is \$50,000 plus her \$60,000 distributive share and the \$10,000 increase in her share of liabilities, less the \$30,000 of draws.

Outside basis increases for the partner's distributive share of income and any increase in her share of partnership liabilities, and decreases for distributions, including draws: \$50,000 + \$60,000 + \$10,000 - \$30,000 = \$90,000. The \$40,000 guaranteed payment is ordinary income to Morgan, but it is not part of her distributive share and is not a distribution, so it does not enter the basis computation. Morgan reports \$100,000 of ordinary income from Kodiak (\$40,000 + \$60,000); the draws are not income because they are less than her basis.

</MultipleChoice>

---

## Selling a Partnership Interest {/* #selling-a-partnership-interest */}

### The Seller's Tax {/* #the-sellers-tax */}

| Component | Calculation |
|---|---|
| **Amount realized** | Cash + FMV of property received + the seller's share of partnership liabilities (from which the seller is relieved) |
| **Gain or loss** | Amount realized - outside basis on the sale date |
| **Character** | Capital, except for the part attributable to §751 hot assets |

### Hot Assets (§751) {/* #hot-assets-751 */}

The part of the gain attributable to the partnership's **hot assets** is ordinary income, because the seller would have had ordinary income if the partnership had sold them. For a sale of an interest, hot assets are:

| Hot asset | Examples |
|---|---|
| **Unrealized receivables** | A cash-method partnership's accounts receivable, and depreciation recapture on §1245 and §1250 property |
| **Inventory items** | All inventory items, whether or not they have appreciated (the "substantially appreciated" test applies only to certain distributions, not to sales of interests) |

> **Example:** Morgan sells a 25% interest in Sun Bear Partners for \$200,000. Morgan's outside basis is \$120,000, and the partnership has no liabilities. Morgan's 25% share of the partnership's assets is:
>
> | Asset | FMV | Basis | Gain |
> |---|---|---|---|
> | Cash | \$50,000 | \$50,000 | \$0 |
> | Accounts receivable (hot) | \$40,000 | \$0 | \$40,000 |
> | Equipment, all gain is §1245 recapture (hot) | \$30,000 | \$20,000 | \$10,000 |
> | Land | \$80,000 | \$50,000 | \$30,000 |
> | **Total** | **\$200,000** | **\$120,000** | **\$80,000** |
>
> Morgan's \$80,000 gain is **\$50,000 ordinary income** (\$40,000 + \$10,000 from the hot assets) and **\$30,000 capital gain**.

```drawing
# Morgan's $80,000 partnership sale gain: §751 hot assets versus capital gain
text: Stacked bar breaking Morgan's $80,000 gain on selling a 25% interest in Sun Bear Partners ($200,000 amount realized less $120,000 outside basis) into $40,000 of ordinary income from cash-method accounts receivable, $10,000 of ordinary income from §1245 depreciation recapture on equipment ($50,000 total §751 hot-asset ordinary income), and $30,000 of capital gain from land.
stack max=80000 Morgan's $80,000 total gain ($200,000 sale price - $120,000 outside basis)
- dark 40000 $40,000 ordinary (§751) ;; Cash-method accounts receivable
- gray 10000 $10,000 ;; §1245 // recapture
- green 30000 $30,000 capital gain ;; Land (non-hot asset)
small All inventory items and unrealized receivables (including §1245/§1250 recapture) are §751 hot assets in a sale of an interest
[phone]
stack max=80000 Morgan's $80,000 gain ($200K - $120K)
- dark 40000 $40,000 ;; Receivables (§751 ordinary)
- gray 10000 $10,000 ;; §1245 recapture (§751 ordinary)
- green 30000 $30,000 ;; Land (capital gain)
small Hot assets total $50,000 ordinary income; remaining $30,000 is capital gain
```

:::warning

A sale of a partnership interest is not automatically all capital gain. Service partnerships often hold large receivables, and equipment-heavy partnerships hold large recapture. Always look through to the hot assets before stating the character of the gain.

:::

<MultipleChoice id="MCQ-TCP-00619">

Morgan sells her 20% interest in Grizzly Partners to an unrelated buyer for \$150,000 of cash. Grizzly uses the cash method and has no liabilities, and Morgan's outside basis is \$120,000. Morgan's 20% share of Grizzly's assets is:

| Asset | FMV | Basis |
|---|---:|---:|
| Cash | \$24,000 | \$24,000 |
| Accounts receivable | 20,000 | 0 |
| Inventory | 66,000 | 60,000 |
| Land held for investment | 40,000 | 36,000 |

What amount of ordinary income does Morgan report on the sale?

- \$0
  > This treats the whole gain as capital gain. Section 751 makes the part of the gain attributable to receivables and inventory ordinary income.
- \$6,000
  > This leaves out the receivables. A cash-method partnership has not yet taxed its receivables, so they are unrealized receivables carrying \$20,000 of ordinary income.
- \$20,000
  > This leaves out the inventory because it is worth only 110% of its basis. The "substantially appreciated" test applies only to certain distributions; in a sale of an interest, all inventory items are hot assets.
- [o] \$26,000
  > Both the receivables (\$20,000 of gain) and the inventory (\$6,000 of gain) are hot assets, so \$26,000 of Morgan's \$30,000 gain is ordinary income.

Morgan's gain is \$150,000 - \$120,000 = \$30,000. Section 751 looks through to what Morgan's share of the hot assets would produce if Grizzly sold them at FMV: \$20,000 of ordinary income from the cash-method receivables and \$6,000 from the inventory, whether or not the inventory is substantially appreciated. That \$26,000 is ordinary income, and the remaining \$4,000, attributable to the land, is capital gain.

</MultipleChoice>

#### Ordinary Income on a Sale at a Loss {/* #ordinary-income-on-a-sale-at-a-loss */}

<Picture name="land-deal" />

Section 751 applies whether the sale produces a gain or a loss. The seller first measures the ordinary income or loss that the hot assets would produce if the partnership sold them at FMV. The capital gain or loss is whatever is left: the total gain or loss on the interest minus that ordinary amount (Reg. §1.751-1(a)(2)). A seller with an overall loss can therefore have ordinary income and an even larger capital loss in the same sale.

For an individual, that is an unwelcome mix. The ordinary income is taxed at full rates, while the capital loss offsets only capital gains plus \$3,000 of ordinary income a year. A partner thinking of selling at a loss should check the hot assets first and plan for using the capital loss.

> **Example:** Riley sells her interest in Sun Bear Partners for \$100,000. Her outside basis is \$150,000, Sun Bear has no liabilities, and her share of its cash-method receivables is worth \$20,000 and has a basis of \$0. Her overall loss is \$50,000, but the receivables give her **\$20,000** of ordinary income, so her capital loss is \$50,000 + \$20,000 = **\$70,000**.

<MultipleChoice id="MCQ-TCP-00620">

Jordan sells a 25% interest in Grizzly Partners, which has no liabilities, to an unrelated buyer for \$60,000 of cash. Jordan's outside basis is \$90,000. If Grizzly sold its assets at FMV, Jordan would be allocated a \$15,000 gain on equipment, all of it Section 1245 recapture, and a \$45,000 loss on investment land. What amounts of ordinary income and capital loss does Jordan report on the sale, respectively?

- \$0; \$30,000
  > This treats the whole \$30,000 loss as capital because the sale produced a loss. Section 751 applies to a sale at a loss too, so the recapture is ordinary income.
- \$15,000; \$15,000
  > This reduces the capital loss by the ordinary income. Carving \$15,000 of ordinary income out of a \$30,000 overall loss leaves a larger capital loss, not a smaller one.
- \$15,000; \$30,000
  > This reports the ordinary income but leaves the capital loss at the overall loss, so Jordan's net result would be a \$15,000 loss. The two amounts must net to the \$30,000 overall loss.
- [o] \$15,000; \$45,000
  > The \$15,000 of recapture is ordinary income even though the sale is at a loss, and the capital loss is the \$30,000 overall loss plus that \$15,000.

Jordan's overall loss is \$60,000 - \$90,000 = \$30,000. Section 751 looks through to the hot assets: his share of the equipment's §1245 recapture would be \$15,000 of ordinary income if Grizzly sold it, so he reports \$15,000 of ordinary income. The capital loss is the overall loss minus the ordinary income: -\$30,000 - \$15,000 = -\$45,000, a \$45,000 capital loss, which matches his share of the loss on the land. As an individual, he can use the capital loss only against capital gains plus \$3,000 of ordinary income a year.

</MultipleChoice>

### Planning a Sale {/* #planning-a-sale */}

| Strategy | Description |
|---|---|
| **Count the liabilities** | Relief from the seller's share of partnership debt is part of the amount realized, so a seller whose basis was used up by debt-financed losses can owe tax while receiving little cash |
| **Offer the buyer a §754 election** | With a §754 election, the buyer gets a §743(b) basis adjustment that aligns inside and outside basis, which makes the interest more valuable to the buyer |
| **Use the installment method** | The capital gain can be reported as payments are received; the §751 ordinary income from receivables, recapture, and inventory is taxed in the year of sale |
| **Do not expect to convert hot asset income** | Collecting receivables or selling inventory before the sale does not help: the seller's share of that ordinary income arrives through the K-1 instead of through §751 |
| **Compare a sale with a retirement** | A retiring partner whose interest is liquidated by the partnership is taxed under §736 (below), which can produce different character and deductions |

```drawing
# Selling a partnership interest: seller tax and buyer §754 election
text: Two-column planning guide for buying or selling a partnership interest. For the seller, amount realized includes cash, property FMV, and relief from the seller's share of partnership liabilities; §751 hot-asset gain is ordinary income taxed in the year of sale (no installment deferral), while the remaining gain or loss is capital (long-term if held over 1 year, eligible for installment reporting); selling a majority interest no longer triggers a technical termination, and the tax year closes only for the exiting partner. For the buyer, without a §754 election the partnership's inside basis stays unchanged so the buyer can be taxed on pre-purchase appreciation when assets are sold; with a §754 election, a personal §743(b) adjustment steps up the buyer's share of inside basis to match the purchase price, making the interest more valuable.
buckets
- Seller's tax checklist
  - Amount realized includes debt relief ;; Cash + property FMV + seller's share of liabilities relieved
  - §751 hot assets taxed up front ;; Receivables, recapture, and inventory are ordinary income in year of sale (no installment deferral)
  - Residual gain or loss is capital ;; Long-term if interest held over 1 year; eligible for installment reporting
  - No technical termination ;; Partnership continues even on a >50% sale; tax year closes only for the seller
- Buyer's inside basis (§754 election)
  - Without §754 election ;; Inside basis unchanged; buyer pays tax on pre-purchase appreciation when the partnership sells assets
  - With §754 election (§743(b)) ;; __Personal basis adjustment__ aligns buyer's share of inside basis with the purchase price
  - Substantial built-in loss ;; Downward inside basis adjustment applies even without a §754 election
  - Compare with §736 retirement ;; Partnership buyout can shift goodwill between capital gain and ordinary deduction
```

<MultipleChoice id="MCQ-TCP-00621">

Riley sells a 30% interest in Grizzly Partners, a cash-method partnership, to an unrelated buyer, who pays \$170,000 of cash and takes over Riley's \$40,000 share of liabilities, which is included in Riley's \$110,000 outside basis. Riley's share of the assets is accounts receivable (basis \$0, FMV \$30,000), equipment with \$15,000 of potential Section 1245 recapture, cash, and investment land. What amount of capital gain does Riley report on the sale?

- [o] \$55,000
  > The amount realized is \$170,000 + \$40,000 = \$210,000, for a \$100,000 gain. The \$45,000 attributable to the receivables and the recapture is ordinary income under §751, which leaves \$55,000 of capital gain.
- \$70,000
  > This treats the \$15,000 of §1245 recapture as capital gain. For §751, depreciation recapture is an unrealized receivable, so it produces ordinary income.
- \$85,000
  > This treats the \$30,000 of receivables as capital gain. A cash-method partnership's receivables are unrealized receivables, a hot asset.
- \$100,000
  > This treats the whole gain as capital gain. Under §751, the part of the gain attributable to hot assets is ordinary income.

Relief from Riley's share of partnership liabilities is part of her amount realized: \$170,000 + \$40,000 = \$210,000. Her gain is \$210,000 - \$110,000 = \$100,000. Section 751 looks through to the hot assets: if Grizzly sold them at FMV, Riley would have \$30,000 of ordinary income from the receivables and \$15,000 from the recapture. So \$45,000 of her gain is ordinary income, and the other \$55,000 is capital gain.

</MultipleChoice>

#### The Partnership After a Sale {/* #the-partnership-after-a-sale */}

<Picture name="sorry-partners" />

Older study materials describe a **technical termination**: a sale of 50% or more of the interests in partnership capital and profits within 12 months ended the partnership for tax purposes and started a new one, closing its tax year and restarting the depreciation of its assets. The Tax Cuts and Jobs Act repealed that rule for partnership tax years beginning after 2017. Today a partnership terminates only when no part of its business continues to be carried on by any of its partners in a partnership.

A sale, even of a majority interest, therefore changes little at the partnership level. The partnership keeps its tax year, its elections, and its depreciation schedules. Its tax year closes only for the partner whose entire interest ends, and the year's income is divided between the seller and the buyer. The buyer's share of the inside basis of the partnership's assets is not adjusted unless a §754 election is in effect or the partnership has a substantial built-in loss, which is why a buyer may ask for the election before agreeing to a price.

> **Example:** On June 30, 2026, Dana sells her 70% interest in Sun Bear Partners, a calendar-year partnership, to Polar Inc. Sun Bear does not terminate. It files one return for 2026, continues depreciating its assets as before, and allocates Dana her share of the income through June 30 and Polar its share of the income for the rest of the year.

<MultipleChoice id="MCQ-TCP-00622">

On August 1, 2026, Riley sells her entire 60% interest in Kodiak Partners, a calendar-year partnership, to Bear Co. for cash. No other Kodiak interests are sold within 12 months, Kodiak has no Section 754 election in effect, and it does not have a substantial built-in loss. Which of the following describes the effect of the sale on Kodiak?

- [o] Kodiak continues, and its tax year closes only for Riley
  > Technical terminations were repealed for tax years beginning after 2017, so Kodiak continues, and only Riley, whose entire interest ended, has her tax year in Kodiak close on August 1.
- Kodiak terminates, and a new partnership begins on August 1
  > This is the technical termination rule for a sale of 50% or more of the interests within 12 months, which no longer applies to partnership tax years beginning after 2017.
- Kodiak's tax year closes for every partner on August 1
  > A partnership's tax year closes on a sale only for the partner whose entire interest ends. For the other partners, including Bear Co., it runs to December 31.
- Kodiak adjusts its basis in its assets for Bear Co.
  > A §743(b) adjustment for the buyer requires a §754 election or a substantial built-in loss, and Kodiak has neither.

Since the repeal of technical terminations, a partnership ends only when no part of its business is carried on by any of its partners in a partnership. Kodiak's business continues, so the sale of a 60% interest does not end it: Kodiak keeps its calendar year, its elections, and its depreciation. Its tax year closes for Riley on August 1, so she reports her share of income through that date, and Bear Co. is allocated its share for the rest of the year. Without a §754 election or a substantial built-in loss, Kodiak's inside basis is unchanged.

</MultipleChoice>

---

## Comparing the Alternatives {/* #comparing-the-alternatives */}

### Contributions, Distributions, and Sales {/* #contributions-distributions-and-sales */}

| Transaction | Gain recognized | Character | Basis effect |
|---|---|---|---|
| **Contribution of property** | Generally none (§721) | Not applicable | Outside basis = basis contributed, adjusted for liabilities |
| **Nonliquidating cash distribution** | Only if cash exceeds outside basis | Capital | Reduces outside basis |
| **Nonliquidating property distribution** | Generally none | Not applicable | Partner takes the lesser of inside basis or outside basis |
| **Liquidating distribution** | Gain if cash exceeds basis; loss only with cash, receivables, and inventory alone | Capital | Remaining outside basis goes to the property |
| **Sale of the interest** | Amount realized - outside basis | Capital plus §751 ordinary income | Interest disposed of |
| **Guaranteed payment** | Fully taxable | Ordinary | Indirect, through the distributive share |

In a liquidating distribution, the order matters. Cash reduces the partner's outside basis first. Unrealized receivables and inventory then take the partnership's basis in them, never more. Any outside basis left goes to other property, such as land or equipment, even if that gives the property a basis above the partnership's. If the partner receives no other property, the leftover basis cannot go anywhere, and the partner recognizes it as a capital loss.

<MultipleChoice id="MCQ-TCP-00623">

Kodiak Partners liquidates Alex's entire interest by distributing \$30,000 of cash and inventory with an inside basis of \$20,000 and an FMV of \$25,000. Alex's outside basis just before the distribution is \$80,000, Kodiak has no liabilities, and the disproportionate distribution rules for hot assets do not apply. What amount of loss does Alex recognize?

- \$0
  > This gives the inventory the rest of Alex's outside basis, as for other property in a liquidating distribution. Inventory and receivables cannot take more than the partnership's basis.
- \$25,000
  > This subtracts the inventory's \$25,000 FMV. Alex takes Kodiak's \$20,000 basis in the inventory, and that is what reduces his outside basis.
- [o] \$30,000
  > Alex's \$80,000 basis less the \$30,000 of cash and the \$20,000 carryover basis of the inventory leaves \$30,000 that no property can absorb, so it is a capital loss.
- \$50,000
  > This subtracts only the cash. The inventory takes a \$20,000 basis, which uses up part of Alex's outside basis.

A partner recognizes a loss on a liquidating distribution only when the distribution consists solely of cash, unrealized receivables, and inventory. Here the cash reduces Alex's \$80,000 basis to \$50,000, the inventory takes Kodiak's \$20,000 basis, and the remaining \$30,000 is a capital loss. Had Kodiak also distributed a parcel of land, the land would have absorbed the \$30,000 of basis and Alex would have recognized no loss. Because the inventory keeps its \$20,000 basis, Alex will have \$5,000 of ordinary income if he sells it for \$25,000.

</MultipleChoice>

### Disguised Sales (§707(a)(2)(B)) {/* #disguised-sales-707a2b */}

<Picture name="weigh-dates" />

If a partner contributes property and receives a related distribution of money or other property, the transaction may be treated as a **sale** of the property to the partnership. A contribution and distribution within **2 years** of each other are presumed to be a sale; after 2 years, they are presumed not to be. Either presumption can be rebutted by the facts.

> **Example:** Sam contributes property (FMV \$400,000, basis \$150,000) to Grizzly Partners and receives a \$400,000 cash distribution 6 months later. The transfer is presumed to be a sale, and Sam recognizes **\$250,000** of gain (\$400,000 - \$150,000). If he had received only \$200,000, he would be treated as selling half the property: an amount realized of \$200,000, minus half the basis (\$75,000), for a **\$125,000** gain, and contributing the other half.

```drawing
# Two contribution clocks: 2-year disguised sale and 7-year mixing bowl
text: Timeline from contribution through Year 8 showing two overlapping anti-abuse clocks. Years 0 to 2 carry the 2-year disguised sale presumption under §707(a)(2)(B): a related distribution within 2 years is presumed a sale (in Sam's example, $200,000 cash 6 months after contributing $400,000 property with $150,000 basis is a 50% part-sale with $125,000 gain; $400,000 cash is a full sale with $250,000 gain). Years 0 to 7 carry the 7-year anti-mixing-bowl window: the contributor recognizes remaining pre-contribution gain if contributed property goes to another partner under §704(c)(1)(B) (Jordan's $200,000 gain) or if the contributor receives other property under §737 (Riley's $60,000 gain). After Year 7, both clocks expire.
timeline pad=0 0..8
- year dark 0..2 Yr 1-2
- year green 2..7 Yr 3-7
- year gray 7..8 Yr 8+
- span row=2 dark 0..2 2-yr disguised sale
- span row=1 green 0..7 7-year anti-mixing-bowl window (§704(c)(1)(B) and §737)
- 0 w=240 Contribution ;; Appreciated property
- 2 w=320 Year 2 ;; Disguised sale presumption ends
- 7 w=320 Year 7 ;; Mixing-bowl clocks expire
small Sam (6 mo): $200K cash on $400K land ($150K basis) = 50% part-sale ($125K gain) | Years 3-7: Jordan ($200K, §704(c)(1)(B)) and Riley ($60K, §737)
[phone]
timeline upright 0..8
- year dark 0..2 Yr 1-2
- year green 2..7 Yr 3-7
- year gray 7..8 Yr 8+
- span row=2 dark 0..2 2-year disguised sale ;; §707(a)(2)(B)
- span row=1 green 0..7 7-year mixing bowl ;; §704(c)(1)(B) and §737
- 0 Contribution ;; Appreciated property
- 2 Year 2 ;; Disguised sale presumption ends
- 7 Year 7 ;; Mixing-bowl clocks expire
small Sam (6 mo): $200K cash = 50% part-sale ($125K gain). Years 3-7: §704(c)(1)(B) and §737 still tax pre-contribution gain.
```

:::tip[Exam Tip]

Signs of a disguised sale include a short time between contribution and distribution, a distribution that approximates the contributed property's value, and a partner who bore little risk from the partnership's business in the meantime.

:::

<MultipleChoice id="MCQ-TCP-00624">

Sam contributes land (FMV \$500,000, adjusted basis \$200,000) to Grizzly Partners. Eighteen months later, Grizzly distributes \$150,000 of cash to Sam. The distribution is not a guaranteed payment or a normal operating cash flow distribution, and no facts rebut the presumption that applies. Sam's outside basis just before the distribution is \$200,000. What amount of gain does Sam recognize on the transaction?

- \$0
  > This treats the cash as an ordinary distribution, tax-free because it is less than Sam's outside basis. A distribution within 2 years of a contribution is presumed to be part of a sale.
- [o] \$90,000
  > Sam is treated as selling 30% of the land (\$150,000 ÷ \$500,000), so 30% of its basis (\$60,000) offsets the \$150,000 amount realized.
- \$150,000
  > This treats the whole distribution as gain, without allocating any basis to the part of the land sold.
- \$300,000
  > This treats the whole parcel as sold. Only the part paid for by the distribution is sold; Sam contributed the other 70%.

A contribution and a related distribution within 2 years are presumed to be a disguised sale under §707(a)(2)(B). When the cash is less than the property's value, the partner sells only part of it: \$150,000 ÷ \$500,000 = 30%. Sam's amount realized is \$150,000 and his basis in the part sold is 30% × \$200,000 = \$60,000, so he recognizes \$90,000 of gain. The other 70% of the land is a tax-free contribution with a carryover basis of \$140,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00625">

Dana contributes land (FMV \$400,000, adjusted basis \$160,000) to Bruin Partners. Three years later, Bruin distributes \$120,000 of cash to Dana. The distribution is not a guaranteed payment, and no facts rebut the presumption that applies to its timing. Dana's outside basis just before the distribution is \$160,000, and the land is now worth \$450,000. What amount of gain does Dana recognize on the distribution?

- [o] \$0
  > A distribution more than 2 years after a contribution is presumed not to be part of a sale, and the \$120,000 of cash is less than Dana's \$160,000 outside basis.
- \$72,000
  > This applies the disguised sale rules: a sale of 30% of the land for \$120,000, less 30% of its basis. The presumption of a sale covers only distributions within 2 years.
- \$120,000
  > This treats all of the cash as gain, as if Dana had no basis to recover. A cash distribution is tax-free up to the partner's outside basis.
- \$240,000
  > This is the whole built-in gain at contribution, as if Dana had sold all of the land. Even a disguised sale would cover only the part paid for by the cash.

A contribution and a distribution more than 2 years apart are presumed not to be a disguised sale, and nothing here rebuts that. The \$120,000 is therefore an ordinary nonliquidating cash distribution: it is less than Dana's \$160,000 outside basis, so she recognizes no gain, and her outside basis falls to \$40,000. Had the cash come within 2 years, she would have been treated as selling 30% of the land (\$120,000 ÷ \$400,000) and would have recognized \$120,000 - \$48,000 = \$72,000 of gain.

</MultipleChoice>

### Payments to a Retiring or Deceased Partner (§736) {/* #payments-to-a-retiring-or-deceased-partner-736 */}

When the partnership itself buys out a retiring partner or a deceased partner's successor, §736 splits the payments into two kinds:

| Category | Treatment |
|---|---|
| **§736(b) payments** | For the partner's share of partnership **property**, treated as a **distribution**: generally capital gain or loss to the retiring partner, although the hot asset rules (§751) can make part of it ordinary. No deduction for the partnership |
| **§736(a) payments** | Everything else, treated as a **guaranteed payment** or distributive share: ordinary income to the retiring partner, which reduces the remaining partners' income |

<Picture name="loan" />

In a partnership where **capital is not a material income-producing factor** (typically a service partnership) and the retiring partner is a **general partner**, payments for unrealized receivables, and for goodwill unless the agreement provides for it, fall under §736(a). In all other partnerships, payments for those items are §736(b) payments.

| Planning choice | Effect |
|---|---|
| **The agreement provides for payment for goodwill** | Goodwill payments are §736(b): capital gain to the retiring partner |
| **The agreement is silent on goodwill** | Goodwill payments are §736(a): ordinary income to the retiring partner, but they reduce the remaining partners' taxable income |
| **The negotiation** | The retiring partner prefers §736(b); the continuing partners prefer §736(a) |

<MultipleChoice id="MCQ-TCP-00626">

Morgan retires as a general partner in Sun Bear Partners, a service partnership with no liabilities in which capital is not a material income-producing factor. In complete liquidation of her interest, she receives \$250,000: \$100,000 for her share of cash, \$60,000 for unrealized receivables with a \$0 basis, and \$90,000 for goodwill, for which the partnership agreement provides no payment. Morgan's outside basis is \$100,000. What amount of ordinary income does Morgan report?

- \$0
  > This treats every payment as a §736(b) payment for partnership property. In a service partnership, payments to a retiring general partner for unrealized receivables, and for goodwill the agreement does not provide for, are §736(a) payments.
- \$60,000
  > This treats the goodwill payment as a §736(b) payment. That would be right if the partnership agreement provided for a payment for goodwill, but it is silent.
- [o] \$150,000
  > The receivables (\$60,000) and the goodwill not provided for in the agreement (\$90,000) are §736(a) payments, ordinary income to Morgan.
- \$250,000
  > This treats the whole buyout as a guaranteed payment. The \$100,000 for Morgan's share of the cash is a §736(b) distribution, which her outside basis absorbs.

Because Sun Bear is a service partnership and Morgan is a general partner, the payments for unrealized receivables and for goodwill (the agreement being silent) fall under §736(a): \$150,000 of ordinary income to Morgan, which reduces the remaining partners' income as a guaranteed payment would. The \$100,000 for her share of the cash is a §736(b) distribution against her \$100,000 outside basis, so it produces no gain or loss. Had the agreement provided for the goodwill payment, \$90,000 would have shifted to §736(b) and Morgan would have reported a \$90,000 capital gain instead of ordinary income.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule |
|---|---|
| Appreciated property | Tax-free under §721; the built-in gain goes back to the contributor under §704(c) |
| §704(c) methods | Traditional (ceiling rule), traditional with curative allocations, or remedial |
| Depreciated property | Built-in loss available only to the contributor (§704(c)(1)(C)); selling first gives an immediate deduction |
| Guaranteed payments | Ordinary income, deductible by the partnership, subject to self-employment tax when for services; not QBI |
| §707(a) payments | Taxed as if paid to an outsider; disguised payments are recharacterized |
| Distributions | Cash tax-free to the extent of basis; property takes the lesser of inside or outside basis |
| 7-year rules | Contributor taxed on built-in gain if the property goes to another partner (§704(c)(1)(B)) or the contributor receives other property (§737) within 7 years |
| Sale of an interest | Amount realized (including liabilities) - outside basis; §751 makes the hot asset portion ordinary |
| Installment sales | Capital gain portion only; §751 ordinary income taxed in the year of sale |
| Disguised sales | Contribution and related distribution within 2 years presumed to be a sale; part sales allocate basis |
| §736 | (b) property payments are distributions; (a) other payments are ordinary income that reduces the remaining partners' income |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-TCP-00627">

Alex contributes land (FMV \$200,000, adjusted basis \$50,000) to Sun Bear Partners for a 50% interest in capital and profits, and Pat contributes \$200,000 of cash for the other 50%. Sun Bear uses the traditional method for contributed property. Two years later, it sells the land to an unrelated buyer for \$260,000. Sun Bear has no liabilities, no other income or loss, and makes no distributions. What is Alex's outside basis after the sale?

- \$50,000
  > This leaves Alex's basis where it started. A partner's outside basis increases by the gain allocated to him, including the built-in gain.
- \$80,000
  > This adds only Alex's half of the \$60,000 of appreciation after the contribution. Under §704(c), the \$150,000 built-in gain is also allocated to him, and it increases his basis too.
- \$155,000
  > This splits the whole \$210,000 gain equally. Section 704(c) allocates the \$150,000 built-in gain to Alex first, and only the later \$60,000 is shared.
- [o] \$230,000
  > Alex is allocated \$180,000 of gain (the \$150,000 built-in gain plus half of the \$60,000 later appreciation), which raises his \$50,000 basis to \$230,000.

Alex's outside basis starts at his \$50,000 basis in the land. Sun Bear's gain is \$260,000 - \$50,000 = \$210,000: the \$150,000 built-in gain goes to Alex under §704(c), and the \$60,000 of later appreciation is split equally. Alex is allocated \$180,000, so his basis becomes \$230,000, and Pat's becomes \$200,000 + \$30,000 = \$230,000. The built-in gain was deferred at contribution and taxed to Alex when the land was sold, which brings his basis up to match Pat's.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00628">

Riley contributes a warehouse (FMV \$500,000, adjusted basis \$200,000) subject to a \$100,000 mortgage to Bruin Partners for a 40% interest in capital and profits. Bruin assumes the mortgage and has no other liabilities, and Riley's share of partnership liabilities is 40%. What is Riley's outside basis immediately after the contribution?

- \$60,000
  > This subtracts Riley's 40% share of the mortgage instead of adding it. Her share of the partnership's liability is treated as a contribution of money and increases her basis.
- \$100,000
  > This subtracts the whole mortgage but leaves out Riley's \$40,000 share of it as a partner, which increases her basis.
- [o] \$140,000
  > Riley's basis is her \$200,000 basis in the warehouse, less the \$100,000 of debt Bruin assumed, plus her \$40,000 share of it.
- \$200,000
  > This ignores the mortgage. Relief from the debt is a deemed distribution of money, offset only in part by Riley's share of it as a partner.

Riley's outside basis starts with her \$200,000 basis in the warehouse. The \$100,000 of her debt that Bruin assumes is a deemed distribution of money, and her \$40,000 share of Bruin's new liability is a deemed contribution of money, so her net relief is \$60,000. That is less than her basis, so she recognizes no gain, and her outside basis is \$200,000 - \$100,000 + \$40,000 = \$140,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00629">

Dana is a general partner in Kodiak Partners, whose business is a qualified trade or business. For 2026, Dana has a \$60,000 guaranteed payment for services, a \$40,000 distributive share of Kodiak's ordinary income after guaranteed payments, and a \$70,000 cash distribution. What are Dana's net earnings from self-employment from Kodiak, before the 92.35% adjustment, and her qualified business income from Kodiak, respectively?

- \$40,000; \$40,000
  > This leaves the guaranteed payment out of self-employment income. A guaranteed payment for services is self-employment income for every partner.
- \$60,000; \$40,000
  > This treats Dana as a limited partner, whose self-employment income is limited to guaranteed payments for services. A general partner also includes her distributive share.
- [o] \$100,000; \$40,000
  > As a general partner, Dana has self-employment income from both the guaranteed payment and her distributive share, but only the distributive share is qualified business income.
- \$100,000; \$100,000
  > This counts the guaranteed payment as qualified business income. Guaranteed payments are not qualified business income to the partner.

A general partner's net earnings from self-employment include both guaranteed payments for services and the distributive share of ordinary income: \$60,000 + \$40,000 = \$100,000. Qualified business income excludes guaranteed payments, so Dana's is her \$40,000 distributive share. The \$70,000 cash distribution affects her outside basis but is neither self-employment income nor qualified business income.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00630">

Kodiak Partners has a valid fiscal year ending September 30. Sam, a partner who uses the calendar year, receives a guaranteed payment for services of \$3,000 a month from October 2025 through September 2026 and \$5,000 a month beginning in October 2026, each paid in the month it is earned. What amount of guaranteed payments must Sam include in income for 2026?

- [o] \$36,000
  > Sam includes the guaranteed payments for Kodiak's year ending September 30, 2026, which are 12 × \$3,000, because that partnership year ends within his 2026 tax year.
- \$42,000
  > This includes the payments received in calendar year 2026. A partner includes a guaranteed payment in the tax year in which the partnership's year ends, not when it is paid.
- \$51,000
  > This adds the October through December 2026 payments to the year ending September 30, 2026. Those belong to Kodiak's year ending September 30, 2027, which Sam reports in 2027.
- \$60,000
  > This uses the partnership year that begins in 2026. Sam reports the partnership year that ends within his tax year.

A partner reports a guaranteed payment, like the distributive share, in his tax year in which the partnership's tax year ends. Kodiak's year ending September 30, 2026, falls in Sam's 2026, so he reports the \$3,000 a month paid from October 2025 through September 2026, \$36,000 in all. The \$15,000 paid in October through December 2026 belongs to Kodiak's year ending September 30, 2027, and Sam reports it in 2027.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00631">

Pat's outside basis in Sun Bear Partners is \$20,000 on January 1, 2026. For 2026, Sun Bear pays Pat a \$50,000 guaranteed payment for services, and Pat's distributive share of its ordinary income, after the deduction for guaranteed payments, is \$30,000. On December 31, 2026, Sun Bear distributes \$70,000 of cash to Pat. Pat's share of partnership liabilities does not change during the year. What amount of capital gain does Pat recognize on the distribution?

- \$0
  > This adds the guaranteed payment to Pat's basis. A guaranteed payment is taxed like a salary and does not increase outside basis; only the distributive share does.
- [o] \$20,000
  > Pat's basis before the distribution is \$20,000 plus the \$30,000 distributive share, \$50,000, so \$20,000 of the \$70,000 is gain.
- \$50,000
  > This leaves out Pat's \$30,000 distributive share, which increases her basis before the year-end distribution is tested against it.
- \$70,000
  > This treats the whole distribution as gain. A cash distribution is tax-free to the extent of the partner's outside basis.

Pat's outside basis increases by her \$30,000 distributive share, to \$50,000, before the year-end distribution is applied. The \$50,000 guaranteed payment is ordinary income to Pat, but it neither increases nor reduces her basis. The \$70,000 distribution exceeds her \$50,000 basis by \$20,000, which is capital gain, and her basis falls to zero. Pat reports \$80,000 of ordinary income from Sun Bear and the \$20,000 gain.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00632">

On January 1, 2026, Bear Co. buys Riley's 30% interest in Kodiak Partners for \$300,000 of cash. Kodiak has no liabilities, and its only assets are \$400,000 of cash and land held for investment with a basis of \$200,000 and an FMV of \$600,000. Kodiak has a Section 754 election in effect. In March 2026, Kodiak sells the land for \$600,000. What net gain from the sale of the land does Bear Co. report?

- [o] \$0
  > Bear's §743(b) adjustment of \$120,000 (\$300,000 - 30% of \$600,000 of inside basis) belongs to the land and offsets Bear's \$120,000 share of the gain.
- \$48,000
  > This spreads the \$120,000 adjustment over the cash and the land by value. Cash has no built-in gain, so the whole adjustment goes to the land.
- \$120,000
  > This is Bear's share of Kodiak's gain without the §743(b) adjustment, the result if Kodiak had no §754 election.
- \$400,000
  > This is Kodiak's whole gain on the land. Bear reports only the share allocated to it, after its basis adjustment.

Kodiak's gain on the land is \$600,000 - \$200,000 = \$400,000, and Bear's 30% share is \$120,000. Bear paid \$300,000, but its share of Kodiak's inside basis is only 30% × (\$400,000 + \$200,000) = \$180,000. With the §754 election, Bear has a \$120,000 §743(b) adjustment, all of it allocated to the land, the only asset with built-in gain. When the land is sold, the adjustment offsets Bear's share of the gain, so Bear reports none of it. That is why a buyer values a §754 election.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00633">

Kodiak Partners liquidates Pat's entire interest by distributing \$20,000 of cash, inventory with an inside basis of \$15,000 and an FMV of \$18,000, and land with an inside basis of \$30,000 and an FMV of \$50,000. Pat's outside basis just before the distribution is \$100,000, Kodiak has no liabilities, and the disproportionate distribution rules for hot assets do not apply. What is Pat's basis in the land?

- \$30,000
  > This carries over Kodiak's basis in the land, as in a nonliquidating distribution. In a liquidating distribution, the outside basis left after cash and inventory goes to the other property.
- \$50,000
  > This is the land's FMV. A partner takes a basis in distributed property derived from her outside basis, not its value.
- \$62,000
  > This gives the inventory its \$18,000 FMV. Inventory takes the partnership's \$15,000 basis, never more, which leaves more of Pat's basis for the land.
- [o] \$65,000
  > Pat's \$100,000 basis is reduced by the \$20,000 of cash and the inventory's \$15,000 carryover basis, and the remaining \$65,000 goes to the land.

In a liquidating distribution, cash reduces the partner's outside basis first: \$100,000 - \$20,000 = \$80,000. Inventory then takes the partnership's \$15,000 basis, leaving \$65,000, and that whole amount goes to the land, even though it exceeds Kodiak's \$30,000 basis. Pat recognizes no gain or loss. If she sells the land for its \$50,000 value, she will have a \$15,000 loss.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00634">

In March 2023, Sam contributed land (FMV \$400,000, adjusted basis \$150,000) to Grizzly Partners. In June 2026, while Grizzly still holds the land, it distributes to Sam equipment that it bought in 2024 (FMV \$200,000, inside basis \$180,000). Sam's outside basis just before the distribution is \$150,000, and no facts rebut the presumption that applies to the timing of the distribution. What are the gain Sam recognizes and his basis in the equipment, respectively?

- \$0; \$150,000
  > This finds no gain because the distribution comes more than 2 years after the contribution. That ends the disguised sale presumption, but §737 still applies within 7 years.
- \$50,000; \$150,000
  > This recognizes the §737 gain but limits the equipment's basis to Sam's outside basis before the gain. The gain increases his outside basis first, to \$200,000.
- [o] \$50,000; \$180,000
  > Section 737 taxes the lesser of \$50,000 or the \$250,000 net precontribution gain. The gain raises Sam's basis to \$200,000, and the equipment takes Grizzly's \$180,000 basis.
- \$125,000; \$200,000
  > This treats the distribution as a disguised sale of half the land. A distribution more than 2 years after a contribution is presumed not to be part of a sale.

The distribution comes more than 2 years after the contribution, so it is presumed not to be a disguised sale. It is within 7 years, though, and Grizzly still holds Sam's appreciated land, so §737 applies. Sam recognizes the lesser of the equipment's \$200,000 value minus his \$150,000 outside basis (\$50,000) or his \$250,000 net precontribution gain. The \$50,000 gain raises his outside basis to \$200,000, the equipment takes the lesser of Grizzly's \$180,000 basis or that \$200,000, and his outside basis falls to \$20,000. Grizzly's basis in the land rises to \$200,000.

</MultipleChoice>

<MultipleChoice id="MCQ-TCP-00635">

Alex retires from Grizzly Partners, a manufacturer in which capital is a material income-producing factor. Grizzly has no receivables, inventory, or liabilities. In complete liquidation of his interest, he receives \$300,000 of cash: \$180,000 for his share of land and cash and \$120,000 for goodwill, for which the partnership agreement provides no payment. His outside basis is \$150,000. What amounts of ordinary income and capital gain does Alex report, respectively?

- [o] \$0; \$150,000
  > Because capital is material to Grizzly's business, the goodwill payment is a §736(b) payment for partnership property, like the rest, so Alex has a capital gain of \$300,000 - \$150,000.
- \$0; \$300,000
  > This treats the whole payment as gain. A §736(b) payment is a distribution, so Alex first recovers his \$150,000 outside basis.
- \$120,000; \$30,000
  > This treats the goodwill payment as a §736(a) payment. That rule applies only to a general partner in a partnership in which capital is not a material income-producing factor.
- \$300,000; \$0
  > This treats the whole buyout as a guaranteed payment. Payments for a partner's share of partnership property are §736(b) distributions.

Goodwill falls under §736(a) only when capital is not a material income-producing factor and the retiring partner is a general partner. Grizzly is a manufacturer, so every payment for Alex's share of its property, goodwill included, is a §736(b) distribution, whether or not the agreement mentions goodwill. The \$300,000 exceeds his \$150,000 outside basis by \$150,000, a capital gain, because Grizzly has no hot assets. Grizzly gets no deduction for any of the payments.

</MultipleChoice>
