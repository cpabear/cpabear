---
uid: bar-mix-yield-and-sales-variances
description: "Materials mix and yield variances, and sales price, volume, mix, and quantity variances. Free BAR chapter with practice questions."
---

# Mix, Yield, and Sales Variances

<Picture name="budget-blueprint-desk" />

[Variance Analysis](./variance-analysis.md) split the static budget variance into a sales volume variance and a flexible budget variance, and broke the cost side down into price and quantity variances for materials, labor, and overhead. This chapter carries the analysis one step further on each side and then puts the variances to work. On the cost side, when a product blends inputs that can substitute for one another, the quantity variance splits into a mix variance and a yield variance. On the revenue side, sales variances explain why revenue or contribution margin missed the budget: the prices charged, the number of units sold, and, for a company with several products, the mix of products sold. These are the variances that tell a manager whether a price cut paid off, or why a sales team that hit its unit target still left profit short.

The BAR blueprint tests this in Area I, Group A, Topic 3, with two tasks at the **Analysis** skill level: "Derive the appropriate variance analysis method to measure the key cost drivers by analyzing business scenarios," and "Interpret sales results by performing price, volume and mix analysis." Analysis means you will be given a business scenario and asked not just to compute a variance, but to choose the one that answers the question and to say what it means.

The chapter starts with materials mix and yield variances and the same split for labor, then works through the sales price, volume, mix, and quantity variances, including market size and market share. The last two sections draw on both chapters: how to interpret variances (who is responsible, how variances are linked, when a favorable variance is bad news, and when one is worth investigating), and four scenario cases in which you choose the variance that answers a manager's question. Both use the price, quantity, and overhead variances built in [Standard Costs](./variance-analysis.md#standard-costs), so review that section first if they are not fresh. The chapter closes with a summary of formulas and practice questions.

---

## Materials Mix and Yield Variances {/* #materials-mix-and-yield-variances */}

<Picture name="cook" />

When a product blends inputs that can substitute for one another, such as grains in a cereal, chemicals in a compound, or senior and junior staff on an engagement, the materials quantity variance can be split further. The **mix variance** measures the cost of using the inputs in a different proportion than the standard recipe. The **yield variance** measures the cost of using more or less total input than the standard allows for the output achieved. The blueprint does not name these variances, and they appear less often than the basic ones, so learn the idea and one example.

$$
\text{Mix Variance} = \text{Sum over inputs of } (\text{AQ} - \text{Total AQ} \times \text{Standard Mix \%}) \times \text{SP}
$$

$$
\text{Yield Variance} = (\text{Total AQ} - \text{Total SQ Allowed}) \times \text{Standard Weighted-Average Price per Unit of Input}
$$

**Sun Bear Foods** makes granola. Its standard recipe is 60% oats at \$2 per lb and 40% honey at \$7 per lb, a weighted-average standard price of \$4.00 per lb of input, and 10 lbs of input should yield 8 lbs of granola (an 80% yield). In April it made 8,000 lbs of granola from 6,825 lbs of oats and 3,675 lbs of honey: 10,500 lbs of input in a 65% and 35% mix. The standard input allowed for 8,000 lbs of output is 8,000 ÷ 80% = 10,000 lbs.

| Input | Actual lbs | Actual total at standard mix | Standard price | Mix variance |
|---|---:|---:|---:|---:|
| Oats | 6,825 | 6,300 | \$2 | \$1,050 U |
| Honey | 3,675 | 4,200 | \$7 | \$3,675 F |
| **Total** | **10,500** | **10,500** | | **\$2,625 F** |

The yield variance is (10,500 - 10,000) × \$4.00 = **\$2,000 U**. Together they equal the materials quantity variance of **\$625 F**: oats (6,825 - 6,000) × \$2 = \$1,650 U, and honey (3,675 - 4,000) × \$7 = \$2,275 F.

Sun Bear saved \$2,625 by using less honey than the recipe calls for, but it took 500 more pounds of input to make the same granola, which cost \$2,000. The net saving is \$625, before asking whether customers notice the difference. The same split works for labor: a labor mix variance for staffing a job with more senior workers than planned, and a labor yield variance for the total hours.

```drawing
id: FIG-BAR-00036
# More pounds, but less of the costly honey
text: Two recipes for 8,000 pounds of Sun Bear's granola. The standard is 10,000 pounds of input: 6,000 of oats at $2 and 4,000 of honey at $7. In April it took 10,500 pounds: 6,825 of oats and 3,675 of honey. The extra 500 pounds cost $2,000, and the cheaper mix saved $2,625.
stack max=10500 The standard recipe: 10,000 pounds
- gray 6000 6,000 ;; Oats, at $2
- green 4000 4,000 ;; Honey, at $7
stack max=10500 In April: 10,500 pounds
- gray 6825 6,825 ;; Oats
- green 3675 3,675 ;; Honey
```

<MultipleChoice id="MCQ-BAR-00158">

Polar Inc. makes sorbet from fruit puree, with a standard price of \$3.00 a pound, and sugar syrup, at \$1.00 a pound, blended 70% puree and 30% syrup. The standard yield is 9 pounds of sorbet from every 10 pounds of input. In July, Polar made 18,000 pounds of sorbet from 14,000 pounds of puree and 7,000 pounds of syrup. What was Polar's materials yield variance for July?

- \$1,000 unfavorable
  > This is the whole materials quantity variance, which combines the \$2,400 unfavorable yield variance with a \$1,400 favorable mix variance.
- \$2,000 unfavorable
  > This prices the 1,000 extra pounds at a simple average of the two prices, \$2.00. The yield variance uses the weighted-average standard price at the standard mix, \$2.40.
- [o] \$2,400 unfavorable
  > The 18,000 pounds of output allow 20,000 pounds of input, Polar used 21,000, and each extra pound costs \$2.40 at the standard mix (70% × \$3.00 + 30% × \$1.00).
- \$7,200 unfavorable
  > This compares the 21,000 pounds of input with the 18,000 pounds of output, ignoring the 90% standard yield. The standard allows 18,000 ÷ 90% = 20,000 pounds of input.

The standard input allowed for 18,000 pounds of sorbet is 18,000 ÷ 0.9 = 20,000 pounds, at a weighted-average standard price of \$2.40 a pound. Polar used 21,000 pounds, so the yield variance is (21,000 - 20,000) × \$2.40 = \$2,400 unfavorable. The mix variance is (14,000 - 14,700) × \$3.00 + (7,000 - 6,300) × \$1.00 = \$1,400 favorable, because Polar used proportionally more of the cheaper syrup. Together they make up the \$1,000 unfavorable materials quantity variance. The cheaper mix saved \$1,400, but it took 1,000 more pounds of input to make the same sorbet.

