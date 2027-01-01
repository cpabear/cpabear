---
uid: bar-managing-receivables-inventory-and-payables
description: "Credit policy, factoring, EOQ, reorder points, and the cost of missing a trade discount. Free BAR chapter with practice questions."
---

# Managing Receivables, Inventory, and Payables

<Picture name="working-capital-pipes" />

Receivables, inventory, and payables hold most of a company's working capital, and most of the decisions that change it are made there. Every credit term offered to a customer, every order placed with a supplier, and every day a bill is left unpaid moves cash into or out of the business. Each decision is a trade-off. Looser credit wins sales but ties up money and invites bad debts, larger inventories avoid stockouts but cost money to hold, and paying suppliers later keeps cash longer but can give up discounts worth far more than a bank loan costs.

This chapter continues [Working Capital Management](./working-capital-management.md), which measures working capital, compares the conservative, matching, and aggressive strategies, and shows how the [cash conversion cycle](./working-capital-management.md#the-cash-conversion-cycle) turns days of receivables, inventory, and payables into dollars. The blueprint task is the same, at the **Analysis** skill level: "Compare various strategies for managing the working capital of an entity." Here the levers that shorten the cycle (collecting faster, holding less inventory, and paying later) get their prices. The chapter takes receivables, inventory, and payables in turn, including the short-term financing each one can provide and how to compare those sources by their effective rates. An integrated case then weighs six ways to fund a new product line and makes a recommendation, and the chapter closes with a summary, common traps, and practice questions.

<Picture name="camp-gear" />

The examples continue with **Panda Industries**, a distributor of outdoor gear whose full figures are in [Working Capital and How It Is Measured](./working-capital-management.md#working-capital-and-how-it-is-measured). Its sales, all on credit, are \$36,500,000 a year, or \$100,000 a day, and its cost of goods sold is \$25,550,000, or \$70,000 a day. Its contribution margin is 20% of sales, so its variable cost ratio is 80%. On average it carries \$4,500,000 of receivables (45 days of sales), \$6,300,000 of inventory (90 days of cost of goods sold), and \$2,800,000 of accounts payable (40 days), and its current ratio is 2.00 (\$12,000,000 of current assets against \$6,000,000 of current liabilities). Panda follows the matching strategy: equity and long-term debt at 8% finance its fixed assets and permanent current assets, and a bank line finances a seasonal build-up of current assets that peaks at \$4,000,000 in the third quarter and is repaid to zero each first quarter.

---

## Managing Receivables {/* #managing-receivables */}

**Credit policy** has four parts: credit standards (who gets credit), credit terms (how long, and whether there is a discount for paying early), credit limits, and collection policy (how hard to pursue late payers). Looser policy raises sales but also raises bad debts, collection costs, and the money tied up in receivables. Tighter policy does the reverse.

<MultipleChoice id="MCQ-BAR-00384">

Grizzly Inc. decides to sell on credit to customers with weaker credit ratings, whom it previously required to pay cash on delivery. Its terms remain net 30. Which part of its credit policy has Grizzly changed, and what is the most likely effect on its bad debts, respectively?

- Collection policy; increase
  > Collection policy is how hard Grizzly pursues late payers, which has not changed. Deciding who may buy on credit is a credit standard.
- Credit terms; increase
  > Credit terms set how long customers have to pay and whether there is a discount for paying early. Grizzly's terms remain net 30.
- Credit standards; decrease
  > The part changed is right, but extending credit to riskier customers raises bad debts. Tighter standards would lower them.
- [o] Credit standards; increase
  > Credit standards decide who gets credit. Loosening them adds sales, but the new customers default more often, so bad debts rise.

Credit policy has four parts: credit standards (who gets credit), credit terms (how long, and whether there is a discount), credit limits (how much each customer may owe), and collection policy (how hard to pursue late payers). Selling on credit to customers who once had to pay cash loosens Grizzly's standards. Looser policy raises sales but also raises bad debts, collection costs, and the money tied up in receivables, so the change pays only if the added contribution margin exceeds those costs.

```drawing
id: FIG-BAR-00319
# Looser standards bring sales, and costs along with them
text: What Grizzly gains: More sales, and their contribution margin. What it takes on: More bad debts; More collection work; More money tied up in receivables.
buckets
- What Grizzly gains
  - More sales, and their contribution margin
- What it takes on
  - __More bad debts__
  - More collection work
  - More money tied up in receivables
```

</MultipleChoice>

### Analyzing a Change in Credit Policy {/* #analyzing-a-change-in-credit-policy */}

<Picture name="scale" />

A credit policy change is worth making only if the profit it adds exceeds the costs it adds. The analysis has up to five lines:

1. **Incremental contribution margin**: the change in sales × the contribution margin ratio. Fixed costs do not change.
2. **Change in bad debts**: new bad debts on all sales less the current bad debts.
3. **Carrying cost of receivables**: the change in the investment in receivables × the required rate of return. The investment is the receivable balance × the variable cost ratio, because the company has spent only the variable cost of the goods it sold on credit. If a question applies the rate to the full balance, follow the question.
4. **Cost of discounts**: discount % × the share of sales that takes it × sales.
5. **Other costs**, such as collection costs.

Panda's terms are now net 30. Its customers take 45 days on average, and bad debts are 1% of sales. It requires a 10% pre-tax return on money tied up in working capital, and its contribution margin is 20%. The sales manager offers two proposals:

- **Proposal A: net 60.** Lengthen terms and accept riskier customers. Sales rise 10% to \$40,150,000, DSO rises to 75 days, bad debts rise to 2% of all sales, and collection costs rise by \$100,000.
- **Proposal B: 1/10, net 30.** Offer a 1% discount for payment within 10 days. Customers buying 40% of sales take it and pay on day 10; the rest pay in 50 days on average, so DSO falls to 34 days (0.4 × 10 + 0.6 × 50). Sales are unchanged, and bad debts fall to 0.8% of sales.

<Picture name="waiting-bill" />

The supporting figures:

- **A:** Receivables become \$40,150,000 ÷ 365 × 75 = \$8,250,000, an investment of \$6,600,000 at 80%, against \$3,600,000 now (\$4,500,000 × 80%). The \$3,000,000 increase costs \$300,000 at 10%. Bad debts become \$803,000 (2% × \$40,150,000), up \$438,000 from \$365,000.
- **B:** Receivables fall to \$3,400,000 (34 days × \$100,000), an investment of \$2,720,000. The \$880,000 decrease saves \$88,000. Discounts cost 1% × 40% × \$36,500,000 = \$146,000. Bad debts fall to \$292,000, saving \$73,000.

| Item | A: Net 60 | B: 1/10, net 30 |
|---|---:|---:|
| Incremental contribution margin | \$730,000 | \$0 |
| Change in bad debts | (\$438,000) | \$73,000 |
| Carrying cost of receivables | (\$300,000) | \$88,000 |
| Collection costs | (\$100,000) | \$0 |
| Cost of discounts | \$0 | (\$146,000) |
| **Change in pretax income** | **(\$108,000)** | **\$15,000** |

Proposal A grows sales by \$3,650,000 and still loses money: the longer terms apply to every customer, so the carrying cost falls on all the receivables, and the new customers pay slowly and default more often. Counting only the contribution margin and the bad debts (\$292,000) would approve it, which is the classic error. Proposal B adds a little income and frees \$1,100,000 of cash, but its benefit rests on the bad debt estimate: without the \$73,000 saving, it would lose \$58,000. Skipping a 1/10, net 30 discount costs a customer about 18.4% a year (see [The Cost of Skipping a Trade Discount](#the-cost-of-skipping-a-trade-discount)), so customers who can borrow for less have reason to take it, which supports the 40% estimate. Watch for customers who take the discount and pay late anyway; enforcing the terms is part of the policy.

<MultipleChoice id="MCQ-BAR-00385">

Polar Inc. has annual credit sales of \$18,250,000, days sales outstanding of 30, bad debts of 1% of sales, and variable costs of 75% of sales. It requires a 12% pretax return on its investment in receivables. A proposal to lengthen terms and accept riskier customers would raise sales by 10%, days sales outstanding to 50, and bad debts to 1.5% of all sales, without changing fixed costs. Using a 365-day year, by how much would the proposal increase Polar's annual pretax income?

- \$187,625
  > This charges the 12% return on the full \$1,250,000 increase in receivables (\$150,000). Polar has invested only the variable cost of the goods sold on credit, 75% of the balance, so the carrying cost is \$112,500.
- [o] \$225,125
  > The added contribution margin of \$456,250 (25% × \$1,825,000), less \$118,625 of added bad debts and \$112,500 of carrying cost on the added investment in receivables.
- \$316,375
  > This charges the 1.5% bad debt rate only on the new sales (\$27,375). The higher rate applies to all of Polar's sales, so bad debts rise from \$182,500 to \$301,125, an increase of \$118,625.
- \$337,625
  > This leaves out the carrying cost of the larger receivables. Money tied up for 50 days instead of 30 has a cost at Polar's 12% required return.

Sales would rise by \$1,825,000 to \$20,075,000, or \$55,000 a day. Receivables would rise from \$1,500,000 (30 days × \$50,000) to \$2,750,000 (50 days × \$55,000), an increase of \$1,250,000, of which Polar's investment is 75%, or \$937,500.

| Item | Amount |
|---|---:|
| Incremental contribution margin (\$1,825,000 × 25%) | \$456,250 |
| Added bad debts (\$301,125 - \$182,500) | (118,625) |
| Carrying cost of receivables (\$937,500 × 12%) | (112,500) |
| Change in pretax income | \$225,125 |

The proposal pays, but about half of its added contribution margin goes to bad debts and carrying costs, which fall on all customers, not just the new ones.

```drawing
id: FIG-BAR-00320
# About half of the added margin never reaches income
text: A bar. Added contribution margin: $456,250: $118,625 (bad debts), $112,500 (carrying cost) and $225,125 (added income).
stack max=456250 Added contribution margin: $456,250
- gray 118625 $118,625 ;; Bad debts
- gray 112500 $112,500 ;; Carrying cost
- green 225125 $225,125 ;; Added income
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00386">

Grizzly Inc. has annual credit sales of \$14,600,000, days sales outstanding of 50, and variable costs of 70% of sales. It requires a 12% pretax return on its investment in receivables. Under proposed terms of 2/10, net 45, customers making half of its sales would take the discount and pay on day 10, the rest would keep paying in 50 days, and bad debts would fall from 1.2% to 0.9% of sales. Sales would not change. Using a 365-day year, by how much would the new terms increase (decrease) Grizzly's annual pretax income?

- (\$181,000)
  > This charges the 2% discount on all sales, \$292,000. Only the customers who pay within 10 days take it: 2% × 50% × \$14,600,000 = \$146,000.
- (\$78,800)
  > This leaves out the drop in bad debts, 0.3% × \$14,600,000 = \$43,800 a year.
- [o] (\$35,000)
  > The carrying cost saved (\$67,200) and the bad debts saved (\$43,800) fall short of the \$146,000 of discounts by \$35,000.
- \$111,000
  > This counts the savings but not the cost of the discounts, which is the main cost of offering them.

Days sales outstanding falls to 0.5 × 10 + 0.5 × 50 = 30 days, so receivables fall from \$2,000,000 (50 × \$40,000 a day) to \$1,200,000. The investment in receivables, at the 70% variable cost ratio, falls by \$560,000.

| Item | Amount |
|---|---:|
| Carrying cost saved (\$560,000 × 12%) | \$67,200 |
| Bad debts saved (\$175,200 - \$131,400) | 43,800 |
| Cost of discounts (2% × 50% × \$14,600,000) | (146,000) |
| Change in pretax income | (\$35,000) |

The new terms would free \$800,000 of cash but lower pretax income. A discount pays only when the faster collections and lower bad debts are worth more than the discounts customers take.

```drawing
id: FIG-BAR-00321
# The discounts cost more than they save
text: Bars to compare. Given up in discounts: $146,000. Saved: $111,000: $67,200 (carrying cost), $43,800 (bad debts) and $35,000 (less income).
stack max=146000 Given up in discounts
- gray 146000 $146,000
stack max=146000 Saved: $111,000
- green 67200 $67,200 ;; Carrying cost
- green 43800 $43,800 ;; Bad debts
- (hatch) 35000 $35,000 ;; Less income
```

</MultipleChoice>

### Financing with Receivables: Factoring Versus a Line of Credit {/* #financing-with-receivables-factoring-versus-a-line-of-credit */}

<Picture name="note-for-cash" />

Receivables can raise cash before customers pay. **Pledging** uses them as collateral for a loan; the company keeps the receivables and the credit risk. **Factoring** sells them to a factor, which collects from the customers. **Without recourse**, the factor bears the credit losses; **with recourse**, the seller does. A factor typically charges a fee on the receivables it buys, holds back a reserve against returns and disputes, and charges interest on the cash it advances before customers pay.

Panda needs about \$4,050,000 to carry its receivables and compares two sources.

**Factoring without recourse.** The factor charges a 1.5% fee on the \$36,500,000 of receivables it buys each year, holds a 10% reserve, and advances the other 90% of the \$4,500,000 average balance, \$4,050,000, at 10% interest. Because the factor takes over credit checking and bears the losses, Panda saves \$200,000 of credit department costs and its \$365,000 of bad debts.

| Item | Annual amount |
|---|---:|
| Factoring fee (1.5% × \$36,500,000) | \$547,500 |
| Interest on the advance (10% × \$4,050,000) | \$405,000 |
| Credit department costs saved | (\$200,000) |
| Bad debts saved | (\$365,000) |
| **Net annual cost** | **\$387,500** |

The effective annual cost is \$387,500 ÷ \$4,050,000 = **9.57%**. Leaving out the savings would make it look like 23.52%, a common error. The reserve is not a cost; Panda receives it as customers pay.

**Bank line of credit.** The bank charges 6% and requires a **compensating balance** of 10% of the amount borrowed, kept in a non-interest-bearing account. Panda keeps no other balance at this bank, so to have \$4,050,000 to use, it must borrow \$4,500,000 and leave \$450,000 on deposit. Interest is \$270,000, and the effective annual cost is \$270,000 ÷ \$4,050,000 = **6.67%**, the same as 6% ÷ (1 - 0.10). The 6% short-term rate in the [strategy comparison](./working-capital-management.md#comparing-the-three-strategies-at-panda-industries) was this line's stated rate. If Panda already kept \$450,000 at the bank for its own operating needs, the compensating balance would cost nothing extra and the effective rate would be 6%.

Banks add other terms that raise the effective rate. Each is handled the same way: annual cost divided by the money the borrower can actually use.

| Terms of a 6% bank loan | Effective annual rate |
|---|---:|
| No compensating balance, interest paid at maturity | 6.00% |
| 10% compensating balance | 6.67% |
| 10% compensating balance, plus a 0.5% commitment fee on the unused \$1,500,000 of a \$6,000,000 line | 6.85% |
| Discounted: interest deducted up front, 6% ÷ (1 - 0.06) | 6.38% |
| Discounted with a 10% compensating balance, 6% ÷ (1 - 0.06 - 0.10) | 7.14% |

<Picture name="bank" />

The line costs 6.67% against 9.57% for factoring, a difference of about \$117,500 a year on \$4,050,000. Factoring could still be the better choice for a company that cannot get a bank line, or that values handing off credit risk and collections, but on cost alone Panda should use the line.

```drawing
id: FIG-BAR-00081
# Counting what factoring saves makes it far cheaper
text: The yearly cost of $4,050,000 for Panda Industries. The bank line costs 6.67%. Factoring costs 9.57% once the savings on credit work and bad debts are counted, and would look like 23.52% without them.
columns h=380 %
- gray Bank line | 6.67%
- green Factoring | 9.57%
- gray Factoring without // its savings | 23.52%
```

<MultipleChoice id="MCQ-BAR-00387">

Polar Inc. sells \$12,000,000 of receivables a year to a factor without recourse, and its average receivables balance is \$1,500,000. The factor charges a fee of 2% of the receivables it buys, holds back a 10% reserve, and charges 9% interest on the cash it advances. Factoring would let Polar close its credit department, saving \$90,000 a year, and avoid bad debts of \$120,000 a year. What is the effective annual cost of factoring?

- [o] 11.22%
  > The net cost is \$240,000 of fees plus \$121,500 of interest, less \$210,000 of savings, or \$151,500, on an advance of \$1,350,000.
- 12.22%
  > This charges interest on the full \$1,500,000 of receivables. The factor holds back a 10% reserve and advances only \$1,350,000, so interest is \$121,500.
- 20.11%
  > This subtracts the credit department savings but not the \$120,000 of bad debts that the factor absorbs, which it does because the sale is without recourse.
- 26.78%
  > This leaves out both savings. Without recourse, the factor takes over credit checking and bears the losses, so Polar saves \$210,000 a year.

| Item | Annual amount |
|---|---:|
| Factoring fee (2% × \$12,000,000) | \$240,000 |
| Interest on the advance (9% × \$1,350,000) | 121,500 |
| Credit department costs saved | (90,000) |
| Bad debts saved | (120,000) |
| Net annual cost | \$151,500 |

The effective annual cost is \$151,500 ÷ \$1,350,000 = 11.22%: annual cost, net of savings, divided by the money Polar can actually use. The reserve is not a cost, because Polar receives it as customers pay.

```drawing
id: FIG-BAR-00322
# The cost goes over the cash that Polar can use
text: A bar. Average receivables sold: $1,500,000: $1,350,000 (advanced to Polar) and $150,000 (reserve). $151,500 ÷ $1,350,000 = 11.22%.
stack max=1500000 Average receivables sold: $1,500,000
- green 1350000 $1,350,000 ;; Advanced to Polar
- (hatch) 150000 $150,000 ;; Reserve
small $151,500 ÷ $1,350,000 = 11.22%
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00388">

Kodiak Partners borrows \$3,000,000 for a full year on its \$5,000,000 bank line at 8%, with interest paid at maturity. The bank charges a commitment fee of 0.5% on the unused portion of the line and requires a compensating balance of 10% of the amount borrowed. The \$400,000 that Kodiak already keeps at the bank to pay its bills counts toward the requirement. What is the effective annual cost of the borrowing?

- 8.00%
  > This is the stated rate. The \$10,000 commitment fee on the unused \$2,000,000 is also a cost of the borrowing.
- [o] 8.33%
  > Interest of \$240,000 plus a commitment fee of \$10,000 (0.5% × \$2,000,000) is \$250,000, on \$3,000,000 that Kodiak can fully use.
- 8.83%
  > This charges the commitment fee on the whole \$5,000,000 line. The fee applies only to the unused \$2,000,000.
- 9.26%
  > This reduces the usable funds by a \$300,000 compensating balance. Kodiak already keeps \$400,000 at the bank for its own needs, so the requirement costs it nothing extra.

The effective annual cost is the annual cost divided by the money the borrower can actually use. Interest is 8% × \$3,000,000 = \$240,000, and the commitment fee is 0.5% × (\$5,000,000 - \$3,000,000) = \$10,000, a total of \$250,000. The compensating balance would be \$300,000, but Kodiak keeps \$400,000 at the bank anyway, so it can use all \$3,000,000: \$250,000 ÷ \$3,000,000 = 8.33%. Had Kodiak kept no other money at the bank, it could have used only \$2,700,000, and the cost would have been 9.26%.

```drawing
id: FIG-BAR-00323
# Each part of the line has a cost of its own
text: A bar. The bank line: $5,000,000: $3,000,000 borrowed (8% interest: $240,000) and $2,000,000 unused (0.5% fee: $10,000). The $300,000 balance is at the bank anyway, so $250,000 ÷ $3,000,000 = 8.33%.
stack max=5000000 The bank line: $5,000,000
- green 3000000 $3,000,000 borrowed ;; 8% interest: $240,000
- gray 2000000 $2,000,000 unused ;; 0.5% fee: $10,000
small The $300,000 balance is at the bank anyway, so $250,000 ÷ $3,000,000 = 8.33%.
```

</MultipleChoice>

### Setting Credit Standards: The Five Cs of Credit {/* #setting-credit-standards-the-five-cs-of-credit */}

The credit policy analysis prices a change in standards for customers as a group. Deciding whether one customer meets the standards takes judgment, and credit managers organize it around the **five Cs of credit**:

| C | Question it answers | Typical evidence |
|---|---|---|
| Character | Will the customer try to pay? | Payment history, credit reports, trade references |
| Capacity | Can it pay from the cash its business generates? | Cash flow from operations, debt service coverage |
| Capital | How large a financial cushion does it have? | Equity, debt-to-equity ratio |
| Collateral | What secures the debt if it does not pay? | Assets pledged as security |
| Conditions | How will the economy and its industry affect it? | Industry trends, the economic outlook |

Character is about willingness to pay and capacity about ability. A customer with a spotless record can still fail to pay if its operations stop producing cash.

Suppose a sporting goods chain asks Panda for \$200,000 of credit. It has paid other suppliers on time for years (character), and its equity is strong (capital). But its operating cash flow barely covers its loan payments (capacity), and a warm winter has cut sales across its industry (conditions). Panda's credit manager approves a \$50,000 limit, to be reviewed when the chain's cash flow recovers. Loosening standards means accepting customers who are weaker on one or more of the Cs, which is part of why Proposal A's bad debt rate doubled.

<MultipleChoice id="MCQ-BAR-00389">

A customer seeking a higher credit limit from Grizzly Inc. has paid on time for ten years, has equity that is large relative to its debt, and is in a growing industry. However, its operating cash flow is negative, and it draws on its bank line to meet payroll. Which of the five Cs of credit should be Grizzly's main concern?

- Character
  > Ten years of paying on time is strong evidence of character, the customer's willingness to pay.
- Capital
  > Capital is the financial cushion, such as equity. The customer's equity is large relative to its debt.
- Conditions
  > Conditions are the economic and industry outlook. A growing industry is a favorable condition.
- [o] Capacity
  > Capacity is the ability to pay from the cash the business generates. Negative operating cash flow and borrowing to meet payroll show that this ability is weak.

The five Cs separate the questions a credit decision must answer. This customer scores well on character (its payment record), capital (its equity), and conditions (a growing industry), but it is not generating cash from operations and is borrowing to cover payroll, so its capacity to pay is in doubt. A good payment history shows willingness, not ability: if its bank tightens credit, the customer may be unable to pay however willing it is. Grizzly might hold the limit where it is or ask for collateral before raising it.

```drawing
id: FIG-BAR-00324
# A good record, but little cash coming in to pay with
text: A table. Character: Ten years of paying on time. Capacity: Negative operating cash flow. Capital: Equity large next to its debt. Collateral: Not mentioned. Conditions: Growing industry.
table The five Cs | This customer
- Character | Ten years of paying on time
- Capacity | __=yellow Negative operating cash flow__
- Capital | Equity large next to its debt
- Collateral | Not mentioned
- Conditions | Growing industry
[phone]
table The five Cs | This customer
- Character | Pays on time
- Capacity | __=yellow Negative cash flow__
- Capital | Large equity
- Collateral | Not mentioned
- Conditions | Growing industry
```

</MultipleChoice>

### Monitoring Receivables: Aging Schedules and Seasonal Sales {/* #monitoring-receivables-aging-schedules-and-seasonal-sales */}

<Picture name="aging-piles" />

Once credit is granted, the credit manager watches how customers pay. DSO sums that up in one number; an **aging schedule** shows the detail by sorting receivables by how long they have been outstanding. Panda's aging schedule at a recent month-end, under its terms of net 30, looks like this:

| Age | Amount | Percent of total |
|---|---:|---:|
| 0-30 days | \$3,150,000 | 70% |
| 31-60 days | \$900,000 | 20% |
| 61-90 days | \$315,000 | 7% |
| Over 90 days | \$135,000 | 3% |
| **Total** | **\$4,500,000** | **100%** |

Under net 30 terms, everything older than 30 days is past due, here 30% of Panda's receivables. A growing share in the older columns warns of slow payers before DSO moves much, and the oldest balances are the likeliest to become bad debts.

DSO computed from a year-end balance can mislead when sales are seasonal, because it divides receivables by the year's average daily sales, while the receivables come from the most recent sales. If a company's customers pay in 30 days and its sales in the last month of the year run at twice its average daily rate, its year-end receivables equal 60 days of average sales, and DSO reads 60 even though no customer pays late. A company whose year ends in its slow season shows the reverse, a DSO that flatters its collections. In a seasonal business, judge collections by comparing receivables with the recent sales that produced them.

<MultipleChoice id="MCQ-BAR-00390">

Polar Inc. sells on terms of net 30. Its aging schedule at December 31, Year 2, shows:

| Age | Amount |
|---|---:|
| 0-30 days | \$1,400,000 |
| 31-60 days | 350,000 |
| 61-90 days | 175,000 |
| Over 90 days | 175,000 |
| Total | \$2,100,000 |

Polar's days sales outstanding is 42. What percentage of Polar's receivables is past due?

- 8.3%
  > This counts only the balances over 90 days old. Under net 30 terms, every balance more than 30 days old is past due.
- 16.7%
  > This counts only the balances over 60 days old. The 31-60 day column is past due too, because Polar's terms are net 30.
- [o] 33.3%
  > Balances more than 30 days old total \$350,000 + \$175,000 + \$175,000 = \$700,000, and \$700,000 ÷ \$2,100,000 = 33.3%.
- 66.7%
  > This is the share that is current, \$1,400,000 ÷ \$2,100,000. Those balances are within the 30-day terms.

Under net 30 terms, a receivable is past due once it is more than 30 days old, so the last three columns, \$700,000 in all, are past due: one-third of the \$2,100,000 balance. The DSO of 42 days suggests that customers take 12 days beyond terms on average, but only the aging schedule shows how the late balances are spread, and the \$175,000 over 90 days old deserves the closest look for collectibility.

```drawing
id: FIG-BAR-00325
# Everything over 30 days old is past due
text: Receivables by their age: $1,400,000 at 0-30 days, $350,000 at 31-60 days, $175,000 at 61-90 days, and $175,000 over 90 days. The last three are past due, $700,000 in all, a third of the $2,100,000.
columns h=360 $
- gray 0-30 | 1400000
- green 31-60 | 350000
- green 61-90 | 175000
- green Over 90 | 175000
small Receivables, by their age in days. The green ones are $700,000, a third of the $2,100,000.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00391">

Sun Bear Sporting's sales peak at the end of its fiscal year. Its credit sales for the year are \$7,300,000, including \$2,700,000 in the last 90 days of the year and \$1,200,000 in the last 30 days. Its customers pay in 30 days, and none pays late. Using a 365-day year and annual sales, what days sales outstanding will Sun Bear's year-end receivables show?

- 30 days
  > This is how long customers take to pay. DSO divides the year-end balance by the year's average daily sales, and the balance reflects the seasonal peak.
- 40 days
  > This divides the year-end balance by the average daily sales of the last 90 days, \$30,000. DSO on annual sales uses the year's average, \$20,000 a day.
- [o] 60 days
  > Year-end receivables are the last 30 days' sales, \$1,200,000, and annual sales average \$20,000 a day: \$1,200,000 ÷ \$20,000 = 60 days.
- 135 days
  > This treats all \$2,700,000 of sales in the last 90 days as unpaid. Customers pay in 30 days, so only the last 30 days' sales are still owed.

Because customers pay in 30 days, the receivables at year-end are the last 30 days' sales, \$1,200,000. Divided by the year's average daily sales, \$7,300,000 ÷ 365 = \$20,000, that is 60 days, twice the actual collection period, because sales in the last month ran at \$40,000 a day, twice the average. Nothing is wrong with collections: measured against the recent sales that produced them, the receivables equal \$1,200,000 ÷ \$40,000 = 30 days.

```drawing
id: FIG-BAR-00326
# The same $1,200,000, measured in two kinds of days
text: Bars to compare. At the last month's sales of $40,000 a day: 30 days. At the year's average of $20,000 a day: 60 days.
stack max=60 At the last month's sales of $40,000 a day
- gray 30 30 days
stack max=60 At the year's average of $20,000 a day
- green 60 60 days
```

</MultipleChoice>

---

## Managing Inventory {/* #managing-inventory */}

<Picture name="warehouse" />

Inventory is often the largest and slowest current asset, as it is for Panda. Holding more avoids stockouts and lets the company order in efficient quantities; holding less frees cash and cuts storage, insurance, and obsolescence costs. Three tools manage that balance.

### Economic Order Quantity {/* #economic-order-quantity */}

The **economic order quantity (EOQ)** is the order size that minimizes the total of ordering costs and holding costs:

$$
EOQ = \sqrt{\frac{2DS}{H}}
$$

$D$ is annual demand in units, $S$ is the cost of placing and receiving one order, and $H$ is the cost of holding one unit for a year.

Panda sells 40,000 units a year of its best-selling tent, which costs \$25. Each order costs \$250 to place, receive, and inspect. Holding a tent for a year costs 20% of its cost, \$5: 10% for the money tied up and 10% for storage, insurance, and shrinkage.

$$
EOQ = \sqrt{\frac{2 \times 40{,}000 \times 250}{5}} = \sqrt{4{,}000{,}000} = 2{,}000 \text{ units}
$$

| Order size | Orders a year | Ordering cost | Average inventory | Holding cost | Total |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 40 | \$10,000 | 500 | \$2,500 | \$12,500 |
| **2,000** | **20** | **\$5,000** | **1,000** | **\$5,000** | **\$10,000** |
| 4,000 | 10 | \$2,500 | 2,000 | \$10,000 | \$12,500 |

<Picture name="eoq-order-cycle" />

At the EOQ, ordering cost equals holding cost. The total cost curve is flat near the minimum, so doubling or halving the order size raises cost by only 25% here. The model assumes steady demand, a constant cost per order, and no quantity discounts.

When a supplier offers a discount for larger orders, the EOQ is no longer the whole answer, because the price now depends on the order size. Compare the price savings with the change in ordering and holding costs. Suppose Panda's tent supplier offers 1% off orders of 4,000 tents or more. The discount saves \$10,000 a year (1% × \$25 × 40,000). The table shows that ordering 4,000 at a time raises ordering and holding costs from \$10,000 to \$12,500, an increase of \$2,500, so the larger orders leave Panda \$7,500 a year ahead. (The lower price also trims the holding cost slightly, because part of it is a percentage of the tent's cost; ignoring that, as here, understates the gain a little.)

```drawing
id: FIG-BAR-00082
# Cost is lowest where the two lines cross
text: Panda Industries' yearly cost for its tents, by order size. The cost of ordering falls as orders get larger, and the cost of holding rises. They cross at 2,000 tents, $5,000 each, where the total is lowest at $10,000. At 1,000 or 4,000 tents the total is $12,500.
chart h=520 x=0..4 y=0..15000:5000 $ xt="0 0, 1 1, 2 2, 3 3, 4 4"
- line gray 0.8,12500 0.9,11111 1,10000 1.15,8696 1.3,7692 1.5,6667 1.75,5714 2,5000 3,3333 4,2500 at=0.3,7300 ;; Ordering
- line dark 0,0 4,10000 at=3.1,4500 ;; Holding
- line green 0.8,14500 0.9,13361 1,12500 1.15,11571 1.3,10942 1.5,10417 1.75,10089 2,10000 3,10833 4,12500 at=2.9,14000 ;; Total
- dot dark 2,5000
- dot green 2,10000 at=1.75,12200 ;; $10,000
small Yearly cost, by thousands of tents
[phone]
chart h=560 x=0..4 y=0..15000:5000 $ xt="0 0, 1 1, 2 2, 3 3, 4 4"
- line gray 0.8,12500 0.9,11111 1,10000 1.15,8696 1.3,7692 1.5,6667 1.75,5714 2,5000 3,3333 4,2500 at=0.1,6500 ;; Ordering
- line dark 0,0 4,10000 at=2.85,5300 ;; Holding
- line green 0.8,14500 0.9,13361 1,12500 1.15,11571 1.3,10942 1.5,10417 1.75,10089 2,10000 3,10833 4,12500 at=2.9,14000 ;; Total
- dot dark 2,5000
- dot green 2,10000 at=1.6,12500 ;; $10,000
small Yearly cost, by thousands of tents
```

<MultipleChoice id="MCQ-BAR-00392">

Kodiak Partners uses 48,000 units of a part a year, evenly, at \$25 a unit. Each order costs \$75, and holding a unit for a year costs \$5 at any price. Kodiak orders the economic order quantity, but its supplier offers a 1% discount on orders of 4,000 units or more. By how much would ordering 4,000 units at a time reduce Kodiak's total annual cost of purchases, ordering, and holding?

- \$5,000
  > This counts the discount and the higher holding cost but not the lower ordering cost. Placing 12 orders a year instead of 40 saves \$2,100.
- [o] \$7,100
  > The discount saves \$12,000 and ordering cost falls by \$2,100 (from \$3,000 to \$900), while holding cost rises by \$7,000 (from \$3,000 to \$10,000).
- \$12,000
  > This is the discount alone (1% × \$25 × 48,000). Larger orders also change ordering and holding costs, and together those rise by \$4,900.
- \$14,100
  > This adds the ordering cost saved to the discount but ignores the higher holding cost of an average inventory of 2,000 units instead of 600.

The EOQ is $\sqrt{2 \times 48{,}000 \times 75 \div 5} = \sqrt{1{,}440{,}000} = 1{,}200$ units. Compare the two order sizes:

| Order size | Orders a year | Ordering cost | Average inventory | Holding cost | Total |
|---:|---:|---:|---:|---:|---:|
| 1,200 | 40 | \$3,000 | 600 | \$3,000 | \$6,000 |
| 4,000 | 12 | 900 | 2,000 | 10,000 | 10,900 |

Ordering and holding costs rise by \$4,900, but the discount saves \$12,000 on purchases, so the larger orders reduce total cost by \$7,100 a year. The EOQ minimizes ordering and holding costs only when the price does not depend on the order size; a quantity discount adds a third cost to compare.

```drawing
id: FIG-BAR-00327
# The discount more than pays for the bigger orders
text: A bar. Saved on purchases: $12,000: $4,900 (more ordering and holding cost) and $7,100 (lower total cost).
stack max=12000 Saved on purchases: $12,000
- gray 4900 $4,900 ;; More ordering and holding cost
- green 7100 $7,100 ;; Lower total cost
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00393">

Grizzly Inc. uses 36,000 units a year of a part that costs \$40 a unit. Each order costs \$200 to place and receive, and holding a unit in inventory for a year costs 25% of its cost. The supplier delivers in 6 days. If Grizzly orders the economic order quantity, what is its total annual cost of ordering and holding the part?

- \$6,000
  > This is either the ordering cost or the holding cost alone. At the economic order quantity the two are equal, and the total is their sum.
- [o] \$12,000
  > The economic order quantity is 1,200 units, so Grizzly places 30 orders costing \$6,000 and holds 600 units on average at \$10 each, another \$6,000.
- \$18,000
  > This charges holding cost on the full order of 1,200 units. Inventory falls from 1,200 units to zero between orders, so the average held is 600 units.
- \$24,000
  > This uses the part's \$40 cost as its annual holding cost, which makes the EOQ $\sqrt{2 \times 36{,}000 \times 200 \div 40} = 600$ units and the ordering and holding costs \$12,000 each. Holding a unit costs 25% of \$40, or \$10 a year.

The holding cost is 25% × \$40 = \$10 a unit, so EOQ = $\sqrt{2 \times 36{,}000 \times 200 \div 10} = \sqrt{1{,}440{,}000} = 1{,}200$ units. Grizzly orders 36,000 ÷ 1,200 = 30 times a year, for an ordering cost of 30 × \$200 = \$6,000, and its average inventory is 1,200 ÷ 2 = 600 units, for a holding cost of 600 × \$10 = \$6,000. The total is \$12,000. The 6-day delivery time affects the reorder point, not the order size.

```drawing
id: FIG-BAR-00328
# Inventory averages half of an order
text: Inventory over three of the year's 30 orders. Each time, it falls from 1,200 units to zero, and the next order brings it back to 1,200, so it averages 600 units.
chart h=420 x=0..3 y=0..1200:600 xt="0 Order, 1 Order, 2 Order, 3 Order"
- line dark 0,1200 1,0 1,1200 2,0 2,1200 3,0
- line green 0,600 3,600
small Three of the year's 30 orders. Ordering costs $6,000 a year, and holding an average of 600 units at $10 costs $6,000.
```

</MultipleChoice>

#### How the EOQ Responds to Change {/* #how-the-eoq-responds-to-change */}

<Picture name="packages" />

Because the EOQ is a square root, it moves less than its inputs. Doubling annual demand or the cost per order raises the EOQ by only about 41%, since the square root of 2 is about 1.414, and doubling the holding cost cuts it by about 29%. To double the EOQ, demand or the cost per order must quadruple.

If demand for Panda's tent quadrupled to 160,000 units a year, the EOQ would only double:

$$
EOQ = \sqrt{\frac{2 \times 160{,}000 \times 250}{5}} = \sqrt{16{,}000{,}000} = 4{,}000 \text{ units}
$$

Panda would place 40 orders a year instead of 20, and its average inventory would rise from 1,000 tents to 2,000, while sales rose fourfold. That is one reason a growing company's inventory can rise more slowly than its sales.

The same logic runs in reverse for the cost per order. If Panda cut the cost of placing an order from \$250 to \$62.50, a quarter of the old cost, the EOQ would halve to 1,000 tents, and Panda would order twice as often while holding half as much. Lowering the cost per order is what makes the small, frequent deliveries of just-in-time, covered below, economical.

<MultipleChoice id="MCQ-BAR-00394">

Polar Inc.'s economic order quantity for a \$12 part is 2,000 units at annual demand of 50,000 units. Annual demand will rise to 200,000 units, with no change in the cost of placing an order or of holding a unit for a year. What is Polar's new economic order quantity?

- 2,000 units
  > This leaves the order size unchanged because the ordering and holding costs did not change. The EOQ also depends on demand, which quadruples.
- 3,464 units
  > This multiplies by the square root of 3, the ratio of the increase in demand (150,000 units) to the old demand. The EOQ depends on the new demand, four times the old.
- [o] 4,000 units
  > The EOQ varies with the square root of demand. Demand rises by a factor of 4, so the EOQ rises by a factor of 2.
- 8,000 units
  > This raises the EOQ in proportion to demand. Because the EOQ is a square root, quadrupling demand only doubles it.

Demand rises from 50,000 to 200,000 units, a factor of 4, and the EOQ rises by the square root of 4, a factor of 2: 2,000 × 2 = 4,000 units. Polar's orders rise from 25 a year (50,000 ÷ 2,000) to 50 (200,000 ÷ 4,000), and its average inventory from 1,000 units to 2,000. The part's \$12 cost would matter only through the holding cost, which does not change.

```drawing
id: FIG-BAR-00329
# Four times the demand needs orders only twice as large
text: A table. Annual demand, Now: 50,000; New: 200,000; Times: 4. Order size, Now: 2,000; New: 4,000; Times: 2. Orders a year, Now: 25; New: 50; Times: 2.
table | Now | New | Times
- Annual demand | 50,000 | 200,000 | 4
- Order size | 2,000 | 4,000 | __2__
- Orders a year | 25 | 50 | 2
```

</MultipleChoice>

### Reorder Point and Safety Stock {/* #reorder-point-and-safety-stock */}

The **reorder point** is the inventory level at which to place the next order:

$$
\text{Reorder point} = \text{Daily usage} \times \text{Lead time in days} + \text{Safety stock}
$$

<Picture name="tent-count" />

Panda sells tents on 250 days a year, 160 a day, and the supplier takes 5 days to deliver, so normal demand during the lead time is 800 tents. But demand during those 5 days varies: it is 800 tents 70% of the time, 1,000 tents 20% of the time, and 1,200 tents 10% of the time. **Safety stock** is extra inventory held against that uncertainty. When Panda runs short, it backorders the tents and pays \$2 a unit for rush shipping. With 20 orders a year, each level of safety stock has this annual cost:

| Safety stock | Reorder point | Expected shortage per order | Stockout cost | Holding cost | Total |
|---:|---:|---:|---:|---:|---:|
| 0 | 800 | 80 units | \$3,200 | \$0 | \$3,200 |
| **200** | **1,000** | **20 units** | **\$800** | **\$1,000** | **\$1,800** |
| 400 | 1,200 | 0 units | \$0 | \$2,000 | \$2,000 |

With no safety stock, Panda runs 200 short 20% of the time and 400 short 10% of the time, an expected 80 units per order (0.2 × 200 + 0.1 × 400). The best choice is 200 units, for a reorder point of 1,000. Going to 400 would cost \$1,000 more a year to hold and save only \$800 of rush shipping. The rule is marginal: add safety stock until the holding cost of the next block exceeds the stockout cost it saves. If a stockout meant a lost sale rather than a \$2 rush charge, the cost of running short would be several times higher and the full 400 units would pay.

```drawing
id: FIG-BAR-00083
# A safety stock of 200 tents costs the least
text: Panda Industries' yearly cost at three levels of safety stock. With none, running short costs $3,200. With 200 tents, running short costs $800 and holding them $1,000, for $1,800 in all. With 400 tents, holding them costs $2,000.
stack max=3200 No safety stock: $3,200
- gray 3200 ;; Running short
stack max=3200 200 tents: $1,800
- gray 800 $800 ;; Running short
- green 1000 $1,000 ;; Holding them
stack max=3200 400 tents: $2,000
- green 2000 ;; Holding them
```

<MultipleChoice id="MCQ-BAR-00395">

Kodiak Partners uses 12,000 units of a part evenly over 300 working days a year and places 10 orders a year with a 6-day lead time. Lead-time demand is 240 units with 60% probability, 300 with 30%, and 360 with 10%. Holding a unit of safety stock costs \$3 a year, and each unit short costs \$5 in rush shipping. What reorder point minimizes the expected annual cost of safety stock and stockouts?

- 120 units
  > This is the best level of safety stock, not the reorder point. The reorder point adds normal demand during the lead time, 40 units a day × 6 days = 240 units.
- 240 units
  > With no safety stock, Kodiak expects to run 30 units short per order, which costs \$1,500 a year in rush shipping, far more than the cost of holding safety stock.
- 300 units
  > Sixty units of safety stock cost \$480 a year (\$180 to hold and \$300 of expected stockouts). Holding 60 more costs another \$180 and saves the remaining \$300 of stockouts.
- [o] 360 units
  > With 120 units of safety stock, Kodiak never runs short, and holding them costs \$360 a year, the lowest total of the three levels.

Daily usage is 12,000 ÷ 300 = 40 units, so normal demand during the 6-day lead time is 240 units.

| Safety stock | Reorder point | Expected shortage per order | Stockout cost | Holding cost | Total |
|---:|---:|---:|---:|---:|---:|
| 0 | 240 | 30 units | \$1,500 | \$0 | \$1,500 |
| 60 | 300 | 6 units | 300 | 180 | 480 |
| 120 | 360 | 0 units | 0 | 360 | 360 |

With no safety stock, Kodiak runs 60 units short 30% of the time and 120 units short 10% of the time, an expected 30 units per order. Over 10 orders, that is 300 units a year, which cost \$1,500 at \$5 each. Each block of safety stock is worth adding while it saves more in stockouts than it costs to hold, so the reorder point is 360 units.

```drawing
id: FIG-BAR-00330
# Each step up in the reorder point saves more than it costs
text: Expected cost a year of stockouts and safety stock, by reorder point: $1,500 at 240 units, $480 at 300 units, and $360 at 360 units.
columns h=340 $
- gray 240 units | 1500
- gray 300 units | 480
- green 360 units | 360
small Expected cost a year of stockouts and safety stock, by reorder point
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00396">

Polar Inc. uses 15,000 units a year of a part, evenly over 250 working days. Its economic order quantity is 1,500 units, the supplier's lead time is 8 working days, and Polar keeps 100 units of safety stock. At what inventory level should Polar place each order?

- 429 units
  > This spreads annual usage over 365 days. Polar uses the part only on its 250 working days, so daily usage is 60 units.
- 480 units
  > This is normal usage during the lead time. The reorder point also includes the 100 units of safety stock held against higher demand.
- [o] 580 units
  > Daily usage is 15,000 ÷ 250 = 60 units, so the reorder point is 60 × 8 + 100 = 580 units.
- 1,600 units
  > This is the most inventory Polar expects to hold, just after an order arrives: a full order plus the safety stock. The reorder point depends on usage during the lead time, not on the order size.

Reorder point = daily usage × lead time in days + safety stock = 60 × 8 + 100 = 580 units. When inventory falls to 580 units, Polar orders 1,500 more; in the 8 days before they arrive, it expects to use 480, leaving the 100 units of safety stock as a cushion against higher demand. The economic order quantity sets how much to order, not when.

```drawing
id: FIG-BAR-00331
# The order goes out with enough left for the wait
text: A timeline. Place the order: 580 units left. New units arrive: 100 left, the safety stock. A period: Uses 60 units a day: 480 units.
timeline 0..8
- 0 w=420 Place the order ;; 580 units left
- 8 w=420 New units arrive ;; 100 left, the safety stock
- span green 0..8 Uses 60 units a day: 480 units
```

</MultipleChoice>

### Just-in-Time {/* #just-in-time */}

**Just-in-time (JIT)** inventory aims to receive goods only as they are needed, so very little is held. It needs reliable suppliers, predictable demand, short lead times, and close information sharing, and it trades lower holding costs for higher ordering costs and more exposure to supply disruptions.

<Picture name="delivery-truck" />

Panda's main suppliers offer to move to frequent small deliveries. Average inventory would fall by \$2,100,000, cutting DIO from 90 days to 60. Suppliers would raise prices by 0.5%, deliveries and ordering would cost \$60,000 more a year, and Panda expects \$100,000 a year of added stockout costs.

| Item | Annual amount |
|---|---:|
| Cost of money tied up, saved (10% × \$2,100,000) | \$210,000 |
| Storage, insurance, and shrinkage saved (10% × \$2,100,000) | \$210,000 |
| Higher prices (0.5% × \$25,550,000 of purchases) | (\$127,750) |
| More frequent orders and deliveries | (\$60,000) |
| Expected cost of added stockouts | (\$100,000) |
| **Net annual benefit** | **\$132,250** |

JIT pays if the estimates hold, and it releases \$2,100,000 of cash. Its main risk is a supplier failure, which can stop sales entirely; that is why the stockout estimate deserves the closest look.

<MultipleChoice id="MCQ-BAR-00397">

Polar Inc. is considering just-in-time deliveries that would cut its average inventory by \$1,500,000. Polar's cost of capital is 8%, and storage, insurance, and shrinkage cost another 6% of average inventory a year. Suppliers would raise prices by 0.4% on Polar's \$20,000,000 of annual purchases, more frequent orders and deliveries would cost \$40,000 a year, and Polar expects \$50,000 a year of added stockout costs. What is the net annual benefit (cost) of the change?

- (\$50,000)
  > This counts only the 8% cost of the money tied up (\$120,000) and leaves out the \$90,000 of storage, insurance, and shrinkage saved.
- [o] \$40,000
  > Savings of \$210,000 (14% of \$1,500,000) exceed the \$170,000 of higher prices, ordering costs, and stockouts by \$40,000.
- \$90,000
  > This leaves out the \$50,000 a year of added stockout costs, which are the main risk of running with less inventory.
- \$120,000
  > This leaves out the \$80,000 price increase (0.4% × \$20,000,000), which applies to all of Polar's purchases, not just the inventory it no longer holds.

| Item | Annual amount |
|---|---:|
| Cost of money tied up, saved (8% × \$1,500,000) | \$120,000 |
| Storage, insurance, and shrinkage saved (6% × \$1,500,000) | 90,000 |
| Higher prices (0.4% × \$20,000,000) | (80,000) |
| More frequent orders and deliveries | (40,000) |
| Expected cost of added stockouts | (50,000) |
| Net annual benefit | \$40,000 |

Just-in-time pays if the estimates hold, and it frees \$1,500,000 of cash. The margin is thin, though: stockout costs only \$40,000 higher than expected would erase the benefit, which is why a JIT decision turns on how reliable the suppliers are.

```drawing
id: FIG-BAR-00332
# Of the $210,000 saved, $40,000 is left
text: Bars to compare. Saved: $210,000: $120,000 (cost of money tied up) and $90,000 (storage and the like). Where it goes: $80,000 (higher prices), $40,000 (deliveries), $50,000 (stockouts) and $40,000 (benefit).
stack max=210000 Saved: $210,000
- gray 120000 $120,000 ;; Cost of money tied up
- gray 90000 $90,000 ;; Storage and the like
stack max=210000 Where it goes
- dark 80000 $80,000 ;; Higher prices
- dark 40000 $40,000 ;; Deliveries
- dark 50000 $50,000 ;; Stockouts
- green 40000 $40,000 ;; Benefit
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00398">

Sun Bear Sporting is considering a just-in-time inventory system for the bicycles it sells. Which of the following conditions would most support the change?

- Large discounts from suppliers for buying in bulk
  > Bulk discounts reward large, infrequent orders, the opposite of just-in-time's frequent small deliveries. Giving them up is a cost of the change.
- [o] Reliable suppliers with short, dependable lead times
  > Just-in-time holds very little inventory, so it works only when suppliers deliver on time, every time, on short notice.
- Customer demand that swings widely and unpredictably
  > Just-in-time needs predictable demand. Unpredictable swings would cause stockouts unless Sun Bear held the safety stock that just-in-time is meant to eliminate.
- Ample warehouse space already paid for and unused
  > Spare space lowers the cost of holding inventory, which weakens the case for just-in-time, whose main benefit is lower holding costs.

Just-in-time inventory aims to receive goods only as they are needed. It requires reliable suppliers, predictable demand, short lead times, and close information sharing, and it trades lower holding costs for higher ordering costs and more exposure to supply disruptions. Bulk discounts, volatile demand, and cheap storage all favor holding more inventory instead.

```drawing
id: FIG-BAR-00333
# What makes just-in-time work, and what argues against it
text: Works with: Reliable suppliers; Short lead times; Predictable demand. Better to hold more stock with: Bulk discounts; Volatile demand; Cheap storage.
buckets
- Works with
  - __Reliable suppliers__
  - Short lead times
  - Predictable demand
- Better to hold more stock with
  - Bulk discounts
  - Volatile demand
  - Cheap storage
```

</MultipleChoice>

### ABC Inventory Control {/* #abc-inventory-control */}

The tools above take effort to apply, and a distributor like Panda stocks thousands of items. **ABC analysis** decides where to spend that effort by ranking items by their annual dollar usage, units used a year times unit cost. A few items usually account for most of the money: the A items are often 10-20% of the items but 70-80% of the dollar usage, the C items half or more of the items but a small share of the usage, and the B items fall between.

<Picture name="watched-count" />

A items get the tightest control: careful EOQ and safety stock calculations, frequent review, accurate perpetual records, and frequent counts. C items get simple control, such as a **two-bin system**, in which a new order goes out when the first bin is empty and the second bin covers usage until it arrives. C items are often ordered in large quantities with generous safety stock, because holding extra of a cheap item costs little and running out can stop a sale or a production line.

Dollar usage, not unit price, decides the class. Panda's best-selling tent, at \$25 and 40,000 units a year, has a dollar usage of \$1,000,000, an A item. A premium kayak at \$400 that sells 500 units a year has a dollar usage of \$200,000. The kayak costs sixteen times as much as the tent, but it accounts for a fifth as much of Panda's spending, so the tent deserves the closer control.

<MultipleChoice id="MCQ-BAR-00399">

Polar Inc. uses ABC analysis to decide how closely to control its parts inventory. Data for four parts:

| Part | Unit cost | Annual usage (units) |
|---|---:|---:|
| Motors | \$500 | 300 |
| Bearings | 2 | 400,000 |
| Frames | 40 | 30,000 |
| Filters | 20 | 10,000 |

Polar ran out of filters twice last year. Under ABC analysis, which of the following parts most needs Polar's tightest control?

- [o] Frames
  > Frames have the highest annual dollar usage, 30,000 × \$40 = \$1,200,000, more than the other three parts combined.
- Motors
  > Motors have the highest unit cost, but at 300 units a year their dollar usage is only \$150,000, the lowest of the four.
- Bearings
  > Bearings are used in the largest numbers, but at \$2 each their dollar usage, \$800,000, is second to the frames'.
- Filters
  > The stockouts call for a look at the filters' safety stock, but their dollar usage, \$200,000, is low. ABC analysis ranks items by dollar usage, not by recent problems.

ABC analysis ranks items by annual dollar usage, units used times unit cost: frames \$1,200,000, bearings \$800,000, filters \$200,000, and motors \$150,000. Frames account for just over half of the \$2,350,000 total, so they are the leading A item and get the most careful control. Neither the highest unit cost (motors) nor the most units (bearings) decides the ranking.

```drawing
id: FIG-BAR-00334
# Frames use the most dollars in a year
text: Annual dollar usage, which is units used in a year times unit cost: frames $1,200,000, bearings $800,000, filters $200,000, and motors $150,000.
columns h=360 $
- green Frames | 1200000
- gray Bearings | 800000
- gray Filters | 200000
- gray Motors | 150000
small Units used in a year, times unit cost
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00400">

Panda Industries sells about 200,000 tent stakes a year, which cost it \$0.20 each, and classifies them as C items under ABC analysis. Which of the following control methods best suits the stakes?

- Daily counts reconciled to perpetual records
  > Close counts and perpetual records are tight controls meant for A items, whose dollar usage repays the effort. The stakes' usage is about \$40,000 a year.
- Small, frequent orders to keep stock low
  > Small, frequent orders save holding cost at the price of more ordering cost and stockout risk, a trade worth making for costly items, not for cheap ones.
- Weekly review of each order quantity
  > Frequent review of order quantities is tight control for A items. A C item's dollar usage is too small to repay the effort.
- [o] A two-bin system with ample safety stock
  > C items get simple control. A two-bin system reorders when the first bin empties, and extra stock of a cheap item costs little to hold.

ABC analysis matches the effort of control to an item's dollar usage. Tent stakes are cheap and used in large numbers, so their dollar usage, 200,000 × \$0.20 = \$40,000 a year, is small. Simple control suits them: a two-bin system needs no counting or calculation, and generous safety stock costs little while keeping Panda from losing tent sales for want of stakes.

```drawing
id: FIG-BAR-00335
# An empty bin is the only signal needed
text: A timeline. Both bins full. First bin empty: Reorder. New stakes arrive. A period: Sell from the first bin. A period: Use the second.
timeline 0..5
- 0 w=300 Both bins full
- 3 w=400 First bin empty ;; Reorder
- 5 w=340 New stakes arrive
- span gray 0..3 Sell from the first bin
- span green 3..5 Use the second
```

</MultipleChoice>

### Financing with Inventory {/* #financing-with-inventory */}

<Picture name="guitar-pawn" />

Inventory, like receivables, can secure a loan. Lenders usually advance a smaller share of its value than they do against receivables, because inventory must still be sold before it becomes cash and may fetch much less in a forced sale. The arrangements differ in how much control the lender has over the goods:

| Arrangement | How it works | Typical use |
|---|---|---|
| Blanket (floating) lien | The lender has a claim on all of the borrower's inventory, which the borrower may sell freely | Many low-cost items; the least protection for the lender |
| Trust receipt (floor planning) | Specific items, identified by serial number, are held in trust for the lender, and the borrower repays the loan on each item when it sells | Costly, identifiable goods, such as cars, boats, and appliances |
| Warehouse receipt | A third party holds the goods, in a public warehouse or a field warehouse on the borrower's premises, and releases them only with the lender's approval | Staple goods such as grain, lumber, and metals; the most protection for the lender |

The effective rate is figured as for any loan: annual cost, including fees, divided by the money the borrower can use. Suppose Panda borrows against \$4,500,000 of its inventory under a field warehouse arrangement. The lender advances 70%, or \$3,150,000, at 7%, and the warehouse company charges \$60,000 a year. Interest is \$220,500, so the annual cost is \$280,500 and the effective rate is \$280,500 ÷ \$3,150,000 = 8.90%, well above the bank line's 6.67%. The lender's extra control is what makes such a loan available to a borrower whose credit would not support an unsecured line.

<MultipleChoice id="MCQ-BAR-00401">

Kodiak Partners opens a boat dealership and needs financing for the boats on its showroom floor, each identified by its hull serial number. When a boat sells, Kodiak will repay the loan on that boat from the proceeds. Its receivables are small, because most buyers pay cash or arrange their own loans. Which of the following types of financing fits this arrangement?

- [o] A trust receipt loan
  > Under a trust receipt, or floor planning, the dealer holds specific, serial-numbered goods in trust for the lender and repays the loan on each one when it sells.
- A blanket inventory lien
  > A blanket lien covers all inventory without identifying items, and the borrower sells freely. It suits many low-cost items, not costly boats tracked one by one.
- A warehouse receipt loan
  > A warehouse receipt loan keeps the goods under a third party's control until the lender releases them. Boats on a showroom floor must be on hand to show and sell.
- Factoring with recourse
  > Factoring sells receivables, and Kodiak's are small. The boats are inventory.

Floor planning, or trust receipt financing, is built for dealers in costly goods that can be identified one by one, such as cars, boats, and appliances. The dealer holds each financed boat in trust for the lender and repays that boat's loan when it sells, so the lender can check its collateral against serial numbers. A blanket lien would give the lender too little control over goods this valuable, and a warehouse would keep the boats off the showroom floor.

```drawing
id: FIG-BAR-00336
# Two facts about the boats point to a trust receipt
text: Questions in order. Can each item be identified on its own? If no: Blanket lien. Must the goods stay on the showroom floor? If no: Warehouse receipt loan. At the end: Trust receipt loan.
fork
- Can each item be identified on its own? | No > Blanket lien
- Must the goods stay on the showroom floor? | No > Warehouse receipt loan
- (end) Trust receipt loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00402">

Grizzly Inc. needs a one-year loan. To secure it, Grizzly moves \$2,000,000 of lumber into a public warehouse, which charges a fee of \$45,000 a year. The lender advances 75% of the lumber's value at 8% interest. Grizzly also insures the lumber for \$6,000 a year, as it would with or without the loan. What is the effective annual cost of the loan?

- 8.00%
  > This is the stated rate. The warehouse fee is a cost of the loan too, because Grizzly pays it only to secure the borrowing.
- 8.25%
  > This divides the \$165,000 annual cost by the full \$2,000,000 value of the lumber. Grizzly can use only the \$1,500,000 advanced.
- [o] 11.00%
  > Interest of 8% × \$1,500,000 = \$120,000 plus the \$45,000 fee is \$165,000, on the \$1,500,000 Grizzly receives.
- 13.67%
  > This charges interest on the full \$2,000,000 of lumber. The lender charges interest only on the \$1,500,000 it advances.

The lender advances 75% × \$2,000,000 = \$1,500,000. The annual cost is \$120,000 of interest plus the \$45,000 warehouse fee, \$165,000, so the effective rate is \$165,000 ÷ \$1,500,000 = 11.00%. The insurance is not a cost of the loan, because Grizzly would pay it anyway. Warehousing gives the lender the most control over its collateral, but here the fee adds 3 percentage points to the cost of the loan.

```drawing
id: FIG-BAR-00337
# The warehouse fee adds 3 points to the cost
text: A bar. Yearly cost, as a share of the $1,500,000 loan: 11%: 8% (interest of $120,000) and 3% (fee of $45,000). The insurance would be paid without the loan too.
stack max=11 Yearly cost, as a share of the $1,500,000 loan: 11%
- gray 8 8% ;; Interest of $120,000
- green 3 3% ;; Fee of $45,000
small The insurance would be paid without the loan too.
```

</MultipleChoice>

---

## Managing Payables {/* #managing-payables */}

<Picture name="bills" />

Accounts payable is **spontaneous financing**: it grows with purchases without any negotiation. It is also free for a time. If a supplier's terms are 2/10, net 30, paying on day 10 costs nothing extra. After that, skipping the discount means paying 2% more in exchange for 20 more days of credit, which is an expensive loan.

<MultipleChoice id="MCQ-BAR-00403">

Polar Inc. expects its sales and purchases to rise 20% next year. Which of the following sources of financing will grow with the higher purchases automatically, without any new negotiation?

- A draw on its revolving bank line
  > A bank line provides pre-arranged capacity, but Polar must decide to draw on it, and it pays interest on what it draws.
- Commercial paper sold to investors
  > Commercial paper must be issued, and only large companies with strong credit ratings can issue it.
- [o] Trade credit from its suppliers
  > Accounts payable is spontaneous financing: when Polar buys more on credit, it owes its suppliers more, with no new agreement needed.
- Factoring of its accounts receivable
  > Factoring requires an agreement with a factor and charges fees and interest. It grows with sales only after Polar arranges it.

Accounts payable is spontaneous financing: it grows with purchases without any negotiation. It is also free for a time. Under terms of 2/10, net 30, paying on day 10 costs nothing extra; only after that does skipping the discount make trade credit expensive. Each of the other three sources requires Polar to arrange it or draw on it.

</MultipleChoice>

### The Cost of Skipping a Trade Discount {/* #the-cost-of-skipping-a-trade-discount */}

$$
\text{Simple annual cost} = \frac{d}{1 - d} \times \frac{365}{N - D}
$$

$$
\text{Compounded (effective) annual cost} = \left(1 + \frac{d}{1 - d}\right)^{365 / (N - D)} - 1
$$

$d$ is the discount rate, $N$ is the net period, and $D$ is the discount period. The first fraction is the cost per period: the buyer gives up \$2 to keep \$98 longer, so the rate is 2 ÷ 98, not 2%. The second converts the period, $N - D$ days, to a year. Some questions use a 360-day year; use whatever the question gives.

For 2/10, net 30:

$$
\frac{0.02}{0.98} \times \frac{365}{20} = 37.24\%
$$

$$
\left(1 + \frac{0.02}{0.98}\right)^{365/20} - 1 = 44.59\%
$$

Panda buys \$7,300,000 a year, \$20,000 a day, from its main tent supplier on these terms and now pays on day 30. Taking the discount would save \$146,000 a year (2% × \$7,300,000). To pay on day 10, Panda must pay each day's \$19,600 net amount 20 days sooner, which keeps about \$392,000 more drawn on its bank line (20 × \$19,600). At the line's 6.67% effective rate, that costs \$26,133, so taking the discount adds \$119,867 a year. The rule gives the same answer more quickly: \$146,000 ÷ \$392,000 is the 37.24% cost of skipping the discount, far above the 6.67% cost of borrowing. **Borrow to take the discount whenever the borrowing rate is below the cost of skipping it.**

```drawing
id: FIG-BAR-00084
# Skipping the discount buys 20 days for $2
text: An invoice of $100 on terms of 2/10, net 30. Panda Industries can pay $98 on day 10 or $100 on day 30. The $2 buys only 20 more days, which is a rate of 37.24% a year. Its bank line costs 6.67%.
timeline 0..30
- 0 Invoice ;; $100
- 10 Pay $98 ;; With the discount
- 30 Pay $100 ;; Without it
- span green 10..30 20 days for $2: 37.24% a year
```

<MultipleChoice id="MCQ-BAR-00404">

A new supplier offers Panda Industries terms of 3/10, net 60 on purchases of about \$2,000,000 a year. Panda's bank line has an effective annual cost of 6.67%. Using the simple (not compounded) formula and a 365-day year, what is the annual cost to Panda of skipping the discount and paying on day 60?

- 18.81%
  > This spreads the cost over the full 60-day net period. Panda can already pay on day 10 at no cost, so skipping the discount buys only 50 more days of credit.
- 21.90%
  > This uses the 3% discount as the cost per period. Panda gives up \$3 to keep \$97 longer, so the cost per period is 3 ÷ 97, or 3.09%.
- [o] 22.58%
  > The cost per period is 0.03 ÷ 0.97 = 3.093%, and there are 365 ÷ 50 = 7.3 such periods in a year: 3.093% × 7.3 = 22.58%.
- 24.90%
  > This compounds the cost per period over 7.3 periods a year, which gives the effective annual cost. The question asks for the simple annual cost.

Simple annual cost = $\frac{0.03}{0.97} \times \frac{365}{60 - 10} = 22.58\%$. Because Panda can borrow at 6.67%, it should borrow to pay on day 10. The discount is worth about \$60,000 a year (3% × \$2,000,000), against about \$17,700 of interest on the roughly \$265,800 of extra borrowing needed to pay 50 days sooner.

```drawing
id: FIG-BAR-00338
# The discount is worth over three times the interest
text: Bars to compare. The 3% discount, for a year: $60,000. Interest to pay 50 days sooner: About $17,700.
stack max=60000 The 3% discount, for a year
- green 60000 $60,000
stack max=60000 Interest to pay 50 days sooner
- gray 17700 About $17,700
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00405">

Sun Bear Sporting buys \$7,300,000 of goods a year, evenly, from its main supplier on terms of 2/15, net 45, and now pays on day 45. It could borrow on its bank line, at an effective annual cost of 7%, to pay on day 15 instead. Using a 365-day year, by how much would taking the discount increase Sun Bear's annual pretax income?

- \$84,260
  > This borrows 45 days of net purchases, as if each payment moved from day 45 to the day of purchase. Paying on day 15 instead of day 45 moves each payment only 30 days earlier, so the extra borrowing is 30 × \$19,600.
- \$104,000
  > This borrows the gross invoice amount. Sun Bear pays the net amount, \$19,600 a day, so the extra borrowing is \$588,000, not \$600,000.
- [o] \$104,840
  > The discounts save \$146,000 a year, and the \$588,000 of extra borrowing costs \$41,160 at 7%.
- \$146,000
  > This is the discount alone. Paying 30 days sooner keeps \$588,000 more drawn on the line, which costs interest.

Sun Bear buys \$20,000 of goods a day. Taking the discount saves 2% × \$7,300,000 = \$146,000 a year. To pay on day 15, Sun Bear pays each day's net amount, \$19,600, 30 days sooner, which keeps 30 × \$19,600 = \$588,000 more drawn on its line, at a cost of \$588,000 × 7% = \$41,160. The net gain is \$104,840. The rule gives the same decision: skipping the discount costs 0.02 ÷ 0.98 × 365 ÷ 30 = 24.83% a year, far more than the 7% line.

```drawing
id: FIG-BAR-00339
# The discounts cover the interest more than three times
text: A bar. Discounts taken: $146,000: $41,160 (interest on the line) and $104,840 (added income).
stack max=146000 Discounts taken: $146,000
- gray 41160 $41,160 ;; Interest on the line
- green 104840 $104,840 ;; Added income
```

</MultipleChoice>

#### Paying on the Right Day {/* #paying-on-the-right-day */}

<Picture name="calendar" />

Taking a discount does not mean paying as soon as the invoice arrives. The discount is the same on day 2 as on day 10, so paying early within the discount period gains nothing and only puts money out sooner. The same holds without a discount: under terms of net 30, paying on day 20 gives up 10 days of free credit. The rule is to pay on the last day of the discount period when taking the discount, and on the due date when not, never earlier.

Suppose Panda takes its tent supplier's 2/10, net 30 discount but pays on day 4 instead of day 10. Each day's \$19,600 net payment then goes out 6 days sooner, keeping 6 × \$19,600 = \$117,600 more drawn on its bank line. At the line's 6.67% effective rate, that costs \$7,840 a year and buys nothing. Electronic payments make the timing easy to manage, because a company can schedule each payment to arrive on its last day.

<MultipleChoice id="MCQ-BAR-00406">

Kodiak Partners buys \$10,950,000 of goods a year, evenly, on terms of 2/10, net 30. It takes the discount but pays each invoice on day 2, as soon as it is approved. Kodiak borrows on its bank line, at 9%, to pay its suppliers, and its income tax rate is 25%. Using a 365-day year, by how much would paying on day 10 instead increase Kodiak's annual pretax income?

- \$0
  > This assumes the payment date does not matter once Kodiak takes the discount. The discount is the same on day 10, and paying 8 days later keeps \$235,200 less drawn on the line.
- [o] \$21,168
  > Paying each day's \$29,400 net amount 8 days later cuts borrowing by \$235,200, which saves \$21,168 a year at 9%.
- \$21,600
  > This uses the gross invoice amount, \$30,000 a day. Kodiak pays the net amount after the 2% discount, \$29,400 a day.
- \$26,460
  > This counts 10 days of savings. Kodiak already waits 2 days, so paying on day 10 delays each payment by 8 days.

Kodiak buys \$10,950,000 ÷ 365 = \$30,000 of goods a day and pays the net amount, \$29,400. Paying on day 10 instead of day 2 keeps the discount and delays each payment 8 days, so Kodiak's borrowing falls by 8 × \$29,400 = \$235,200, saving \$235,200 × 9% = \$21,168 a year before tax. Pay on the last day of the discount period, never earlier.

```drawing
id: FIG-BAR-00340
# Paying on day 10 earns the same discount
text: A timeline. Day 2: Pays now. Day 10: Last day for the 2%. Day 30: Full price due. A period: 8 more days. Eight days of payments, at $29,400 a day, is $235,200 less to borrow at 9%.
timeline 0..30
- 2 Day 2 ;; Pays now
- 10 w=420 Day 10 ;; Last day for the 2%
- 30 w=340 Day 30 ;; Full price due
- span green 2..10 8 more days
small Eight days of payments, at $29,400 a day, is $235,200 less to borrow at 9%.
```

</MultipleChoice>

### Stretching Payables {/* #stretching-payables */}

**Stretching** means paying after the due date. If Panda skipped the discount and paid on day 60 instead of day 30, the simple cost would fall to 14.90% (15.89% compounded), because the 2% now buys 50 days instead of 20. That is still more than twice the cost of the bank line, and the formula leaves out the real costs of paying late: late fees, loss of the discount privilege, being moved to cash-in-advance terms, lower priority when goods are scarce, higher prices in future quotes, and a weaker trade credit record that raises the cost of other credit. Stretching that becomes policy also raises ethical questions about honoring agreed terms. Lengthening DPO by negotiating longer terms is legitimate; paying late is not a strategy.

<MultipleChoice id="MCQ-BAR-00407">

Kodiak Partners buys on terms of 2/10, net 30. It skips the discount and, instead of paying on day 30, stretches its payments to day 70. Its bank line costs 9%. Using the simple (not compounded) formula and a 365-day year, what is Kodiak's annual cost of skipping the discount?

- 10.64%
  > This spreads the cost over all 70 days. Kodiak could pay on day 10 at no cost, so the 2% buys only 60 more days of credit.
- 12.17%
  > This uses the 2% discount as the cost per period. Kodiak gives up \$2 to keep \$98 longer, so the cost per period is 2 ÷ 98.
- [o] 12.41%
  > The cost per period is 0.02 ÷ 0.98 = 2.041%, and paying on day 70 rather than day 10 gives 60 extra days, or 365 ÷ 60 = 6.083 periods a year.
- 37.24%
  > This is the cost of paying on day 30, the due date. Kodiak pays on day 70, so the 2% buys 60 days of credit, not 20.

Simple annual cost = $\frac{0.02}{0.98} \times \frac{365}{70 - 10} = 12.41\%$. Stretching lowers the formula's rate because the same 2% buys more days of credit. But the rate is still above the 9% bank line, and it leaves out the real costs of paying 40 days late: late fees, loss of the discount privilege, being moved to cash-in-advance terms, lower priority when goods are scarce, higher future prices, and a weaker credit record. Kodiak should borrow on the line and pay on day 10.

```drawing
id: FIG-BAR-00341
# Even stretched, skipping costs more than the bank line
text: The simple annual cost of skipping the discount is 37.24% when Kodiak pays on day 30 and 12.41% when it pays on day 70. The bank line costs 9%.
columns h=360 %
- gray Skip, and pay // on day 30 | 37.24%
- gray Skip, and pay // on day 70 | 12.41%
- green Bank line | 9%
```

</MultipleChoice>

### Comparing Short-Term Financing Sources {/* #comparing-short-term-financing-sources */}

Every source of short-term money can be reduced to one number, its effective annual rate: annual cost, net of any savings, divided by the money the company can actually use. Panda's choices, cheapest first:

| Source | Effective annual rate |
|---|---:|
| Trade credit within the discount period | 0.00% |
| Bank line of credit, 10% compensating balance | 6.67% |
| Same line, plus commitment fee | 6.85% |
| Discounted bank loan, 10% compensating balance | 7.14% |
| Factoring without recourse, net of savings | 9.57% |
| Skipping 2/10, net 30 and paying on day 60 | 14.90% |
| Skipping 2/10, net 30 and paying on day 30 | 37.24% |

**Commercial paper**, unsecured short-term notes that usually mature in 270 days or less, is often cheaper than bank borrowing, but it is available only to large companies with strong credit ratings, usually backed by a bank line. Panda does not qualify. The rates also differ in quality: factoring buys credit protection and collection services along with the money, and stretching payables carries costs that the rate does not show.

<MultipleChoice id="MCQ-BAR-00408">

Kodiak Partners needs funds for one year and has four choices:

| Source | Terms |
|---|---|
| Bank loan | 7.5% interest paid at maturity, with a 20% compensating balance; Kodiak keeps no other money at this bank |
| Discounted bank loan | 8% interest deducted in advance, with no compensating balance |
| Factoring | A net annual cost, after savings, of \$46,000 on an advance of \$500,000 |
| Trade credit | Skipping terms of 1/10, net 40 and paying on day 40 |

Using a 365-day year and simple rates, which source has the lowest effective annual cost?

- The bank loan with a compensating balance
  > Its 7.5% stated rate is the lowest, but Kodiak can use only 80% of what it borrows, so the effective rate is 7.5% ÷ (1 - 0.20) = 9.38%.
- Factoring the receivables
  > Factoring costs \$46,000 ÷ \$500,000 = 9.20% a year, more than the discounted loan.
- Skipping the trade discount
  > Skipping 1/10, net 40 costs 1 ÷ 99 × 365 ÷ 30 = 12.29% a year, the most expensive of the four.
- [o] The discounted bank loan
  > Interest deducted in advance leaves Kodiak 92% of the loan to use, so the effective rate is 8% ÷ (1 - 0.08) = 8.70%, the lowest of the four.

Divide each source's annual cost by the money Kodiak can actually use. The bank loan with a compensating balance costs 9.38%, the discounted loan 8.70%, factoring 9.20%, and skipping the trade discount 12.29%. The lowest stated rate is not the lowest cost: the compensating balance raises the 7.5% loan above the 8% discounted loan.

```drawing
id: FIG-BAR-00342
# The lowest stated rate is not the lowest cost
text: Yearly cost, divided by the money Kodiak can use: 9.38% for the loan with a compensating balance, 8.70% for the discounted loan, 9.20% for factoring, and 12.29% for trade credit. The loan with the balance states only 7.5%, and the discounted loan 8%.
columns h=360 %
- gray Loan with // a balance | 9.38%
- green Discounted // loan | 8.70%
- gray Factoring | 9.20%
- gray Trade // credit | 12.29%
small Yearly cost, divided by the money Kodiak can use. The loan with a balance states only 7.5%.
[phone]
table | Stated | Cost
- Loan with a balance | 7.5% | 9.38%
- Discounted loan | 8% | __8.70%__
- Factoring | | 9.20%
- Trade credit | | 12.29%
small The cost is for a year, divided by the money Kodiak can use.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00409">

Sun Bear Sporting, a mid-size company with no credit rating, notices that commercial paper rates are below the rate on its bank line and asks whether it should issue commercial paper instead. Which of the following statements about commercial paper is correct?

- It is secured by the issuer's receivables and inventory
  > Commercial paper is unsecured. A loan secured by receivables, such as one that pledges them as collateral, is a different source of funds.
- It is open to any company that has a bank line of credit
  > Issuers usually back their paper with a bank line, but only large companies with strong credit ratings can sell it. Sun Bear does not qualify.
- It normally costs more than bank borrowing of similar term
  > Commercial paper is often cheaper than bank borrowing, which is why large companies with strong ratings use it.
- [o] It is unsecured and usually matures in 270 days or less
  > Commercial paper consists of unsecured short-term notes, usually maturing in 270 days or less, sold by large companies with strong credit ratings.

Commercial paper is unsecured short-term debt that usually matures in 270 days or less. It is often cheaper than bank borrowing, but it is available only to large companies with strong credit ratings, usually backed by a bank line. Without a credit rating, Sun Bear cannot sell it and should compare its other sources by their effective annual rates.

</MultipleChoice>

#### Lines of Credit and Revolving Credit Agreements {/* #lines-of-credit-and-revolving-credit-agreements */}

<Picture name="banker" />

Bank borrowing comes in two forms that differ in how firmly the bank is bound. A **line of credit** is an informal understanding: the bank states the most it expects to lend over the coming year, but it is not legally obliged to lend, and it can decline if the borrower's condition or its own changes. A **revolving credit agreement** is a formal commitment: the bank must lend up to the stated amount for the agreement's term, often two or three years, and the borrower may borrow, repay, and borrow again. Because the bank must stand ready to lend, it charges a **commitment fee** on the unused portion, which raises the effective rate, as the 0.5% fee in the table of bank loan terms above showed.

Banks often add a **clean-up period** to a seasonal line: the borrower must pay the balance down to zero for 30 to 60 days each year. The requirement shows that the line is financing seasonal needs, which turn back into cash, rather than permanent ones. Under the matching strategy, Panda's seasonal borrowing falls to zero in the first quarter each year, so it can meet a clean-up requirement easily. Under the [aggressive plan](./working-capital-management.md#comparing-the-three-strategies-at-panda-industries), with \$3,000,000 owed even at the seasonal low, it could not.

<MultipleChoice id="MCQ-BAR-00410">

Polar Inc. wants assurance that its bank will lend it up to \$5,000,000 at any time over the next three years, even if credit markets tighten, as it borrows, repays, and borrows again. Which arrangement meets Polar's need, and what does the bank usually charge on the amount Polar does not borrow, respectively?

- Line of credit; no fee on the unused amount
  > A line of credit often carries no commitment fee, but it is informal: the bank is not legally bound to lend, so it gives Polar no assurance.
- Line of credit; commitment fee
  > An informal line does not bind the bank, so it does not give the assurance Polar wants, whatever it costs.
- Revolving credit agreement; no fee on the unused amount
  > The arrangement is right, but the bank charges for its binding promise to lend, through a commitment fee on the unused portion.
- [o] Revolving credit agreement; commitment fee
  > A revolving credit agreement legally commits the bank to lend up to \$5,000,000 for its term, and the bank charges a commitment fee on the unused portion for standing ready.

A line of credit states what the bank expects to lend, but the bank can decline, which is exactly the risk Polar wants to remove. A revolving credit agreement is a formal, multiyear commitment that Polar may draw, repay, and draw again. The bank's promise has a price, a commitment fee on the unused portion, which Polar should count in the effective cost of its borrowing.

```drawing
id: FIG-BAR-00343
# Only the revolver obliges the bank to lend
text: A table. The bank, Line of credit: May decline; Revolving agreement: Must lend. How long it runs, Line of credit: The coming year; Revolving agreement: Two or three years. The price of the promise is a commitment fee on the unused part.
table If credit markets tighten | Line of credit | Revolving agreement
- The bank | May decline | __Must lend__
- How long it runs | The coming year | Two or three years
small The price of the promise is a commitment fee on the unused part.
[phone]
table | Line | Revolver
- The bank | May decline | __Must lend__
- Runs for | A year | 2-3 years
small The price of the promise is a commitment fee on the unused part.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00411">

Grizzly Inc.'s bank requires it to pay its line of credit down to zero for 30 days each year. Grizzly's borrowing on the line at the end of each quarter is expected to be:

| Quarter | Borrowing |
|---|---:|
| First | \$1,500,000 |
| Second | 3,000,000 |
| Third | 4,000,000 |
| Fourth | 2,500,000 |

The balance never falls below \$1,500,000 during the year. The line costs 6.5%, and long-term debt costs 8%. What is the least amount of its borrowing that Grizzly must refinance with long-term funds to meet the clean-up requirement?

- [o] \$1,500,000
  > Grizzly never owes less than \$1,500,000, so that amount is a permanent need. Financing it long term lets the line fall to zero at the seasonal low.
- \$2,500,000
  > This refinances the seasonal swing, \$4,000,000 - \$1,500,000. That part turns back into cash each year; the part that never does is the \$1,500,000 still owed at the low.
- \$2,750,000
  > This is the average borrowing. The clean-up requires the line to reach zero only at the seasonal low, when Grizzly owes \$1,500,000.
- \$4,000,000
  > This refinances the peak, which would leave the line unused and Grizzly holding idle cash for most of the year, the conservative strategy. Only the \$1,500,000 that never goes away must move.

A clean-up requirement makes the line finance only seasonal needs. Grizzly's borrowing never falls below \$1,500,000, so that amount is a permanent need: it would still be owed when the line must be at zero. Refinancing it with long-term debt or equity leaves the line with only the seasonal part, which rises to \$2,500,000 at the third-quarter peak and falls to zero in the first quarter. This is the matching strategy. The long-term debt costs 1.5 percentage points more than the line, \$22,500 a year on \$1,500,000, the price of removing the refinancing risk.

```drawing
id: FIG-BAR-00344
# The first $1,500,000 is owed all year long
text: Columns. First: $1.5 (Always owed). Second: $1.5 (Always owed), $1.5 (Seasonal). Third: $1.5 (Always owed), $2.5 (Seasonal). Fourth: $1.5 (Always owed), $1 (Seasonal). Borrowing at the end of each quarter, in millions.
columns h=380 $ stacked
- (legend) green Always owed
- (legend) gray Seasonal
- First | 1.5
- Second | 1.5 | 1.5
- Third | 1.5 | 2.5
- Fourth | 1.5 | 1.0
small Borrowing at the end of each quarter, in millions
```

</MultipleChoice>

---

## Integrated Case: Funding Panda's New Product Line {/* #integrated-case-funding-pandas-new-product-line */}

<Picture name="cash" />

Panda plans to add a line of portable stoves that will need \$2,000,000 of additional working capital, permanently, starting next year. The CFO lists six ways to fund it, drawing on the analyses above. Each cost is the annual cost of the source itself; for the internal sources, it excludes the cost of the money tied up, since that is what the comparison is measuring.

| Source | Cash provided | Annual cost | Cost per dollar |
|---|---:|---:|---:|
| JIT inventory | \$2,100,000 | \$77,750 | 3.70% |
| Cash discount (Proposal B) | \$1,100,000 | \$73,000 | 6.64% |
| Draw on the bank line | \$2,000,000 | \$133,333 | 6.67% |
| Five-year term loan at 8% | \$2,000,000 | \$160,000 | 8.00% |
| Factor the receivables | \$4,050,000 | \$387,500 | 9.57% |
| Stretch payables to 60 days | \$1,400,000 | \$255,500 | 18.25% |

The JIT cost is the higher prices (\$127,750), added ordering (\$60,000), and added stockouts (\$100,000), less the \$210,000 of storage, insurance, and shrinkage saved. The discount's cost is the \$146,000 of discounts less the \$73,000 of bad debts saved. The line requires borrowing \$2,222,222 at 6% to leave \$2,000,000 usable after the compensating balance. Stretching would free 20 days of COGS, but Panda's suppliers would respond with late charges, lost discounts, and price increases that it estimates at 1% of purchases.

**Which should Panda choose?** Work through cost, maturity, liquidity, and risk in turn.

1. **Cost.** JIT is by far the cheapest source. Stretching payables is the most expensive and damages supplier relationships, so it is out. Factoring costs more than either loan; it makes sense only if Panda wants to hand off its credit function. The discount costs about the same as the line and frees only \$1,100,000, so it does not settle the question on its own.
2. **Maturity.** The need is permanent, so the [matching principle](./working-capital-management.md#two-decisions-how-much-to-hold-and-how-to-finance-it) calls for a permanent source. JIT is a lasting cut in inventory, which matches. The line is cheaper than the term loan, but using it would finance a permanent need with short-term money, the aggressive strategy. The \$2,222,222 would not be paid down when the season ends, and Panda's peak borrowing would reach about \$6,222,222, more than its \$6,000,000 line.
3. **Liquidity.** Funding the stoves with the line would cut the current ratio from 2.00 to 1.73 (current assets of \$14,222,222, including the compensating balance, over current liabilities of \$8,222,222). The term loan would raise it to 2.33 (\$14,000,000 over \$6,000,000), and JIT would leave it at 2.00, because the inventory it removes is replaced by the stoves' working capital.
4. **Risk.** JIT's figures are estimates, and a supplier failure could stop sales. JIT costs \$77,750 a year against \$160,000 for the term loan, so its costs could run \$82,250 a year over the estimate before the loan would have been cheaper.

**Recommendation.** Adopt JIT to fund the stove line, since it is the cheapest source and a permanent one. Arrange the term loan as a fallback in case JIT is delayed or suppliers prove unreliable, and keep the bank line for seasonal needs, as the matching strategy intends. Reject stretching and factoring. The cash discount can be judged on its own merits as a credit policy, where it adds a modest \$15,000 a year.

```drawing
id: FIG-BAR-00085
# Only the bank line lowers the current ratio
text: Panda Industries' current ratio after each way to fund the stoves. It is 2.00 now. Drawing on the bank line lowers it to 1.73. Cutting inventory with JIT leaves it at 2.00. The term loan raises it to 2.33.
columns h=380
- green Bank line | 1.73
- gray JIT inventory | 2.00
- gray Term loan | 2.33
```

<MultipleChoice id="MCQ-BAR-00412">

Grizzly Inc. needs \$1,500,000 of additional working capital, permanently, for a new product line. It is considering four sources:

| Source | Cash provided | Annual cost |
|---|---:|---:|
| Draw on its seasonal bank line | \$1,500,000 | \$82,500 |
| Just-in-time inventory deliveries | 1,600,000 | 96,000 |
| Five-year term loan | 1,500,000 | 112,500 |
| Stretch payables to 60 days | 1,500,000 | 225,000 |

Considering both cost per dollar and the matching principle, which source should Grizzly choose?

- Draw on the seasonal bank line
  > The line is the cheapest per dollar (5.5%), but it is short-term money. Using it for a permanent need is the aggressive strategy: the balance would not be paid down after the season, and Grizzly would face refinancing risk.
- Take the five-year term loan
  > The term loan matches the permanent need, but at 7.5% it costs more than just-in-time deliveries, which are also a permanent source.
- [o] Adopt just-in-time deliveries
  > At \$96,000 ÷ \$1,600,000 = 6.0%, this is the cheapest permanent source: a lasting cut in inventory meets a lasting need, as the matching principle asks.
- Stretch payables to 60 days
  > At 15% per dollar, stretching is the most expensive source, and paying late damages supplier relationships.

The cost per dollar is 5.5% for the bank line, 6.0% for just-in-time deliveries, 7.5% for the term loan, and 15.0% for stretching payables. The matching principle says a permanent need should be financed with a permanent source, which rules out the seasonal line even though it is cheapest. Just-in-time deliveries are the cheapest permanent source; the term loan can stand by in case the supplier arrangements prove less reliable than expected.

```drawing
id: FIG-BAR-00345
# Just-in-time is the cheapest source that lasts
text: Yearly cost for each dollar of cash provided: 5.5% for the seasonal bank line, 6.0% for just-in-time deliveries, 7.5% for the term loan, and 15.0% for stretched payables.
columns h=360 %
- gray Bank line, // seasonal | 5.5%
- green Just-in-time // deliveries | 6.0%
- gray Term // loan | 7.5%
- gray Stretched // payables | 15.0%
small Yearly cost for each dollar of cash provided
[phone]
table Source | Yearly cost
- Bank line, seasonal | 5.5%
- Just-in-time deliveries | __6.0%__
- Term loan | 7.5%
- Stretched payables | 15.0%
small Yearly cost for each dollar of cash provided
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00413">

Polar Inc. has current assets of \$8,000,000 and current liabilities of \$5,000,000 and permanently needs \$1,000,000 more of receivables and inventory. What would its current ratio be if it financed them with its bank line and if it used a five-year term loan with no principal due within the next year, respectively?

- [o] 1.50; 1.80
  > With the line, current assets and current liabilities both rise by \$1,000,000: \$9,000,000 ÷ \$6,000,000 = 1.50. With the term loan, only current assets rise: \$9,000,000 ÷ \$5,000,000 = 1.80.
- 1.50; 1.60
  > The line is right, but this leaves the ratio unchanged under the term loan. The loan finances \$1,000,000 more of current assets and adds nothing to current liabilities, so the ratio rises.
- 1.60; 1.80
  > This leaves the ratio at 1.60 under the line because both sides rise by the same amount. That leaves working capital unchanged, but a ratio above 1.0 falls when equal amounts are added to its numerator and denominator.
- 1.80; 1.50
  > This reverses the two results. The bank line is a current liability, and the term loan is long-term debt.

Today Polar's current ratio is \$8,000,000 ÷ \$5,000,000 = 1.60. Drawing on the line adds \$1,000,000 to both current assets and current liabilities, so the ratio falls to 1.50 while working capital stays at \$3,000,000. The term loan adds \$1,000,000 to current assets only, so the ratio rises to 1.80 and working capital to \$4,000,000. The matching principle points the same way: a permanent need calls for a permanent source, and the line would finance it with short-term money that would not be paid down after the season.

```drawing
id: FIG-BAR-00346
# The term loan leaves current liabilities alone
text: A table. Current assets, Bank line: $9,000,000; Term loan: $9,000,000. Current liabilities, Bank line: 6,000,000; Term loan: 5,000,000. Current ratio, Bank line: 1.50; Term loan: 1.80.
table | Bank line | Term loan
- Current assets | $9,000,000 | $9,000,000
- Current liabilities | 6,000,000 | 5,000,000
- (total) Current ratio | 1.50 | __1.80__
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key point |
|---|---|
| Credit policy | Incremental contribution margin less added bad debts, carrying cost (investment at variable cost × required return), discounts, and other costs |
| Factoring and bank loans | Effective rate = net annual cost ÷ usable funds; subtract factoring savings; compensating balances and discounting shrink usable funds |
| EOQ | $\sqrt{2DS/H}$; at the EOQ, ordering cost equals holding cost |
| Safety stock | Add units until the holding cost of the next block exceeds the stockout cost it saves |
| JIT | Lower holding costs against higher prices, ordering costs, and supply risk |
| Trade discounts | $\frac{d}{1-d} \times \frac{365}{N-D}$; 2/10, net 30 costs 37.24% simple and 44.59% compounded |
| Choosing among sources | Compare cost per dollar, then check maturity match, liquidity, and risk |

---

## Common Traps {/* #common-traps */}

- **Getting the trade discount formula wrong.** The cost per period is $d \div (1 - d)$, not $d$, and the period is the extra days of credit ($N - D$), not the full net period.
- **Treating late payment as free.** Stretching lowers the formula's rate but brings costs the formula does not show.
- **Leaving out factoring savings, or charging interest on the wrong base.** Subtract credit department costs and bad debts saved, and charge interest on the advance, not on the full receivables.
- **Applying the compensating balance formula when the balance is already held.** A balance the company would keep anyway costs nothing extra.
- **Approving a credit policy because sales and contribution margin rise.** Charge the carrying cost and bad debts on all affected receivables, including those from existing customers.

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00028 */} A supplier offers **Kodiak Partners** terms of 1/15, net 45. Kodiak can borrow on a bank line at 7% with a 15% compensating balance, and it keeps no other money at that bank. Should it borrow to take the discount?

2. {/* #PRB-BAR-00029 */} **Polar Inc.** needs \$100,000 it can use for one year. Its bank offers a one-year discounted loan at 8% with a 10% compensating balance. What is the effective annual rate, and what face amount must Polar borrow?

3. {/* #PRB-BAR-00030 */} **Grizzly Inc.** uses 18,000 units a year of a part, evenly over 360 days. Each order costs \$40, and holding a unit for a year costs \$4. The supplier's lead time is 6 days, and Grizzly keeps 150 units of safety stock. Compute the EOQ, the number of orders a year, and the reorder point.

4. {/* #PRB-BAR-00031 */} Grizzly Inc. is considering looser credit standards. Sales would rise by \$600,000, its contribution margin ratio is 25%, bad debts on the new sales would be 4%, and receivables would rise by \$160,000. Grizzly requires a 12% return on its investment in receivables. Should it loosen its standards?

5. {/* #PRB-BAR-00032 */} A new supplier offers Panda Industries terms of 2/10, net 30. Suppose Panda's only available source of funds were factoring at 9.57%. Should it still take the discount?

:::tip[Answers]

1. **Yes.** Skipping the discount costs 0.01 ÷ 0.99 × 365 ÷ 30 = **12.29%** (13.01% compounded). The line costs 7% ÷ (1 - 0.15) = **8.24%**. Borrowing at 8.24% to avoid a 12.29% cost saves money.

2. The effective rate is 0.08 ÷ (1 - 0.08 - 0.10) = **9.76%**. Polar must borrow \$100,000 ÷ 0.82 = **\$121,951**: the bank deducts \$9,756 of interest and holds \$12,195 as the compensating balance, leaving \$100,000. Interest of \$9,756 on \$100,000 of usable money is 9.76%.

3. EOQ = $\sqrt{2 \times 18{,}000 \times 40 \div 4} = \sqrt{360{,}000}$ = **600 units**, so Grizzly orders **30 times a year**; ordering and holding costs are each \$1,200. Daily usage is 18,000 ÷ 360 = 50 units, so the reorder point is 50 × 6 + 150 = **450 units**.

4. **Yes.** The added contribution margin is \$600,000 × 25% = \$150,000. Bad debts are \$600,000 × 4% = \$24,000. The investment in the added receivables is \$160,000 × 75% (the variable cost ratio) = \$120,000, which costs \$14,400 at 12%. The net gain is **\$111,600** a year. If the question instead applies the 12% to the full \$160,000 (\$19,200), the gain is \$106,800, and the answer is the same.

5. **Yes.** Skipping 2/10, net 30 costs 37.24% a year (44.59% compounded). Even factoring at 9.57% is far cheaper, so Panda should raise the money and pay on day 10.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00414">

Sun Bear Sporting has annual credit sales of \$9,125,000, days sales outstanding of 50, bad debts of 3% of sales, and variable costs of 75% of sales. It requires a 10% pretax return on its investment in receivables. Tighter credit standards would cut sales by 8%, days sales outstanding to 40, and bad debts to 1% of sales, without changing fixed costs. Using a 365-day year, by how much would the tighter standards increase (decrease) Sun Bear's annual pretax income?

- (\$515,450)
  > This subtracts the \$730,000 of lost sales. Only the contribution margin on those sales is lost, \$730,000 × 25% = \$182,500, because their variable costs go away too.
- (\$135,850)
  > This counts only the bad debts on the lost sales, 3% × \$730,000 = \$21,900. The lower 1% rate applies to all remaining sales, so bad debts fall by \$189,800.
- \$7,300
  > This leaves out the lower investment in receivables. Collecting in 40 days on smaller sales frees \$247,500 at variable cost, worth \$24,750 at 10%.
- [o] \$32,050
  > The \$189,800 of bad debts saved and the \$24,750 of carrying cost saved exceed the \$182,500 of contribution margin lost.

Sales would fall by \$730,000 to \$8,395,000, or \$23,000 a day. Receivables would fall from \$1,250,000 (50 days × \$25,000) to \$920,000 (40 days × \$23,000), a decrease of \$330,000, of which Sun Bear's investment, at the 75% variable cost ratio, is \$247,500.

| Item | Amount |
|---|---:|
| Contribution margin lost (\$730,000 × 25%) | (\$182,500) |
| Bad debts saved (\$273,750 - \$83,950) | 189,800 |
| Carrying cost saved (\$247,500 × 10%) | 24,750 |
| Change in pretax income | \$32,050 |

Tighter standards pay here because the lower bad debt rate applies to all of Sun Bear's remaining sales, not just to the customers it turns away.

```drawing
id: FIG-BAR-00347
# Fewer bad debts alone make up for the lost sales
text: Bars to compare. Saved: $214,550: $189,800 (bad debts) and $24,750. Lost: $182,500 (contribution margin on lost sales). The $24,750 is the carrying cost of receivables.
stack max=214550 Saved: $214,550
- green 189800 $189,800 ;; Bad debts
- green 24750 $24,750
stack max=214550 Lost
- gray 182500 $182,500 ;; Contribution margin on lost sales
small The $24,750 is the carrying cost of receivables.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00415">

Polar Inc. has days sales outstanding of 45, days inventory outstanding of 55, and days payables outstanding of 30. If it offers terms of 2/10, net 40, customers making 60% of its sales will take the discount and pay on day 10, the rest will keep paying in 45 days, and bad debts will fall from 1.0% to 0.8% of sales. What will Polar's cash conversion cycle be under the new terms?

- [o] 49 days
  > DSO falls to 0.6 × 10 + 0.4 × 45 = 24 days, so the cycle is 55 + 24 - 30 = 49 days.
- 52.5 days
  > This averages 10 and 45 days without weighting them. Sixty percent of sales are paid on day 10, so DSO is 24 days, not 27.5.
- 70 days
  > This is the cycle under the current terms, 55 + 45 - 30. The discount shortens DSO for the customers who take it.
- 79 days
  > This is the new operating cycle, 55 + 24. The cash conversion cycle subtracts the 30 days of credit that suppliers provide.

Under the new terms, DSO is a weighted average of the two payment patterns: 0.6 × 10 + 0.4 × 45 = 24 days, down from 45. The cash conversion cycle falls from 70 days (55 + 45 - 30) to 49 days (55 + 24 - 30). Whether the shorter cycle is worth the discounts is a separate question, answered by comparing the carrying cost and bad debts saved with the cost of the discounts. The bad debt rate does not enter the cycle.

```drawing
id: FIG-BAR-00348
# Faster collections take 21 days off the cycle
text: Bars to compare. Now, 100 days from buying to collecting: 55 days (in inventory) and 45 days (in receivables). Under the new terms, 79 days: 55 days (in inventory) and 24 days (in receivables). Suppliers wait for 30 of them, so the cycle falls from 70 days to 49.
stack max=100 Now, 100 days from buying to collecting
- gray 55 55 days ;; In inventory
- green 45 45 days ;; In receivables
stack max=100 Under the new terms, 79 days
- gray 55 55 days ;; In inventory
- green 24 24 days ;; In receivables
small Suppliers wait for 30 of them, so the cycle falls from 70 days to 49.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00416">

Kodiak Partners will factor \$14,600,000 of receivables a year, with recourse and with an average balance of \$1,800,000. The factor charges a fee of 1% of the receivables it buys, holds back a 10% reserve, and charges 10% interest on the cash it advances. Factoring will save Kodiak \$40,000 a year of credit department costs, and its bad debts are \$100,000 a year. What is the effective annual cost of factoring?

- 8.64%
  > This charges the 1% fee on the \$1,800,000 average balance. The fee applies to the \$14,600,000 of receivables the factor buys each year, \$146,000.
- 10.37%
  > This subtracts the \$100,000 of bad debts as a saving. With recourse, Kodiak still bears the credit losses, so it saves nothing on bad debts.
- 14.89%
  > This divides the net cost by the full \$1,800,000 balance. The factor holds back a 10% reserve and advances only \$1,620,000.
- [o] 16.54%
  > The fee of \$146,000 plus interest of \$162,000, less \$40,000 of savings, is \$268,000, on an advance of \$1,620,000.

| Item | Annual amount |
|---|---:|
| Factoring fee (1% × \$14,600,000) | \$146,000 |
| Interest on the advance (10% × \$1,620,000) | 162,000 |
| Credit department costs saved | (40,000) |
| Net annual cost | \$268,000 |

The effective annual cost is \$268,000 ÷ \$1,620,000 = 16.54%. With recourse, the bad debts stay with Kodiak, so they are not a saving; factoring without recourse would remove them, usually for a higher fee.

```drawing
id: FIG-BAR-00349
# With recourse, bad debts are not among the savings
text: A running total: the factoring fee, $146,000; interest on the advance, plus $162,000; credit work saved, minus $40,000; net cost, $268,000. On the $1,620,000 advanced, that is 16.54%.
bridge h=360 $
- (start) Factoring fee | 146000
- gray Interest on // the advance | +162000
- Credit work // saved | -40000
- (total) Net cost | 268000
small On the $1,620,000 advanced, that is 16.54%.
[phone]
table | Amount
- Factoring fee | $146,000
- Interest on the advance | 162,000
- Credit work saved | (40,000)
- (total) Net cost | $268,000
small On the $1,620,000 advanced, that is 16.54%.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00417">

Grizzly Inc. borrows \$1,000,000 from its bank for one year at 8%, discounted: the bank deducts the interest when it makes the loan. The bank also requires a compensating balance of 10% of the loan. Grizzly already keeps an average of \$40,000 in its account at this bank to pay its bills, and that balance counts toward the requirement. What is the effective annual cost of the loan?

- 8.00%
  > This is the stated rate. Deducting the interest up front and holding a compensating balance both leave Grizzly less than \$1,000,000 to use.
- 8.70%
  > This allows for the discount but not the compensating balance. Grizzly must leave another \$60,000 of the loan on deposit.
- [o] 9.30%
  > Grizzly can use \$1,000,000 less \$80,000 of interest and the \$60,000 of the balance it does not already keep, \$860,000: \$80,000 ÷ \$860,000 = 9.30%.
- 9.76%
  > This treats the whole \$100,000 compensating balance as a cost. Grizzly already keeps \$40,000 at the bank, so only \$60,000 more is tied up.

The effective rate is annual cost divided by the money Grizzly can actually use. Interest is \$1,000,000 × 8% = \$80,000, deducted up front. The compensating balance is \$100,000, but Grizzly would keep \$40,000 of it at the bank anyway, so only \$60,000 of the loan is tied up. Usable funds are \$1,000,000 - \$80,000 - \$60,000 = \$860,000, and \$80,000 ÷ \$860,000 = 9.30%. Had Grizzly kept no money at the bank, the formula 8% ÷ (1 - 0.08 - 0.10) would give 9.76%.

```drawing
id: FIG-BAR-00350
# Grizzly pays for $1,000,000 but can use $860,000
text: A bar. The loan: $1,000,000: $860,000 (free to use) and $140,000 (never in hand). That is $80,000 of interest taken up front and $60,000 more that has to stay in the account.
stack max=1000000 The loan: $1,000,000
- green 860000 $860,000 ;; Free to use
- (hatch) 140000 $140,000 ;; Never in hand
small That is $80,000 of interest taken up front and $60,000 more that has to stay in the account.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00418">

Sun Bear Sporting has cash of \$1,000,000, accounts receivable of \$3,000,000, inventory of \$6,000,000, accounts payable of \$2,000,000, and short-term bank borrowing of \$3,000,000. A just-in-time arrangement with its suppliers would cut inventory by \$2,000,000, and Sun Bear would use the cash freed to repay bank borrowing. Its suppliers would raise prices by 0.5%. What would Sun Bear's quick ratio be after the change?

- 0.80
  > This is the quick ratio before the change. Inventory is not a quick asset, but repaying \$2,000,000 of bank borrowing lowers current liabilities.
- 1.20
  > This keeps the \$2,000,000 freed as cash. Sun Bear uses it to repay the bank, so quick assets stay at \$4,000,000 and current liabilities fall.
- [o] 1.33
  > Quick assets stay at \$4,000,000, and current liabilities fall to \$3,000,000 after the repayment: \$4,000,000 ÷ \$3,000,000 = 1.33.
- 2.67
  > This is the current ratio after the change, \$8,000,000 ÷ \$3,000,000, which includes the remaining inventory. The quick ratio leaves inventory out.

Before the change, quick assets are \$1,000,000 + \$3,000,000 = \$4,000,000 and current liabilities \$5,000,000, a quick ratio of 0.80. Cutting inventory frees \$2,000,000 of cash, which goes straight to the bank, so cash ends where it started and current liabilities fall to \$3,000,000. The quick ratio rises to 1.33, and the current ratio rises from 2.00 to 2.67. The price increase affects income, not these balances.

```drawing
id: FIG-BAR-00351
# The same quick assets, with fewer debts to cover
text: Bars to compare. Quick assets, before and after: $4,000,000. Current liabilities: $3,000,000 (after) and $2,000,000 (repaid with the cash freed).
stack max=5000000 Quick assets, before and after
- gray 4000000 $4,000,000
stack max=5000000 Current liabilities
- green 3000000 $3,000,000 ;; After
- (hatch) 2000000 $2,000,000 ;; Repaid with the cash freed
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00419">

Grizzly Inc. buys \$18,250,000 of goods a year, evenly, on terms of net 30 with no discount, and pays on day 30. Its annual sales are \$25,550,000. Grizzly is considering stretching its payments to day 50. It estimates that late fees, higher prices, and lost supplier goodwill would cost 0.8% of purchases a year. Its bank line costs 7%. Using a 365-day year, what is the annual cost of stretching per dollar of financing it provides?

- 0.80%
  > This is the cost as a percentage of purchases. The cost per dollar of financing divides it by the \$1,000,000 that stretching keeps in Grizzly's hands.
- 5.84%
  > This divides by all 50 days of payables, \$2,500,000. Grizzly already has 30 days of free credit; stretching adds only 20 days, or \$1,000,000.
- 10.43%
  > This converts the 20 days at sales per day, \$70,000. Payables are owed for purchases, so a day of payables is worth a day of purchases, \$50,000.
- [o] 14.60%
  > Paying 20 days later keeps 20 × \$50,000 = \$1,000,000 more in Grizzly's hands, at an annual cost of 0.8% × \$18,250,000 = \$146,000.

Purchases are \$18,250,000 ÷ 365 = \$50,000 a day, so paying on day 50 instead of day 30 provides \$1,000,000 of financing. Its estimated cost is \$146,000 a year, or 14.60% per dollar, about twice the 7% bank line, before counting harder-to-price effects such as lower priority when goods are scarce. Grizzly should use the line and pay on time.

```drawing
id: FIG-BAR-00352
# Twenty more days, at about twice the price of the line
text: A timeline. Invoice. Day 30: Due. Day 50: Pays late. A period: $1,000,000 to use. It costs $146,000 a year, or 14.60%, against 7% on the bank line.
timeline 0..50
- 0 Invoice
- 30 Day 30 ;; Due
- 50 w=340 Day 50 ;; Pays late
- span green 30..50 $1,000,000 to use
small It costs $146,000 a year, or 14.60%, against 7% on the bank line.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00420">

Polar Inc. keeps \$5,000,000 face amount of 90-day commercial paper outstanding all year. Each of its four issues a year sells for \$4,940,000, so the discounts total \$240,000 a year. Polar pays \$15,000 a year for a bank line that backs the paper. It does not draw on the line, which would charge 6.5% on amounts drawn. Using simple rates, what is the effective annual cost of the commercial paper?

- 4.80%
  > This is the discount as a share of the face amount, \$240,000 ÷ \$5,000,000. Polar receives only \$4,940,000, and the backup line fee is also a cost.
- 4.86%
  > This divides the discounts by the \$4,940,000 Polar receives but leaves out the \$15,000 fee for the backup line, which Polar pays only because it issues paper.
- 5.10%
  > This counts both costs but divides by the \$5,000,000 face amount. Polar can use only the \$4,940,000 it receives.
- [o] 5.16%
  > The discounts of \$240,000 plus the \$15,000 line fee are \$255,000 a year, on the \$4,940,000 Polar can use.

As with any source, the effective rate is annual cost divided by the money Polar can use. The annual cost is \$240,000 of discounts plus the \$15,000 backup line fee, \$255,000, and Polar receives \$4,940,000 from each issue, so the rate is \$255,000 ÷ \$4,940,000 = 5.16%. That is well below the 6.5% the line would charge, which is why large, highly rated companies use commercial paper.

```drawing
id: FIG-BAR-00353
# Even with its backup line, the paper costs less
text: Bars to compare. Commercial paper: 5.16%: 4.86% (discounts) and 0.30%. Drawing on the bank line: 6.5%. The 0.30% is the $15,000 fee for the line that backs the paper.
stack max=6.5 Commercial paper: 5.16%
- gray 4.86 4.86% ;; Discounts
- green 0.3 0.30%
stack max=6.5 Drawing on the bank line
- gray 6.5 6.5%
small The 0.30% is the $15,000 fee for the line that backs the paper.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00421">

Kodiak Partners permanently needs \$1,200,000 more of working capital. A just-in-time arrangement would cut its average inventory by \$1,250,000, raise prices by 0.3% on its \$20,000,000 of annual purchases, and add \$25,000 of delivery and \$30,000 of expected stockout costs a year. Storage, insurance, and shrinkage cost 5% of average inventory a year, Kodiak's cost of capital is 9%, and a five-year term loan would cost 8%. Excluding the cost of the money tied up, what is just-in-time's annual cost per dollar of cash provided?

- (4.80%)
  > This also subtracts the \$112,500 cost of the money tied up (9% × \$1,250,000). Cost per dollar leaves that out, because the cost of money is what the comparison measures.
- [o] 4.20%
  > Higher prices of \$60,000, deliveries of \$25,000, and stockouts of \$30,000, less \$62,500 of storage saved, cost \$52,500 a year, on \$1,250,000 of cash provided.
- 4.38%
  > This divides the \$52,500 cost by the \$1,200,000 Kodiak needs. Cost per dollar divides by the cash the source provides, \$1,250,000.
- 9.20%
  > This leaves out the \$62,500 of storage, insurance, and shrinkage saved on the inventory Kodiak no longer holds.

The annual cost of just-in-time is the higher prices (0.3% × \$20,000,000 = \$60,000), more frequent deliveries (\$25,000), and added stockouts (\$30,000), less storage, insurance, and shrinkage saved (5% × \$1,250,000 = \$62,500): \$52,500 a year. Divided by the \$1,250,000 of cash provided, that is 4.20%, below the 8% term loan. Just-in-time is also a permanent source for a permanent need, as the matching principle asks, so it is the better choice if its estimates hold.

```drawing
id: FIG-BAR-00354
# Storage savings cover over half of the added costs
text: A running total: higher prices, $60,000; deliveries, plus $25,000; stockouts, plus $30,000; storage saved, minus $62,500; yearly cost, $52,500. On the $1,250,000 of cash it frees, that is 4.20%.
bridge h=360 $
- (start) Higher // prices | 60000
- gray Deliveries | +25000
- gray Stockouts | +30000
- Storage // saved | -62500
- (total) Yearly // cost | 52500
small On the $1,250,000 of cash it frees, that is 4.20%.
[phone]
table | Amount
- Higher prices | $60,000
- Deliveries | 25,000
- Stockouts | 30,000
- Storage saved | (62,500)
- (total) Yearly cost | $52,500
small On the $1,250,000 of cash it frees, that is 4.20%.
```

</MultipleChoice>