```drawing
id: FIG-BAR-00571
# 1,000 pounds more than 18,000 pounds of sorbet should take
text: Bars to compare. Allowed: 20,000 pounds: 14,000 (puree) and 6,000 (syrup). Used: 21,000 pounds: 14,000 (puree) and 7,000 (syrup). Yield prices each extra pound at $2.40, the average of the standard mix.
stack max=21000 Allowed: 20,000 pounds
- gray 14000 14,000 ;; Puree
- green 6000 6,000 ;; Syrup
stack max=21000 Used: 21,000 pounds
- gray 14000 14,000 ;; Puree
- green 7000 7,000 ;; Syrup
small Yield prices each extra pound at $2.40, the average of the standard mix.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00159">

Sun Bear Foods also makes trail mix from peanuts, with a standard price of \$2.00 a pound, and almonds, at \$6.00 a pound, blended 75% peanuts and 25% almonds. The standard yield is 9 pounds of trail mix from every 10 pounds of input. In May, Sun Bear made 9,000 pounds of trail mix from 7,200 pounds of peanuts and 3,600 pounds of almonds. What was Sun Bear's materials mix variance for May?

- \$2,400 unfavorable
  > This is the yield variance: 10,800 pounds used against the 10,000 allowed, × the \$3.00 weighted-average standard price. The mix variance concerns the proportions, not the total.
- \$3,600 favorable
  > The amount is right, but the direction is reversed. Sun Bear used a larger share of the more expensive almonds than the recipe calls for, which raises cost.
- [o] \$3,600 unfavorable
  > At the standard mix, 10,800 pounds would be 8,100 pounds of peanuts and 2,700 of almonds: (7,200 - 8,100) × \$2.00 + (3,600 - 2,700) × \$6.00 = \$1,800 F + \$5,400 U.
- \$6,000 unfavorable
  > This is the whole materials quantity variance, which combines the \$3,600 mix variance with the \$2,400 yield variance.

The mix variance compares the actual quantity of each input with what it would have been at the standard mix of the actual total input, 10,800 pounds: 8,100 pounds of peanuts and 2,700 of almonds. Sun Bear used 900 fewer pounds of peanuts (\$1,800 favorable) and 900 more pounds of almonds (\$5,400 unfavorable), for a mix variance of \$3,600 unfavorable. The standard input allowed is 9,000 ÷ 0.9 = 10,000 pounds, so the yield variance is (10,800 - 10,000) × \$3.00 = \$2,400 unfavorable. Together they make up the \$6,000 unfavorable materials quantity variance.

```drawing
id: FIG-BAR-00572
# 900 pounds of peanuts became 900 pounds of almonds
text: Bars to compare. 10,800 pounds at the standard mix: 8,100 (peanuts, at $2.00) and 2,700 (almonds, at $6.00). As Sun Bear blended them: 7,200 (peanuts) and 3,600 (almonds). Each pound switched costs $4.00 more: $3,600 in all.
stack max=10800 10,800 pounds at the standard mix
- gray 8100 8,100 ;; Peanuts, at $2.00
- green 2700 2,700 ;; Almonds, at $6.00
stack max=10800 As Sun Bear blended them
- gray 7200 7,200 ;; Peanuts
- green 3600 3,600 ;; Almonds
small Each pound switched costs $4.00 more: $3,600 in all.
```

</MultipleChoice>

### Labor Mix and Yield Variances {/* #labor-mix-and-yield-variances */}

<Picture name="team" />

The mix and yield split works for any inputs that can substitute for each other, and in service businesses the inputs are often hours of staff at different pay grades. The **labor mix variance** measures the cost of staffing with a different proportion of grades than the standard calls for, and the **labor yield variance** measures the cost of using more or fewer total hours than the output allows. The formulas are the materials formulas, with hours in place of pounds and standard wage rates in place of standard prices, and together the two variances make up the labor efficiency variance.

Kodiak Partners, a tax practice, staffs its returns 40% with senior staff at a standard rate of \$60 an hour and 60% with junior staff at \$30, a weighted-average standard rate of \$42, and allows 10 hours per return. In March it prepared 300 returns using 1,550 senior hours and 1,550 junior hours, 3,100 hours against the 3,000 allowed. At the standard mix, 3,100 hours would have been 1,240 senior and 1,860 junior hours:

- **Labor mix variance** = (1,550 - 1,240) × \$60 + (1,550 - 1,860) × \$30 = \$18,600 U + \$9,300 F = **\$9,300 U**
- **Labor yield variance** = (3,100 - 3,000) × \$42 = **\$4,200 U**

Together they equal the \$13,500 unfavorable labor efficiency variance: senior staff (1,550 - 1,200) × \$60 = \$21,000 U and junior staff (1,550 - 1,800) × \$30 = \$7,500 F. Leaning on senior staff cost \$9,300, and it did not save time: the returns still took 100 hours more than standard. Paying more or less than the standard rate per hour is a separate matter, measured by the labor rate variance.

```drawing
id: FIG-BAR-00037
# Senior staff worked 5 of every 10 hours, not 4
text: Out of every 10 hours that Kodiak Partners works on tax returns, the standard gives 4 to senior staff at $60 and 6 to junior staff at $30. In March, senior staff worked 5 of every 10. The richer mix cost $9,300, and the 100 hours over the 3,000 allowed cost $4,200.
svg h=300
<text x="0" y="46" font-weight="500">The standard</text><text class="ax" x="0" y="92">3,000 hours</text>
<many picture="clock" count="10" across="10" x="400" y="10" size="100" step="124" green="4" />
<text x="0" y="226" font-weight="500">In March</text><text class="ax" x="0" y="272">3,100 hours</text>
<many picture="clock" count="10" across="10" x="400" y="190" size="100" step="124" green="5" />
small Senior hours in color, junior hours in gray
[phone]
svg h=340 w=760
<text x="0" y="36" font-weight="500">The standard: 3,000 hours</text>
<many picture="clock" count="10" across="10" x="0" y="64" size="68" step="76" green="4" />
<text x="0" y="226" font-weight="500">In March: 3,100 hours</text>
<many picture="clock" count="10" across="10" x="0" y="254" size="68" step="76" green="5" />
small Senior hours in color, junior hours in gray
```

<MultipleChoice id="MCQ-BAR-00160">

Grizzly Inc.'s field service department staffs repair jobs 25% with master technicians, at a standard rate of \$48 an hour, and 75% with apprentices, at \$24 an hour, and allows 4 hours per job. In June it completed 500 jobs using 700 master technician hours and 1,400 apprentice hours. The master technicians were paid \$50 an hour. What was the department's labor mix variance for June?

- \$3,000 unfavorable
  > This is the labor yield variance: 100 hours above the 2,000 allowed × the \$30 weighted-average standard rate. The mix variance concerns the proportions of hours, not the total.
- \$4,200 favorable
  > The amount is right, but the direction is reversed. The department used a larger share of the more expensive master technicians than the standard calls for, which raises cost.
- [o] \$4,200 unfavorable
  > At the standard mix, 2,100 hours would be 525 master and 1,575 apprentice hours: (700 - 525) × \$48 + (1,400 - 1,575) × \$24 = \$8,400 U + \$4,200 F.
- \$7,200 unfavorable
  > This is the whole labor efficiency variance, which combines the \$4,200 mix variance with the \$3,000 yield variance.

The mix variance compares each grade's actual hours with its share of the actual total hours at the standard mix. The 2,100 hours used would have been 525 master technician hours (25%) and 1,575 apprentice hours (75%). The department used 175 more master hours (\$8,400 unfavorable) and 175 fewer apprentice hours (\$4,200 favorable), a mix variance of \$4,200 unfavorable. The yield variance is (2,100 - 2,000) × \$30 = \$3,000 unfavorable, where \$30 is the weighted-average standard rate (25% × \$48 + 75% × \$24), and the two make up the \$7,200 unfavorable labor efficiency variance. The \$50 actual rate affects only the labor rate variance.

```drawing
id: FIG-BAR-00573
# Masters did 175 hours that apprentices should have done
text: A table. Master technicians, $48, Standard mix: 525; Used: 700; Cost of the change: $8,400 more. Apprentices, $24, Standard mix: 1,575; Used: 1,400; Cost of the change: $4,200 less. Total, Standard mix: 2,100; Used: 2,100; Cost of the change: $4,200 more.
table Hours | Standard mix | Used | Cost of the change
- Master technicians, $48 | 525 | 700 | $8,400 more
- Apprentices, $24 | 1,575 | 1,400 | $4,200 less
- (total) Total | 2,100 | 2,100 | $4,200 more
[phone]
table Hours | Mix | Used | Cost
- Masters | 525 | 700 | $8,400
- Apprentices | 1,575 | 1,400 | (4,200)
- (total) Total | 2,100 | 2,100 | $4,200
```

</MultipleChoice>

---

## Sales Variances: Price, Volume, Mix, and Quantity {/* #sales-variances-price-volume-mix-and-quantity */}

<Picture name="shopkeeper" />

When revenue or contribution margin differs from the budget, management wants to know **why**. Sales variances split the difference into three drivers: the prices charged, the number of units sold, and the mix of products sold. The flexible budget comparison in [Variance Analysis](./variance-analysis.md#worked-example-polar-inc) has already isolated the first two for Polar Inc.: an \$18,000 favorable sales price variance and a \$20,000 unfavorable sales volume variance.

The **sales price variance** isolates the effect of charging a different price:

$$
\text{Sales Price Variance} = (\text{Actual Price} - \text{Budgeted Price}) \times \text{Actual Quantity Sold}
$$

The **sales volume variance** isolates the effect of selling a different number of units. It is usually measured in **budgeted contribution margin**, so that it shows the effect on profit:

$$
\text{Sales Volume Variance} = (\text{Actual Quantity} - \text{Budgeted Quantity}) \times \text{Budgeted CM per Unit}
$$

For a company with several products, the volume variance splits into two parts. The **sales mix variance** captures selling a different proportion of products than planned. The **sales quantity variance** captures selling more or fewer units in total at the budgeted mix.

$$
\text{Sales Mix Variance} = (\text{Actual Mix \%} - \text{Budgeted Mix \%}) \times \text{Total Actual Units} \times \text{Budgeted CM per Unit}
$$

$$
\text{Sales Quantity Variance} = (\text{Total Actual Units} - \text{Total Budgeted Units}) \times \text{Budgeted Mix \%} \times \text{Budgeted CM per Unit}
$$

In all of these, a positive result is favorable. Some questions measure the volume variance in revenue terms, multiplying by the budgeted price instead of the budgeted CM. Read the requirement to see which one is asked for. When industry data is available, the quantity variance can be split once more, into a **market size variance** (the whole market grew or shrank) and a **market share variance** (the company won or lost share of it).

<MultipleChoice id="MCQ-BAR-00161">

Moon Bear Outdoors budgeted to sell 12,000 tents at \$80 each, with a variable cost of \$50 a tent. It sold 11,000 tents at \$83 each, and its variable cost was \$51 a tent. What were Moon Bear's sales price variance and its sales volume variance measured in contribution margin, respectively?

- [o] \$33,000 F; \$30,000 U
  > The \$3 higher price on the 11,000 tents sold adds \$33,000. Selling 1,000 fewer tents than budgeted loses 1,000 × \$30 of budgeted contribution margin.
- \$33,000 F; \$32,000 U
  > This measures the volume variance at the actual contribution margin of \$32. The volume variance uses the budgeted \$30, so that the price and cost changes stay out of it.
- \$33,000 F; \$80,000 U
  > This measures the volume variance at the budgeted selling price, which is the revenue version. The question asks for the volume variance in contribution margin.
- \$36,000 F; \$30,000 U
  > This applies the \$3 price increase to the 12,000 tents budgeted. The price variance uses the quantity actually sold.

The sales price variance is (\$83 - \$80) × 11,000 = \$33,000 favorable. The sales volume variance is (11,000 - 12,000) × (\$80 - \$50) = \$30,000 unfavorable. The \$1 rise in variable cost is a separate cost variance of \$11,000 unfavorable. Together with the price and volume variances it accounts for the change in contribution margin, from \$360,000 budgeted to \$352,000 actual.

```drawing
id: FIG-BAR-00574
# Price made up for volume, but variable cost rose too
text: A running total: Budget, $360,000; $3 more on 11,000 tents, plus $33,000; 1,000 fewer tents, minus $30,000; $1 more cost a tent, minus $11,000; actual, $352,000. Contribution margin.
bridge h=360 min=300000 $
- (start) Budget | 360000
- $3 more on // 11,000 tents | +33000
- 1,000 fewer // tents | -30000
- $1 more // cost a tent | -11000
- (total) Actual | 352000
small Contribution margin. The columns start at $300,000.
[phone]
table | Amount
- Budget | $360,000
- $3 more on 11,000 tents | 33,000
- 1,000 fewer tents | (30,000)
- $1 more cost a tent | (11,000)
- (total) Actual | $352,000
small Contribution margin. 
```

</MultipleChoice>

### Worked Example: Bear Co. Multi-Product Sales {/* #worked-example-bear-co-multi-product-sales */}

**Bear Co.** sells two products. Actual variable cost per unit equaled budget.

| Product | Budgeted Units | Budgeted Price | Budgeted CM/Unit | Actual Units | Actual Price |
|---|---:|---:|---:|---:|---:|
| Alpha | 6,000 | \$40 | \$16 | 5,500 | \$42 |
| Beta | 4,000 | \$60 | \$30 | 5,500 | \$58 |
| **Total** | **10,000** | | | **11,000** | |

The budgeted mix was 60% Alpha and 40% Beta. The actual mix was 50% of each.

| Variance | Alpha | Beta | Total |
|---|---|---|---|
| **Price:** (AP - BP) × actual units | (\$42 - \$40) × 5,500 = \$11,000 F | (\$58 - \$60) × 5,500 = \$11,000 U | \$0 |
| **Mix:** (actual % - budget %) × 11,000 × budgeted CM | (50% - 60%) × 11,000 × \$16 = \$17,600 U | (50% - 40%) × 11,000 × \$30 = \$33,000 F | \$15,400 F |
| **Quantity:** (11,000 - 10,000) × budget % × budgeted CM | 1,000 × 60% × \$16 = \$9,600 F | 1,000 × 40% × \$30 = \$12,000 F | \$21,600 F |
| **Volume (mix + quantity):** (actual - budgeted units) × budgeted CM | (5,500 - 6,000) × \$16 = \$8,000 U | (5,500 - 4,000) × \$30 = \$45,000 F | \$37,000 F |

<Picture name="calculator-tape" />

To check the result, budgeted CM was (6,000 × \$16) + (4,000 × \$30) = \$216,000. Actual CM was 5,500 × (\$42 - \$24) + 5,500 × (\$58 - \$30) = \$99,000 + \$154,000 = \$253,000, where \$24 and \$30 are the budgeted variable costs. The \$37,000 increase equals the price variance (\$0) plus the volume variance (\$37,000). A shortcut confirms the quantity variance: the budgeted average CM was \$216,000 ÷ 10,000 = \$21.60 per unit, and 1,000 extra units × \$21.60 = \$21,600.

The story is now clear. The price changes canceled out. Bear Co. sold 1,000 more units than planned, worth \$21,600, and it shifted its sales toward Beta, the product with the higher margin, worth another \$15,400.

```drawing
id: FIG-BAR-00038
# Bear sold more, and more of the better product
text: Bear Co.'s contribution margin, from the budget of $216,000 to the actual $253,000. Selling 1,000 more units adds $21,600, and selling a larger share of Beta, the product with the higher margin, adds $15,400. The price changes cancel out.
bridge h=400 min=180000 $
- (start) Budget | 216000
- 1,000 more // units | +21600
- A larger share // of Beta | +15400
- (total) Actual | 253000
small The columns start at $180,000.
[phone]
bridge h=400 min=180 $
- (start) Budget | 216
- More units | +21.6
- More Beta | +15.4
- (total) Actual | 253
small In thousands. The columns start at $180,000.
```

:::tip[Exam Tip]

A favorable mix variance means the mix shifted toward products with **higher contribution margins per unit**, not higher prices. That is why mix variances are computed with budgeted CM per unit.

:::

<MultipleChoice id="MCQ-BAR-00162">

Kodiak Inc. sells two tents. Its Year 2 budget and actual unit sales were:

| Tent | Budgeted units | Budgeted price | Budgeted CM per unit | Actual units |
|---|---:|---:|---:|---:|
| Basic | 7,500 | \$30 | \$12 | 6,600 |
| Pro | 2,500 | 80 | 36 | 4,400 |

Actual selling prices and variable costs per unit equaled the budget. What is Kodiak's total sales mix variance for Year 2, measured in contribution margin?

- \$18,000 favorable
  > This is the sales quantity variance: 1,000 more tents than budgeted × the budgeted average contribution margin of \$18. It measures the change in total units at the budgeted mix, not the change in mix.
- \$36,000 favorable
  > This applies the change in mix percentages to the 10,000 budgeted tents. The mix variance applies them to the 11,000 tents actually sold.
- [o] \$39,600 favorable
  > The mix moved from 75% Basic and 25% Pro to 60% and 40%: Basic (60% - 75%) × 11,000 × \$12 = \$19,800 unfavorable, and Pro (40% - 25%) × 11,000 × \$36 = \$59,400 favorable.
- \$57,600 favorable
  > This is the whole sales volume variance, (6,600 - 7,500) × \$12 + (4,400 - 2,500) × \$36. It includes the \$18,000 quantity variance as well as the mix variance.

Kodiak sold 11,000 tents against a budget of 10,000, and the mix moved toward the Pro tent, which earns \$36 of contribution margin against \$12 for the Basic. The mix variance is \$59,400 favorable less \$19,800 unfavorable, or \$39,600 favorable. The quantity variance is 1,000 × \$18 = \$18,000 favorable, where \$18 is the budgeted average contribution margin (75% × \$12 + 25% × \$36). Together they make up the \$57,600 favorable sales volume variance. The budgeted prices are not needed, because the mix variance is measured in contribution margin.

```drawing
id: FIG-BAR-00575
# 1,650 tents moved from the Basic to the Pro
text: Bars to compare. 11,000 tents at the budgeted mix: 8,250 (Basic, $12 each) and 2,750 (Pro, $36 each). The 11,000 tents sold: 6,600 (Basic) and 4,400 (Pro). Each tent that moved earns $24 more: $39,600 in all.
stack max=11000 11,000 tents at the budgeted mix
- gray 8250 8,250 ;; Basic, $12 each
- green 2750 2,750 ;; Pro, $36 each
stack max=11000 The 11,000 tents sold
- gray 6600 6,600 ;; Basic
- green 4400 4,400 ;; Pro
small Each tent that moved earns $24 more: $39,600 in all.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00163">

Grizzly Inc. sells two lines of steel shelving. Its Year 2 budget and actual unit sales were:

| Line | Budgeted units | Budgeted CM per unit | Actual units |
|---|---:|---:|---:|
| Standard | 9,000 | \$10 | 9,800 |
| Heavy-duty | 3,000 | 30 | 4,200 |

Actual selling prices and variable costs per unit equaled the budget. What is Grizzly's total sales quantity variance for Year 2, measured in contribution margin?

- \$14,000 favorable
  > This is the sales mix variance, from the shift in mix from 75% and 25% to 70% and 30% across 14,000 units. The quantity variance holds the budgeted mix.
- [o] \$30,000 favorable
  > Grizzly sold 2,000 more units than budgeted, and at the budgeted mix each earns an average of \$15 (75% × \$10 + 25% × \$30).
- \$40,000 favorable
  > This multiplies the 2,000 extra units by a simple average contribution margin of \$20. The budgeted average is weighted by the budgeted mix, 75% and 25%.
- \$44,000 favorable
  > This is the whole sales volume variance, 800 × \$10 + 1,200 × \$30. It includes the \$14,000 mix variance as well as the quantity variance.

The sales quantity variance is (total actual units - total budgeted units) × budgeted mix % × budgeted CM per unit. Grizzly sold 14,000 units against 12,000 budgeted, so Standard contributes 2,000 × 75% × \$10 = \$15,000 and Heavy-duty 2,000 × 25% × \$30 = \$15,000, a total of \$30,000 favorable. The mix variance is (70% - 75%) × 14,000 × \$10 + (30% - 25%) × 14,000 × \$30 = \$7,000 U + \$21,000 F = \$14,000 F, and the two make up the \$44,000 favorable sales volume variance.

```drawing
id: FIG-BAR-00576
# 2,000 more units add $30,000 before the mix adds anything
text: A running total: Budget, $180,000; 2,000 more units at $15, plus $30,000; more heavy-duty, plus $14,000; actual, $224,000. Contribution margin. The budgeted average is $15 a unit.
bridge h=360 min=150000 $
- (start) Budget | 180000
- 2,000 more // units at $15 | +30000
- More // heavy-duty | +14000
- (total) Actual | 224000
small Contribution margin. The budgeted average is $15 a unit. The columns start at $150,000.
[phone]
table | Amount
- Budget | $180,000
- 2,000 more units at $15 | 30,000
- More heavy-duty | 14,000
- (total) Actual | $224,000
small Contribution margin. The budgeted average is $15 a unit. 
```

</MultipleChoice>

### Market Size and Market Share Variances {/* #market-size-and-market-share-variances */}

<Picture name="stake" />

The sales quantity variance says that a company sold more or fewer units than planned, but not why. When industry data is available, it splits into a **market size variance**, the effect of the whole market growing or shrinking, and a **market share variance**, the effect of winning or losing a share of it. The first is largely outside management's control; the second measures how the company did against its competitors.

$$
\text{Market Size Variance} = (\text{Actual Market Units} - \text{Budgeted Market Units}) \times \text{Budgeted Share} \times \text{Budgeted Average CM per Unit}
$$

$$
\text{Market Share Variance} = (\text{Actual Share} - \text{Budgeted Share}) \times \text{Actual Market Units} \times \text{Budgeted Average CM per Unit}
$$

The budgeted average CM per unit is the one used for the quantity variance, weighted by the budgeted mix, so the two variances add up to the sales quantity variance. As with the other sales variances, a positive result is favorable.

Suppose Bear Co.'s budget of 10,000 units assumed a 10% share of a 100,000-unit market. The market actually grew to 120,000 units, and Bear's 11,000 units were a share of about 9.2%. At Bear's budgeted average CM of \$21.60, the market size variance is (120,000 - 100,000) × 10% × \$21.60 = **\$43,200 F**, and the market share variance is (11,000 - 12,000) × \$21.60 = **\$21,600 U**, since a 10% share of the actual market would have been 12,000 units. Together they equal the \$21,600 favorable quantity variance. The story changes: Bear's extra sales came from a growing market, and it actually lost ground to its competitors.

```drawing
id: FIG-BAR-00039
# Bear sold more units and still lost ground
text: Bear Co.'s units. The budget was 10,000, a 10% share of the market. The market grew, so a 10% share would have been 12,000. Bear sold 11,000: more than the budget, and 1,000 fewer than its old share.
columns h=380
- gray Budget | 10,000
- gray 10% of the // larger market | 12,000
- green Sold | 11,000
```

<MultipleChoice id="MCQ-BAR-00164">

Cub Co. budgeted Year 2 sales of 12,000 bunk beds, a 15% share of an expected market of 80,000 beds, with a budgeted contribution margin of \$150 a bed. The market turned out to be 70,000 beds, and Cub sold 11,200 beds at budgeted prices and costs. What was Cub's market share variance for Year 2?

- [o] \$105,000 favorable
  > Cub's share rose from 15% to 16% (11,200 ÷ 70,000) of the actual 70,000-bed market, a gain of 700 beds × \$150.
- \$120,000 favorable
  > This applies the 1-point gain in share to the budgeted market of 80,000 beds. The market share variance uses the actual market size, so that the change in the market's size stays in the market size variance.
- \$120,000 unfavorable
  > This is the sales quantity variance, 800 fewer beds than budgeted × \$150. It combines the market share and market size variances.
- \$225,000 unfavorable
  > This is the market size variance: the market shrank by 10,000 beds, and at the budgeted 15% share that cost Cub 1,500 beds × \$150.

Cub sold 800 fewer beds than budgeted, a sales quantity variance of \$120,000 unfavorable, but it was not losing to competitors. Its share rose to 11,200 ÷ 70,000 = 16%, so the market share variance is (16% - 15%) × 70,000 × \$150 = \$105,000 favorable. The market size variance, (70,000 - 80,000) × 15% × \$150 = \$225,000 unfavorable, explains the shortfall: the market shrank. The two together equal the \$120,000 unfavorable quantity variance.

```drawing
id: FIG-BAR-00577
# The market shrank, and Cub took a larger share of it
text: A running total: Budget, 12,000; a smaller market, minus 1,500; a larger share, plus 700; sold, 11,200. Beds, each worth $150 of contribution margin.
bridge h=360 min=9000
- (start) Budget | 12000
- A smaller // market | -1500
- A larger // share | +700
- (total) Sold | 11200
small Beds, each worth $150 of contribution margin. The columns start at 9,000.
[phone]
table | Amount
- Budget | 12,000
- A smaller market | (1,500)
- A larger share | 700
- (total) Sold | 11,200
small Beds, each worth $150 of contribution margin. 
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00165">

Panda Industries budgeted Year 2 sales of 30,000 crates, a 12% share of an expected market of 250,000 crates, with a budgeted contribution margin of \$20 a crate. The market grew to 300,000 crates, and Panda sold 33,000 crates at budgeted prices and costs. What was Panda's market size variance for Year 2?

- \$60,000 favorable
  > This is the sales quantity variance, 3,000 more crates than budgeted × \$20. It combines the market size variance with an unfavorable market share variance.
- \$60,000 unfavorable
  > This is the market share variance: Panda's share fell from 12% to 11% of the actual 300,000-crate market, 3,000 crates × \$20.
- \$110,000 favorable
  > This applies Panda's actual 11% share to the growth in the market. The market size variance holds share at the budgeted 12%, so that the loss of share stays in the market share variance.
- [o] \$120,000 favorable
  > The market grew by 50,000 crates, and at the budgeted 12% share that is worth 6,000 crates × \$20.

The market size variance is (300,000 - 250,000) × 12% × \$20 = \$120,000 favorable, the contribution margin a growing market would have brought at the budgeted share. Panda's share fell to 33,000 ÷ 300,000 = 11%, so the market share variance is (11% - 12%) × 300,000 × \$20 = \$60,000 unfavorable. Together they make up the \$60,000 favorable sales quantity variance. Had Panda held its 12% share, it would have sold 36,000 crates.

```drawing
id: FIG-BAR-00578
# The market's growth was worth 6,000 more crates
text: Bars to compare. 12% of the 300,000-crate market: 30,000 (budget) and 6,000 (from growth). What Panda sold: 11%: 33,000 and 3,000 (share lost). Each crate is worth $20 of contribution margin.
stack max=36000 12% of the 300,000-crate market
- gray 30000 30,000 ;; Budget
- green 6000 6,000 ;; From growth
stack max=36000 What Panda sold: 11%
- dark 33000 33,000
- (hatch) 3000 3,000 ;; Share lost
small Each crate is worth $20 of contribution margin.
```

</MultipleChoice>

### Judging a Price Cut {/* #judging-a-price-cut */}

<Picture name="sleeping-bags" />

A price change moves two variances at once, so they have to be read together. A price cut produces an unfavorable sales price variance on every unit sold, and, if it works, a favorable sales volume variance on the extra units it wins. Revenue alone cannot say which is larger, because each extra unit also carries its variable cost.

Suppose Moon Bear Outdoors budgeted to sell 10,000 sleeping bags at \$60, with a variable cost of \$36, for a budgeted contribution margin of \$24 a bag. To win a new big-box customer, the sales manager cut the price to \$55, and Moon Bear sold 13,000 bags at the budgeted variable cost. The sales manager points to revenue of \$715,000, up 19% from the \$600,000 budgeted. Did the price cut pay off?

The question is whether the volume the cut won was worth the margin it gave up, so set the sales price variance against the sales volume variance, measured in contribution margin:

| Variance | Computation | Amount |
|---|---|---:|
| Sales price | (\$55 - \$60) × 13,000 | \$65,000 U |
| Sales volume | (13,000 - 10,000) × \$24 | \$72,000 F |
| **Net effect on contribution margin** | | **\$7,000 F** |

Contribution margin rose from \$240,000 to 13,000 × \$19 = \$247,000, so the cut paid off, but by \$7,000, nothing like the \$115,000 increase in revenue. Revenue overstates the gain because each extra bag carries its \$36 variable cost, and every bag, including the 10,000 Moon Bear expected to sell anyway, now earns \$5 less. Selling about 370 fewer bags, or taking on more than \$7,000 of new fixed costs to serve the customer, such as added warehouse space, would have turned the result unfavorable. The price variance alone would have condemned the decision, and revenue alone would have overpraised it; only the two variances together answer the question.

```drawing
id: FIG-BAR-00040
# $115,000 more revenue, $7,000 more margin
text: Moon Bear Outdoors' contribution margin after its price cut. It starts at the budget of $240,000. The 3,000 extra bags add $72,000, and earning $5 less on each of 13,000 bags takes off $65,000. It ends at $247,000, only $7,000 higher, though revenue rose $115,000.
bridge h=400 min=200000 $
- (start) Budget | 240000
- 3,000 more // bags | +72000
- $5 less on // every bag | -65000
- (total) Actual | 247000
small Contribution margin. The columns start at $200,000.
[phone]
bridge h=400 min=200 $
- (start) Budget | 240
- More // bags | +72
- $5 less // a bag | -65
- (total) Actual | 247
small In thousands. The columns start at $200,000.
```

<MultipleChoice id="MCQ-BAR-00166">

Grizzly Inc. budgeted to sell 20,000 storage cabinets at \$40 each, with a variable cost of \$25 a cabinet. To match a competitor's promotion, it cut the price to \$37 and sold 24,000 cabinets. Variable cost per cabinet and fixed costs were as budgeted. What was the net effect of the price cut on Grizzly's contribution margin, compared with the budget?

- [o] \$12,000 unfavorable
  > The sales price variance, 24,000 × \$3 = \$72,000 unfavorable, outweighs the sales volume variance, 4,000 × \$15 = \$60,000 favorable.
- \$24,000 unfavorable
  > This measures the volume variance at the new contribution margin of \$12 (4,000 × \$12 = \$48,000). The volume variance uses the budgeted \$15, because the price variance already charges the lower price on every cabinet sold, including the extra 4,000.
- \$72,000 unfavorable
  > This is the sales price variance alone. It leaves out the \$60,000 of budgeted contribution margin earned on the 4,000 extra cabinets.
- \$88,000 favorable
  > This is the change in revenue, from \$800,000 to \$888,000. Each extra cabinet also carries a \$25 variable cost, so revenue overstates the effect on profit.

Set the sales price variance against the sales volume variance. The price variance is (\$37 - \$40) × 24,000 = \$72,000 unfavorable, and the volume variance is (24,000 - 20,000) × \$15 = \$60,000 favorable, a net effect of \$12,000 unfavorable. As a check, contribution margin fell from 20,000 × \$15 = \$300,000 to 24,000 × \$12 = \$288,000. The cut won 4,000 cabinets, but not enough to make up for the \$3 given up on all 24,000.

```drawing
id: FIG-BAR-00579
# 4,000 more cabinets, and less to show for them
text: A table. Cabinets sold, Budget: 20,000; After the cut: 24,000. Contribution margin each, Budget: $15; After the cut: $12. Contribution margin, Budget: $300,000; After the cut: $288,000.
table | Budget | After the cut
- Cabinets sold | 20,000 | 24,000
- Contribution margin each | $15 | __$12__
- (total) Contribution margin | $300,000 | $288,000
[phone]
table | Budget | After
- Cabinets sold | 20,000 | 24,000
- Margin each | $15 | __$12__
- (total) Total | $300,000 | $288,000
```

</MultipleChoice>

---

## Interpreting Variances {/* #interpreting-variances */}

A variance is a signal, not a verdict. Before acting on one, ask who could have controlled it, what else it is connected to, and whether it is worth investigating.

### Who Is Responsible {/* #who-is-responsible */}

Responsibility follows control. A variance should be charged to the manager who could have influenced it, which is not always the department where it shows up.

| Variance | Usually answers to | Common causes |
|---|---|---|
| Materials price | Purchasing | Supplier prices, rush orders, discounts, quality grade |
| Materials quantity | Production | Waste, spoilage, poor materials, machine problems |
| Labor rate | Production and personnel | Overtime, a different mix of workers, wage changes |
| Labor and variable overhead efficiency | Production supervisors | Training, poor materials, downtime, scheduling |
| Variable overhead spending | Department managers | Prices and usage of supplies, power, indirect labor |
| Fixed overhead spending | Managers who commit the costs | Rent, salaries, and depreciation different from budget |
| Production volume | Sales and senior management | Demand, capacity planning |
| Sales price, mix, and quantity | Sales and marketing | Discounts, competition, promotion, market conditions |

If production demands a rush order that forces purchasing to pay express prices, the unfavorable price variance belongs to production's scheduling, not to purchasing.

<MultipleChoice id="MCQ-BAR-00167">

Black Bear Outfitters' production department finished its schedule late, leaving purchasing one day to buy fabric. Purchasing had to pay a local supplier's express prices, and the materials price variance was \$6,000 unfavorable. The fabric met specifications, and its market price did not change. Who should be held responsible for the variance?

- Purchasing, because it placed the order and paid the price
  > Purchasing usually answers for the price variance, but here it had no choice: the late request left only the express supplier. Responsibility follows control.
- [o] Production, because its late scheduling forced the rush
  > The extra cost came from production's late request, not from purchasing's buying decisions, so the manager who could have prevented it is the production scheduler.
- Sales, because customer demand set the production schedule
  > Nothing suggests demand changed unexpectedly. The rush came from production finishing its schedule late, which sales did not control.
- No one, because the supplier's price was uncontrollable
  > The express price was avoidable. Ordering on normal lead time would have paid the standard price, since the market price did not change.

A variance is charged to the manager who could have influenced it, which is not always the department where it is recorded. The price variance shows up in purchasing's report, but the express price was caused by production's late scheduling, so production should answer for it. Charging it to purchasing would penalize a manager for a cost it could not avoid and would hide the scheduling problem.

```drawing
id: FIG-BAR-00580
# Follow the rush back to the department that caused it
text: A table. Who paid the high price?: Purchasing. Why was it high?: Only one day to buy. Who left only one day?: Production.
table Question | Answer
- Who paid the high price? | Purchasing
- Why was it high? | Only one day to buy
- Who left only one day? | __Production__
```

</MultipleChoice>

### Interrelated Variances {/* #interrelated-variances */}

<Picture name="dominoes" />

Variances often have one cause that shows up in several places. Panda's labor variances in [Variance Analysis](./variance-analysis.md#direct-labor-variances) are a small example. The \$525 favorable rate variance suggests a crew paid less than standard, perhaps a less experienced one. The same crew took 50 hours longer than standard, which cost \$900 of labor efficiency and, because overhead is applied on labor hours, \$400 of variable overhead efficiency. Judged together, the cheaper crew cost Panda \$775 (\$900 + \$400 - \$525).

The classic chain starts in purchasing. Cheap, lower-grade materials produce a favorable price variance, then an unfavorable quantity variance as more material is scrapped, and an unfavorable labor efficiency variance as workers struggle with it or rework it. A purchasing manager judged only on the price variance is rewarded for a decision that cost the company money. Evaluate linked variances together, and judge the decision that caused them.

<MultipleChoice id="MCQ-BAR-00168">

Cub Co. assembles bunk beds from lumber and applies overhead on direct labor hours. To cut costs, its purchasing manager switched to a lower grade of lumber, which the supplier sells for less than Cub's standard price. Nothing else changed. Which pattern of materials price, materials quantity, and labor efficiency variances, respectively, is most likely to result?

- [o] Favorable; unfavorable; unfavorable
  > The lower price gives a favorable price variance. Lower-grade lumber has more knots and defects, so more of it is scrapped, and workers take longer to cut around the defects and redo pieces.
- Favorable; favorable; unfavorable
  > This assumes the lower-grade lumber is used as efficiently as the old grade. Poorer material usually means more waste, which shows up as an unfavorable quantity variance.
- Favorable; unfavorable; favorable
  > This assumes the crew works as fast as before or faster. Poorer material usually takes longer to work with, so labor efficiency turns unfavorable.
- Unfavorable; unfavorable; unfavorable
  > The price variance compares the price paid with the standard price. Cub pays less than standard, so the price variance is favorable, even if the decision costs more overall.

Cheaper, lower-grade material starts the classic chain of interrelated variances: a favorable materials price variance, an unfavorable materials quantity variance from extra scrap, and an unfavorable labor efficiency variance from the extra time spent working the poorer material. Because Cub applies overhead on labor hours, the variable overhead efficiency variance turns unfavorable too. Management should add these effects up before deciding whether the switch saved money, rather than credit purchasing with the price variance alone.

```drawing
id: FIG-BAR-00581
# One switch of lumber, three variances
text: A table. Materials price, What the lower grade does: Costs less than standard; Result: Favorable. Materials quantity, What the lower grade does: Leaves more scrap; Result: Unfavorable. Labor efficiency, What the lower grade does: Takes longer to work; Result: Unfavorable.
table Variance | What the lower grade does | Result
- Materials price | Costs less than standard | Favorable
- Materials quantity | Leaves more scrap | __Unfavorable__
- Labor efficiency | Takes longer to work | __Unfavorable__
[phone]
table Lower grade | Result
- Costs less | Favorable price
- More scrap | __Unfavorable quantity__
- Slower work | __Unfavorable labor__
```

</MultipleChoice>

### Favorable Variances That Are Bad News {/* #favorable-variances-that-are-bad-news */}

Favorable is an arithmetic label. Some favorable variances signal problems:

- A favorable materials price variance from buying lower-grade material, or from buying far ahead of need to get a discount (the cost of carrying the extra inventory does not appear in the variance).
- A favorable fixed overhead spending variance from deferring maintenance or cutting training, which saves money this month and costs more later.
- A favorable production volume variance from making more units than customers want, which builds inventory and, under absorption costing, raises reported income (see [Absorption Costing and Variable Costing](./activity-based-and-variable-costing.md#absorption-costing-and-variable-costing)).
- A favorable labor efficiency variance from rushing work, followed by returns and warranty claims.
- A favorable sales price variance that comes with a larger unfavorable sales volume variance, because the price increase drove customers away.

<MultipleChoice id="MCQ-BAR-00169">

Grizzly Inc.'s March performance report shows four favorable variances, each with the cause its managers gave. Which of the following most likely signals a problem rather than good performance?

- Materials price, from a supplier's price cut on the same grade
  > A lower price for the same grade of material is a real saving, with no hidden cost in quality or usage.
- Labor efficiency, from a new fixture, with defect rates unchanged
  > Faster work with no rise in defects is a genuine improvement, the kind a manager might share with other plants.
- Variable overhead spending, from a lower negotiated power rate
  > Paying less for the same electricity is a real saving that lowers the cost of every hour the plant runs.
- [o] Fixed overhead spending, from postponing scheduled maintenance
  > Skipping maintenance saves money this month but raises the risk of breakdowns and larger repair bills later. The favorable variance hides a future cost.

Favorable is an arithmetic label: it says actual cost was below standard or budget, not that the business is better off. Each of the first three variances comes from paying less for the same thing or using less of it without harming quality. Postponed maintenance only moves the cost to a later month, usually a larger one, so it is the variance to question.

```drawing
id: FIG-BAR-00582
# Maintenance put off is paid for later
text: A timeline. In March, Grizzly skips scheduled maintenance, and the fixed overhead spending variance is favorable. Later it still has to pay for the maintenance, and perhaps for breakdowns and larger repairs.
timeline 0..10
- 1.8 ^ w=460 March ;; Maintenance skipped
- 8 ^ w=460 Later ;; The bill, and any breakdowns
- span green 1..2.6 Favorable
- span gray 2.6..9.4 A risk that the report does not show
[phone]
timeline 0..10
- 1.8 March ;; Maintenance skipped: favorable
- 8 Later ;; The bill, and any breakdowns
```

</MultipleChoice>

### When to Investigate {/* #when-to-investigate */}

<Picture name="magnifier" />

Investigating every variance costs more than it saves, so managers use **management by exception**. A variance is worth investigating when it is material (beyond a threshold set both as a percentage of the standard and as a dollar amount), when it recurs or trends in one direction even if each month is small, when it is controllable so that the investigation can lead to action, and when the likely benefit of correcting the cause exceeds the cost of investigating. Some companies set statistical control limits from a variance's normal fluctuation and investigate only what falls outside them. Large favorable variances deserve a look too: they may reveal a standard that is out of date, or a saving that other departments could copy.

<MultipleChoice id="MCQ-BAR-00170">

Panda Industries uses management by exception. It treats a variance as material when it exceeds both 5% of the standard and \$5,000. Which of the following variances on its October report most deserves investigation?

- Materials price, \$3,000 U, from a one-time freight surcharge already explained
  > The variance is below the threshold, it will not recur, and its cause is already known, so an investigation would add nothing.
- Property taxes, \$9,000 U, from a county rate increase announced last year
  > The variance is large, but it is not controllable and its cause is known. An investigation could not lead to action; the budget should simply reflect the new rate.
- [o] Labor efficiency, \$4,000 U, the sixth monthly increase in a row
  > Each month is below the threshold, but a variance that trends in one direction month after month points to a lasting problem that production can control.
- Supplies, \$1,000 F, within the plant's normal monthly range
  > The variance is small and within its normal fluctuation, so it falls inside any reasonable control limits.

Management by exception investigates a variance when the likely benefit of correcting its cause exceeds the cost of investigating. Size is one test, but a variance that recurs or trends in one direction deserves a look even when each month is small, especially when it is controllable. The labor efficiency variance has grown for six months in a row, so its cause, such as worn equipment or a training gap, is likely to keep costing Panda money. The property tax variance is large but uncontrollable and already explained, and the other two are small and either explained or within normal limits.

```drawing
id: FIG-BAR-00583
# The small one that keeps growing is the one to chase
text: A table. Materials price, Amount: $3,000; What Panda knows: One time, and explained. Property taxes, Amount: 9,000; What Panda knows: Large, but not controllable. Labor efficiency, Amount: 4,000; What Panda knows: Six increases in a row. Supplies, Amount: 1,000; What Panda knows: Within the normal range.
table Variance | Amount | What Panda knows
- Materials price | $3,000 | One time, and explained
- Property taxes | 9,000 | Large, but not controllable
- Labor efficiency | 4,000 | __Six increases in a row__
- Supplies | 1,000 | Within the normal range
[phone]
table Variance | What Panda knows
- Materials price | One time
- Property taxes | Not controllable
- Labor efficiency | __Six in a row__
- Supplies | Normal range
```

</MultipleChoice>

#### Weighing the Cost of an Investigation {/* #weighing-the-cost-of-an-investigation */}

The last of those tests, benefit against cost, can be made explicit. An investigation costs money whether or not it finds anything, and it pays off only if the process really is out of control and correcting it saves money. The expected benefit is therefore the probability that the process is out of control times the net saving from correcting it (the future savings less the cost of making the correction). Investigate when that expected benefit exceeds the cost of investigating:

$$
\text{Investigate if} \quad p \times \text{Net Saving from Correction} > \text{Cost of Investigating}
$$

Setting the two sides equal gives the break-even probability: the cost of investigating divided by the net saving. Suppose investigating a labor efficiency variance at Panda's plant would cost \$3,000, and if a problem is found, fixing it would cost \$1,000 and save \$21,000 over the coming months, a net saving of \$20,000. The break-even probability is \$3,000 ÷ \$20,000 = 15%. If the size and trend of the variance suggest a 25% chance that something is wrong, the expected benefit is \$5,000, more than the \$3,000 cost, so Panda should investigate. A small variance within its normal range might suggest only a 5% chance, an expected benefit of \$1,000, which is not worth \$3,000. The probabilities are judgments, often guided by statistical control limits, but the model shows why a large or recurring variance in a costly process earns attention first.

<MultipleChoice id="MCQ-BAR-00171">

Grizzly Inc.'s controller estimates that investigating an unfavorable materials quantity variance in its stamping department would cost \$5,600. If the process is out of control, correcting it would cost \$2,000 and would save \$30,000 over the rest of the year. If the process is in control, nothing needs to change. What is the lowest probability that the process is out of control at which an investigation is worthwhile?

- 17.5%
  > This adds the \$2,000 correction cost to the savings (\$5,600 ÷ \$32,000). The correction is a cost, so it reduces the net saving to \$28,000.
- 18.7%
  > This ignores the \$2,000 cost of correcting the process (\$5,600 ÷ \$30,000). The benefit of an investigation is the saving net of what the correction costs.
- [o] 20.0%
  > Correcting the process saves \$30,000 - \$2,000 = \$28,000 net, and \$5,600 ÷ \$28,000 = 20%. Above that probability, the expected benefit exceeds the cost of investigating.
- 25.3%
  > This treats the \$2,000 correction cost as certain, adding it to the investigation cost (\$7,600 ÷ \$30,000). The correction is made only if the process turns out to be out of control.

An investigation is worthwhile when p × net saving > cost of investigating. The net saving from finding and fixing the problem is \$30,000 - \$2,000 = \$28,000, so the break-even probability is \$5,600 ÷ \$28,000 = 20%. If the controller judges the chance that the process is out of control to be above 20%, the expected benefit exceeds the \$5,600 cost; at 30%, for example, it is \$8,400.

```drawing
id: FIG-BAR-00584
# Above a 20% chance, a look is worth $5,600
text: The expected benefit of investigating rises from $0 at no chance of a problem to $14,000 at a 50% chance, $28,000 times the probability. It crosses the $5,600 cost of investigating at 20%.
chart h=480 x=0..50 y=0..15000:5000 $ xt="0 0%, 10 10%, 20 20%, 30 30%, 40 40%, 50 50%"
- line gray 0,5600 50,5600 at=33,3400 ;; The cost: $5,600
- line green 0,0 50,14000 at=23,13200 ;; The expected benefit
- dot green 20,5600
small Across: the chance that the process is out of control
[phone]
chart h=520 x=0..50 y=0..15000:5000 $ xt="0 0%, 20 20%, 50 50%"
- line gray 0,5600 50,5600 at=23,3000 ;; The cost: $5,600
- line green 0,0 50,14000 at=5,12300 ;; Expected benefit
- dot green 20,5600
small Across: the chance that the process is out of control
```

</MultipleChoice>

---

## Choosing the Right Variance: Scenario Cases {/* #choosing-the-right-variance-scenario-cases */}

<Picture name="signpost" />

The Analysis task asks you to work backward from a business question to the variance that answers it. Name the cost driver the question is about, then choose the variance that isolates that driver and holds everything else at standard or budget.

| The question is about | Use |
|---|---|
| The price paid for an input | Materials price, labor rate, or variable overhead spending variance |
| How much input the output used | Materials quantity, labor efficiency, or variable overhead efficiency variance |
| The recipe of inputs that substitute for each other | Materials (or labor) mix and yield variances |
| Fixed costs compared with plan | Fixed overhead spending variance |
| Output below or above planned capacity | Production volume variance |
| Selling at a different price | Sales price variance |
| Selling a different number of units | Sales volume variance, split into quantity and mix |
| Performance at the volume actually achieved | Flexible budget variance |

<MultipleChoice id="MCQ-BAR-00172">

Cub Co. rearranged its bunk bed assembly line in June to cut handling time. The same month, a new union contract raised wage rates by \$1.50 an hour. The plant manager wants to know whether the new layout let the crews build beds faster. Which of the following variances answers that question?

- Labor rate variance
  > The rate variance measures the wage paid per hour, which the union contract changed. It says nothing about how fast the crews worked.
- Materials quantity variance
  > This measures how much material the output used, not how long the crews took.
- Production volume variance
  > This measures output against the capacity the fixed overhead rate assumed, not the hours each bed took.
- [o] Labor efficiency variance
  > It compares actual hours with the standard hours allowed for the beds built, priced at the standard rate, so the wage increase cannot leak into it.

Name the cost driver the question is about, then choose the variance that isolates it. The question is how long the crews took to build the beds, which is the quantity of labor used for the output, so the labor efficiency variance answers it. Because it prices the hours at the standard rate, the new union wage falls entirely in the labor rate variance and does not distort the comparison.

```drawing
id: FIG-BAR-00585
# Two changes in June, and a variance for each
text: A table. The new layout, What it moves: Hours for each bed; Variance: Labor efficiency. The union contract, What it moves: Pay for each hour; Variance: Labor rate.
table What changed | What it moves | Variance
- The new layout | Hours for each bed | __Labor efficiency__
- The union contract | Pay for each hour | Labor rate
[phone]
table It changed | Variance
- Hours for each bed | __Labor efficiency__
- Pay for each hour | Labor rate
```

</MultipleChoice>

### Case 1: A Supplier Raises Its Price {/* #case-1-a-supplier-raises-its-price */}

**Grizzly Inc.** makes steel shelving and sets a standard price of \$2.40 per pound of steel. In March its main supplier raised the price to \$2.55. Grizzly bought 40,000 lbs and used 38,000 lbs, and the standard quantity allowed for March output was 37,500 lbs. The controller asks how much the price increase cost Grizzly this month, and whether the production manager should answer for it.

<Picture name="price-list" />

The question is about the price paid, so the answer is the materials price variance, measured at purchase because that is when the higher price was paid: 40,000 × (\$2.55 - \$2.40) = **\$6,000 U**. It belongs to purchasing, or, if the increase is market-wide and lasting, to the standard itself, which should be updated. The production manager answers only for the quantity variance, (38,000 - 37,500) × \$2.40 = **\$1,200 U**, which is priced at standard so that the supplier's increase cannot leak into it. If the controller wanted only the price effect on the steel used, the variance at use would be 38,000 × \$0.15 = \$5,700 U.

<MultipleChoice id="MCQ-BAR-00173">

Kodiak Inc. sets a standard price of \$8.00 a pound for copper wire. In April its supplier raised the price to \$8.50. Kodiak bought 12,000 pounds and used 11,600 pounds, and the standard quantity allowed for April's output was 11,000 pounds. Kodiak records the materials price variance at purchase. What amount of materials variance should the production manager answer for?

- [o] \$4,800 unfavorable
  > The production manager answers for the quantity variance, (11,600 - 11,000) × \$8.00, which is priced at standard so that the supplier's increase cannot leak into it.
- \$5,100 unfavorable
  > This prices the 600 extra pounds at the new \$8.50 price. The quantity variance uses the standard price, so the price increase stays in the price variance.
- \$6,000 unfavorable
  > This is the price variance at purchase, 12,000 × \$0.50. It belongs to purchasing, or to the standard itself if the increase lasts.
- \$10,800 unfavorable
  > This adds the price and quantity variances. The production manager controls how much wire is used, not what the supplier charges.

The two materials variances answer to different managers. The price variance, 12,000 × (\$8.50 - \$8.00) = \$6,000 U, reflects the supplier's increase and belongs to purchasing, or, if the increase is market-wide and lasting, to the standard, which should be updated. The quantity variance, (11,600 - 11,000) × \$8.00 = \$4,800 U, reflects the 600 extra pounds used, which production controls. Pricing it at standard keeps the supplier's increase out of the production manager's results.

```drawing
id: FIG-BAR-00586
# Production answers for 600 pounds, at the standard price
text: A table. Price: purchasing, Pounds: 12,000 bought; Each: $0.50; Amount: $6,000. Quantity: production, Pounds: 600 too many; Each: 8.00; Amount: 4,800.
table Variance | Pounds | Each | Amount
- Price: purchasing | 12,000 bought | $0.50 | $6,000
- Quantity: production | 600 too many | 8.00 | __4,800__
[phone]
table Variance | Pounds | Each
- Price: purchasing | 12,000 | $0.50
- Quantity: production | 600 | __8.00__
small 600 extra pounds at $8.00 are $4,800.
```

</MultipleChoice>

### Case 2: A New, Untrained Crew {/* #case-2-a-new-untrained-crew */}

**Cub Co.** assembles bunk beds with a standard of 2 labor hours per bed at \$24 per hour, and applies variable overhead at \$10 per labor hour. To meet a large contract, it hired a new crew at \$22 per hour. In May the crew assembled 1,500 beds in 3,300 hours. The plant manager points out that labor cost \$72,600, only \$600 more than the \$72,000 standard (3,000 hours × \$24), and says the cheaper crew paid off. Did it?

The question is whether the crew's lower wage was worth its slower pace, so split the labor variance into rate and efficiency, and add the overhead that the extra hours drove:

| Variance | Computation | Amount |
|---|---|---:|
| Labor rate | 3,300 × (\$22 - \$24) | \$6,600 F |
| Labor efficiency | (3,300 - 3,000) × \$24 | \$7,200 U |
| Variable overhead efficiency | (3,300 - 3,000) × \$10 | \$3,000 U |
| **Net effect of the crew decision** | | **\$3,600 U** |

The favorable rate variance is real, but the 300 extra hours cost more than it saved. Counting the overhead driven by labor hours, the crew cost \$3,600 more than standard, not \$600. If training brings the crew up to standard within a few months, the decision may still pay off, and that is the question to ask next.

<MultipleChoice id="MCQ-BAR-00174">

Grizzly Inc.'s standard allows 1.5 labor hours per unit at \$20 an hour, and it applies variable overhead at \$8 per labor hour. To save money, Grizzly staffed a new product line with a crew paid \$18 an hour. In July the crew made 2,000 units in 3,400 hours, and its work met Grizzly's quality standards. What was the net effect of the crew decision on Grizzly's costs, compared with standard?

- \$1,200 unfavorable
  > This nets the labor rate and efficiency variances but leaves out the variable overhead that the 400 extra hours drove.
- [o] \$4,400 unfavorable
  > The \$6,800 favorable rate variance is outweighed by \$8,000 of labor efficiency and \$3,200 of variable overhead efficiency, both unfavorable.
- \$6,800 favorable
  > This is the labor rate variance alone. The crew's lower wage came with 400 extra hours, which cost more than the wage saved.
- \$11,200 unfavorable
  > This counts the cost of the extra hours, for labor and overhead, but leaves out the \$6,800 that the lower wage saved.

Split the crew's effect into the variances it caused. The 2,000 units allow 3,000 hours. The labor rate variance is 3,400 × (\$18 - \$20) = \$6,800 F, the labor efficiency variance is (3,400 - 3,000) × \$20 = \$8,000 U, and the variable overhead efficiency variance is 400 × \$8 = \$3,200 U. The net effect is \$8,000 + \$3,200 - \$6,800 = \$4,400 unfavorable. Payroll alone was only \$1,200 over standard (\$61,200 against \$60,000), but the extra hours also drove extra overhead, so the cheaper crew cost more than it saved.

```drawing
id: FIG-BAR-00587
# Cheaper by the hour, dearer by the unit
text: A running total: Standard, $84,000; $2 less an hour, minus $6,800; 400 more hours, plus $8,000; overhead on those hours, plus $3,200; with the new crew, $88,400. Labor and variable overhead for 2,000 units.
bridge h=360 min=70000 $
- (start) Standard | 84000
- $2 less // an hour | -6800
- 400 more // hours | +8000
- Overhead on // those hours | +3200
- (total) With the // new crew | 88400
small Labor and variable overhead for 2,000 units. The columns start at $70,000.
[phone]
table | Amount
- Standard | $84,000
- $2 less an hour | (6,800)
- 400 more hours | 8,000
- Overhead on those hours | 3,200
- (total) With the new crew | $88,400
small Labor and variable overhead for 2,000 units. 
```

</MultipleChoice>

### Case 3: Volume Drops and Fixed Overhead Is Underapplied {/* #case-3-volume-drops-and-fixed-overhead-is-underapplied */}

**Kodiak Inc.** budgets fixed manufacturing overhead of \$240,000 a quarter and applies it at \$20 per machine hour, based on a denominator of 12,000 machine hours. In the third quarter demand fell. The output Kodiak made allowed 10,500 standard machine hours, and actual fixed overhead was \$241,500. Kodiak applied 10,500 × \$20 = \$210,000, leaving \$31,500 of fixed overhead underapplied. The CFO asks whether the plant manager overspent.

<Picture name="three-workers" />

Split the underapplied amount into its two drivers:

- **Fixed overhead spending variance** = \$241,500 - \$240,000 = **\$1,500 U**. This is everything the plant manager overspent, less than 1% of the budget.
- **Production volume variance** = (12,000 - 10,500) × \$20 = **\$30,000 U**. Kodiak ran 12.5% below the capacity its rate assumed. That is the cost of idle capacity caused by lower demand, a question for sales and for capacity planning, not for the plant manager's spending.

The answer is no: almost all of the underapplied overhead is a volume effect. The volume variance does not mean Kodiak spent \$30,000 more than planned; its fixed costs were close to budget. It means there were fewer units to absorb them.

<MultipleChoice id="MCQ-BAR-00175">

Polar Inc. budgets fixed overhead of \$300,000 a quarter and applies it at \$25 per standard machine hour, based on 12,000 hours. In the second quarter, after a customer canceled its orders, output allowed 10,800 standard hours, the plant ran 11,000 hours, and actual fixed overhead was \$296,000. Which variance shows whether the plant manager kept fixed costs under control, and what is its amount?

- [o] Fixed overhead spending variance of \$4,000 favorable
  > The spending variance compares actual fixed overhead of \$296,000 with the \$300,000 budget. The plant manager spent \$4,000 less than planned.
- Fixed overhead spending variance of \$26,000 unfavorable
  > This compares actual fixed overhead with the \$270,000 applied. That difference is the total underapplied overhead, most of which comes from lower volume, not spending.
- Production volume variance of \$25,000 unfavorable
  > This applies fixed overhead to the 11,000 actual machine hours rather than the 10,800 standard hours allowed. In any case, a volume variance measures idle capacity, not spending.
- Production volume variance of \$30,000 unfavorable
  > This is the volume variance, (12,000 - 10,800) × \$25, but it measures capacity left idle by the canceled orders, a matter for sales and capacity planning, not the plant manager's spending.

Polar applied 10,800 × \$25 = \$270,000 of fixed overhead, leaving \$26,000 underapplied. The spending variance, \$296,000 - \$300,000 = \$4,000 favorable, is the part the plant manager controls, and it shows fixed costs slightly under budget. The production volume variance, (12,000 - 10,800) × \$25 = \$30,000 unfavorable, is the cost of idle capacity after the customer canceled. Together they make up the \$26,000 underapplied. The plant manager did not overspend; the shortfall is a volume effect.

```drawing
id: FIG-BAR-00588
# The shortfall is idle capacity, not overspending
text: A running total: Actual cost, $296,000; under budget, plus $4,000; idle capacity, minus $30,000; applied, $270,000. The $4,000 is the plant manager's.
bridge h=360 min=250000 $
- (start) Actual // cost | 296000
- Under // budget | +4000
- Idle // capacity | -30000
- (total) Applied | 270000
small The $4,000 is the plant manager's. The columns start at $250,000.
[phone]
table | Amount
- Actual cost | $296,000
- Under budget | 4,000
- Idle capacity | (30,000)
- (total) Applied | $270,000
small The $4,000 is the plant manager's. 
```

</MultipleChoice>

### Case 4: Sales Shift Toward a Lower-Margin Product {/* #case-4-sales-shift-toward-a-lower-margin-product */}

**Black Bear Outfitters** budgeted sales of 8,000 Standard coolers, with a budgeted contribution margin of \$20 each, and 2,000 Deluxe coolers at \$50 each, for a budgeted contribution margin of \$260,000. It sold exactly 10,000 coolers, as planned, at budgeted prices and costs, but 8,700 were Standard and 1,300 Deluxe. Contribution margin fell to \$239,000. The sales team says it hit its unit target. What went wrong?

Total units are on budget, so the sales quantity variance is zero. The question is about the mix, so compute the sales mix variance:

| Product | (Actual % - Budgeted %) × 10,000 × Budgeted CM | Amount |
|---|---|---:|
| Standard | (87% - 80%) × 10,000 × \$20 | \$14,000 F |
| Deluxe | (13% - 20%) × 10,000 × \$50 | \$35,000 U |
| **Total** | | **\$21,000 U** |

<Picture name="salesperson" />

The whole \$21,000 shortfall is mix. The budgeted mix earned an average contribution margin of \$26 per cooler, and the actual mix earned \$23.90. A unit target rewarded the sales team for selling whichever cooler was easier to sell. A target set in contribution margin, or a separate target for Deluxe coolers, would tie the team to profit.

<MultipleChoice id="MCQ-BAR-00176">

Moon Bear Outdoors budgeted sales of 6,000 Basic grills, at a price of \$120 and a contribution margin of \$30 each, and 4,000 Premium grills, at a price of \$250 and a contribution margin of \$80 each. It sold 10,000 grills, as budgeted, at budgeted prices and costs, but 7,000 were Basic and 3,000 Premium. What was Moon Bear's sales volume variance, measured in contribution margin?

- \$0
  > This is the sales quantity variance, which is zero because total units were on budget. The volume variance also includes the mix variance.
- [o] \$50,000 unfavorable
  > Basic contributes (7,000 - 6,000) × \$30 = \$30,000 F, and Premium (3,000 - 4,000) × \$80 = \$80,000 U.
- \$80,000 unfavorable
  > This counts the lost Premium sales but not the contribution margin from the extra Basic grills sold in their place.
- \$130,000 unfavorable
  > This measures the volume variance at budgeted prices, the revenue version: 1,000 × \$120 - 1,000 × \$250. The question asks for contribution margin.

The sales volume variance is (actual units - budgeted units) × budgeted contribution margin for each product: \$30,000 F for Basic and \$80,000 U for Premium, \$50,000 unfavorable in total. Because total units were on budget, the quantity variance is zero, and the whole volume variance is mix. The shift toward the Basic grill lowered the budgeted average contribution margin from \$50 (60% × \$30 + 40% × \$80) to \$45 (70% × \$30 + 30% × \$80), or \$5 on each of 10,000 grills.

```drawing
id: FIG-BAR-00589
# 1,000 Premium grills became Basic ones
text: A table. Basic, $30, Budgeted: 6,000; Sold: 7,000; Contribution margin: $30,000 more. Premium, $80, Budgeted: 4,000; Sold: 3,000; Contribution margin: $80,000 less. Total, Budgeted: 10,000; Sold: 10,000; Contribution margin: $50,000 less.
table Grill | Budgeted | Sold | Contribution margin
- Basic, $30 | 6,000 | 7,000 | $30,000 more
- Premium, $80 | 4,000 | 3,000 | $80,000 less
- (total) Total | 10,000 | 10,000 | $50,000 less
[phone]
table Grill | Budget | Sold | Margin
- Basic | 6,000 | 7,000 | $30,000
- Premium | 4,000 | 3,000 | (80,000)
- (total) Total | 10,000 | 10,000 | ($50,000)
```

</MultipleChoice>

---

## Summary of Key Formulas {/* #summary-of-key-formulas */}

For cost variances, a positive result is unfavorable. For sales variances, a positive result is favorable.

| Variance | Formula |
|---|---|
| Materials mix | Sum over inputs of (AQ - Total AQ × Standard mix %) × SP |
| Materials yield | (Total AQ - Total SQ allowed) × Standard weighted-average price |
| Sales price | (Actual price - Budgeted price) × Actual quantity |
| Sales volume | (Actual quantity - Budgeted quantity) × Budgeted CM per unit |
| Sales mix | (Actual mix % - Budgeted mix %) × Total actual units × Budgeted CM per unit |
| Sales quantity | (Total actual units - Total budgeted units) × Budgeted mix % × Budgeted CM per unit |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-BAR-00013 */} **Moon Bear Outdoors** budgeted sales of 3,000 tents (budgeted CM \$40 each) and 7,000 backpacks (budgeted CM \$10 each). It sold 2,400 tents and 9,600 backpacks at budgeted prices and costs. Compute the sales mix, quantity, and volume variances, and explain the result.

2. {/* #PRB-BAR-00014 */} After switching to a cheaper supplier, a plant reports a \$12,000 favorable materials price variance and a \$15,000 unfavorable materials quantity variance, and its labor efficiency variance has turned unfavorable. The purchasing manager asks for a bonus. What should management conclude?

3. {/* #PRB-BAR-00015 */} Name the variance that answers each question. (a) How much of the drop in operating income came from selling fewer units than planned? (b) Did the plant pay more for electricity per machine hour than planned? (c) Did the night shift take longer than standard to make its output? (d) How much fixed overhead went unabsorbed because the plant ran below its planned capacity? (e) Did replacing some honey with oats in the granola recipe save money overall?

:::tip[Answers]

1. Actual units total 12,000 against a budget of 10,000, with an actual mix of 20% tents and 80% backpacks against a budgeted 30% and 70%. **Mix:** tents (20% - 30%) × 12,000 × \$40 = \$48,000 U; backpacks (80% - 70%) × 12,000 × \$10 = \$12,000 F; total **\$36,000 U**. **Quantity:** 2,000 × 30% × \$40 = \$24,000 F plus 2,000 × 70% × \$10 = \$14,000 F, total **\$38,000 F** (or 2,000 × the budgeted average CM of \$19). **Volume:** tents (2,400 - 3,000) × \$40 = \$24,000 U plus backpacks (9,600 - 7,000) × \$10 = \$26,000 F, total **\$2,000 F**. Moon Bear sold 20% more units than planned, but the shift toward low-margin backpacks gave back almost all of the gain: contribution margin rose only from \$190,000 to \$192,000.

2. The variances are interrelated and should be judged together. The cheaper material saved \$12,000 on price but cost \$15,000 in extra usage, a net \$3,000 U on materials alone, before the unfavorable labor efficiency variance, which likely comes from working with the poorer material. The supplier switch made the company worse off, so the favorable price variance does not justify a bonus. Management should evaluate the decision as a whole and consider returning to the original supplier or tightening quality specifications.

3. (a) The **sales volume variance**, measured at budgeted contribution margin. (b) The **variable overhead spending variance**. (c) The **labor efficiency variance** (and with it the variable overhead efficiency variance if overhead is applied on labor hours). (d) The **production volume variance**. (e) The **materials mix and yield variances** together, which make up the materials quantity variance: the mix variance shows the saving from the cheaper recipe, and the yield variance shows whether it took more input to make the same output.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00177">

Sun Bear Foods' June report for its granola line shows a materials mix variance of \$3,000 favorable and a materials yield variance of \$4,500 unfavorable. During June the plant manager had replaced some of the honey in the recipe with oats, the cheaper ingredient. Which conclusion is best supported?

- [o] The cheaper blend needed more input and cost \$1,500 more
  > The \$3,000 saved by the cheaper blend is outweighed by the \$4,500 cost of the extra input it took to make the same granola, a net \$1,500 unfavorable materials quantity variance.
- The cheaper blend saved \$3,000, the amount of the mix variance
  > The mix variance shows only the saving from the proportions. The yield variance shows that the blend took more total input, which cost more than the blend saved.
- Oats and honey cost less per pound than their standard prices
  > Mix and yield variances are priced at standard prices, so they say nothing about what the ingredients cost. Paying more or less per pound shows up in the materials price variance.
- The blend matched the recipe, but \$4,500 of input was wasted
  > A favorable mix variance means the blend differed from the recipe, here toward the cheaper oats. The yield variance measures the total input used for the output, which rose with the new blend.

The mix and yield variances split the materials quantity variance. The favorable mix variance shows that using proportionally more oats saved \$3,000 at standard prices. The unfavorable yield variance shows that the new blend took more total input to make the same granola, which cost \$4,500. Net, the materials quantity variance is \$1,500 unfavorable, so the substitution cost more than it saved, before even asking whether customers notice the difference.

```drawing
id: FIG-BAR-00590
# The extra input cost more than the oats saved
text: Bars to compare. The cheaper mix saved: $3,000. The extra input cost: $3,000 and $1,500 more.
stack max=4500 The cheaper mix saved
- green 3000 $3,000
stack max=4500 The extra input cost
- gray 3000 $3,000
- dark 1500 $1,500 more
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00178">

Sun Bear Foods sells granola and trail mix. Its Year 2 budget and actual results were:

| Product | Budgeted pounds | Budgeted price | Actual pounds | Actual price |
|---|---:|---:|---:|---:|
| Granola | 90,000 | \$6.00 | 100,000 | \$5.70 |
| Trail mix | 100,000 | 9.00 | 96,000 | 9.40 |

What is Sun Bear Foods' total sales price variance for Year 2?

- [o] \$8,400 favorable
  > Granola: 100,000 × (\$5.70 - \$6.00) = \$30,000 U. Trail mix: 96,000 × (\$9.40 - \$9.00) = \$38,400 F.
- \$13,000 favorable
  > This applies the price changes to the budgeted pounds (\$27,000 U and \$40,000 F). The sales price variance uses the quantities actually sold.
- \$30,000 unfavorable
  > This is the granola price variance alone. Trail mix sold at \$0.40 a pound above budget, a \$38,400 favorable variance that more than offsets it.
- \$32,400 favorable
  > This is the static budget variance for revenue, \$1,472,400 actual against \$1,440,000 budgeted. It also includes the effect of the change in pounds sold.

The sales price variance is (actual price - budgeted price) × actual quantity, computed for each product and added. Granola's lower price cost \$30,000, and trail mix's higher price added \$38,400, a net \$8,400 favorable. Revenue was \$32,400 above budget, so the pounds sold explain the rest: a volume variance, measured in revenue, of \$24,000 favorable.

```drawing
id: FIG-BAR-00591
# One price went down, and the other went up by more
text: A table. Granola, Price change: ($0.30); Actual pounds: 100,000; Effect: ($30,000). Trail mix, Price change: 0.40; Actual pounds: 96,000; Effect: 38,400. Total, Effect: $8,400.
table Product | Price change | Actual pounds | Effect
- Granola | ($0.30) | 100,000 | ($30,000)
- Trail mix | 0.40 | 96,000 | 38,400
- (total) Total | | | $8,400
[phone]
table Product | Price | Effect
- Granola | ($0.30) | ($30,000)
- Trail mix | 0.40 | 38,400
- (total) Total | | $8,400
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00179">

Black Bear Outfitters' purchasing manager, who earns a bonus for favorable materials price variances, bought a cheaper grade of resin without consulting production. The resin cracked during molding, and the crews' rework caused an \$8,000 unfavorable labor efficiency variance. Who should be held responsible for the labor efficiency variance?

- The molding supervisors, because they direct the crews' hours
  > Production usually answers for labor efficiency, but here the extra hours came from rework on resin that purchasing chose. Responsibility follows control, and the supervisors did not control the resin.
- The personnel department, because it sets the crews' wage rates
  > Wage rates affect the labor rate variance, not the number of hours worked. The efficiency variance came from rework.
- No one, because the variance offsets the favorable price variance
  > The linked variances should be judged together, but that is a reason to charge the whole decision to the manager who made it, not to excuse it.
- [o] Purchasing, because its choice of resin caused the rework
  > The extra hours trace to the cheaper resin, so the manager who chose it, and who was rewarded for the price variance, should answer for the efficiency variance it caused.

A variance is charged to the manager who could have influenced it, which is not always the department where it is recorded. The labor efficiency variance appears in production's report, but its cause is the lower-grade resin that purchasing bought to earn a favorable price variance. This is the classic chain of interrelated variances: a favorable materials price variance followed by unfavorable quantity and labor efficiency variances. Charging the efficiency variance to purchasing makes the purchasing manager weigh the whole cost of the decision.

```drawing
id: FIG-BAR-00592
# The rework began with the purchase
text: Three events in order. Purchasing buys a cheaper grade of resin, for a favorable price variance. The resin cracks during molding. Production's crews do rework, for an $8,000 unfavorable labor efficiency variance.
timeline 0..10
- 1.7 ^ w=480 Cheaper resin bought ;; Purchasing: favorable
- 5 ^ w=420 It cracks in molding
- 8.3 ^ w=480 Crews do rework ;; Production: __$8,000 unfavorable__
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00180">

Bear Co. applies fixed manufacturing overhead at \$10 a unit, based on a denominator level of 12,000 units a year. Its plant manager, whose bonus depends on absorption costing operating income, produced 14,000 units in Year 2, although only 11,000 were sold and demand is not expected to grow. Bear had no inventory at the start of Year 2. Which of the following statements is best supported?

- The \$20,000 favorable volume variance shows good use of capacity
  > Output above the denominator level absorbs more fixed overhead than the budget, but the extra units went into inventory that customers do not want. Using capacity to build unwanted inventory is not good performance.
- The volume variance is unfavorable, since sales fell short of output
  > The production volume variance compares output with the denominator level, not with sales. Output of 14,000 units exceeded the 12,000-unit denominator, so it is favorable.
- Fixed overhead spending was \$20,000 below budget for the year
  > The volume variance says nothing about spending. The spending variance compares actual fixed overhead with the budget, and the volume variance does not change the costs actually incurred.
- [o] The \$20,000 favorable volume variance reflects unneeded inventory
  > Producing 2,000 units above the denominator level gives a \$20,000 favorable volume variance, but 3,000 units went unsold. Under absorption costing, \$30,000 of fixed overhead goes to inventory instead of to expense.

The production volume variance is (14,000 - 12,000) × \$10 = \$20,000 favorable. Favorable is an arithmetic label: the plant made more units than its denominator level, but it sold only 11,000, so 3,000 units went into inventory with no demand to absorb them. Under absorption costing, those units carry 3,000 × \$10 = \$30,000 of fixed overhead to the balance sheet, so the manager's bonus measure rises while Bear holds inventory it may not be able to sell.

```drawing
id: FIG-BAR-00593
# 3,000 units that no one has asked for
text: A bar. 14,000 units made: 11,000 (sold), 3,000 (in inventory) and 12,000. The line is the denominator level. The units in inventory hold $30,000 of fixed overhead.
stack max=14000 14,000 units made
- gray 11000 11,000 ;; Sold
- green 3000 3,000 ;; In inventory
- (mark) 12000 12,000
small The line is the denominator level. The units in inventory hold $30,000 of fixed overhead.
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00181">

Panda Industries' labor efficiency variance in its finishing department has been about 15% favorable every month since a new fixture was installed four months ago, and quality has not changed. The variance is well above Panda's materiality threshold. What should Panda's management do?

- Ignore it, since only unfavorable variances call for investigation
  > Management by exception looks at large variances in either direction. A large favorable variance can reveal a standard that is out of date or a saving that other departments could copy.
- [o] Investigate it, since the standard may need updating to the new method
  > A large, steady favorable variance since the new fixture suggests the standard no longer fits the method. Updating it makes the variance a signal again, and the fixture may be worth using elsewhere.
- Pay the crews a bonus, since the favorable variance proves their effort
  > The steady gain began with the fixture, not with extra effort, so the variance mostly reflects a standard that no longer fits the work. Paying for it would reward an out-of-date standard.
- Reverse it, since a variance this large must be a recording error
  > Nothing suggests a recording error: the variance is steady and has a likely cause in the new fixture. An investigation, not a reversal, is the way to confirm the cause.

Large favorable variances deserve a look too. Here the likely cause is plain: the new fixture lets the crews work faster with no loss of quality, so the labor standard no longer describes the method in use. Panda should confirm the cause, update the standard so that future variances signal real departures, and consider using the fixture in other departments. Leaving an out-of-date standard in place would hide future inefficiency behind a favorable variance.

```drawing
id: FIG-BAR-00594
# A favorable variance that lasts may mean an old standard
text: Questions in order. Is it material? If no: Leave it alone. Did quality fall? If yes: Not a real saving. Is there a new method? If no: Look for another cause. At the end: The standard may need updating.
fork
- Is it material? | No > Leave it alone
- Did quality fall? | Yes > Not a real saving
- Is there a new method? | No > Look for another cause
- (end) The standard may need updating
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00182">

Polar Inc.'s contribution margin fell short of budget because it sold fewer units than planned. Industry data show that the total market for its product also shrank during the year. The CFO wants to know how much of the shortfall came from losing customers to competitors. Which of the following variances answers the CFO's question?

- Market size variance
  > This measures the effect of the whole market shrinking, at the budgeted share. That part of the shortfall did not come from competitors.
- Sales quantity variance
  > This combines both causes of selling fewer units: the smaller market and any loss of share. The CFO wants only the part from competitors.
- [o] Market share variance
  > This measures the change in Polar's share of the actual market, at the budgeted average contribution margin, which isolates customers won from or lost to competitors.
- Sales mix variance
  > This measures a shift in the proportions of products sold, not units lost to competitors. Polar's shortfall is in the number of units.

Name the cost driver, then choose the variance that isolates it. The shortfall in units is the sales quantity variance, which splits into a market size variance, for the shrinking market, and a market share variance, for Polar's share of the market that remained. Losing customers to competitors is a loss of share, so the market share variance answers the question.

```drawing
id: FIG-BAR-00595
# Only one branch is about competitors
text: Sales volume variance: Sales mix; Sales quantity; Market size: The market shrank; Market share: Customers lost to competitors.
tree
- Sales volume variance
  - Sales mix
  - Sales quantity
    - Market size ;; The market shrank
    - __Market share__ ;; Customers lost to competitors
```

</MultipleChoice>
