---
uid: aud-understanding-the-entity-and-its-environment
description: "Understanding the entity: industry, regulation, operations, accounting policies, IT, and walkthroughs. Free AUD chapter with practice questions."
---

# Understanding the Entity and Its Environment

<Picture name="ask-the-mechanic" />

An auditor cannot judge what might be wrong in the financial statements without first knowing how the business makes money, what pressures it faces, and how its numbers are produced. Both AICPA auditing standards (GAAS) and PCAOB standards require that understanding in every audit as the basis for identifying and assessing the risks of material misstatement. This chapter works from the outside in. It starts with the external factors that affect the entity, including the basic economic concepts the blueprint tests, then turns to internal factors such as ownership, governance under the Sarbanes-Oxley Act, strategy, and the use of technology. It closes with accounting policies, internal control and the IT environment, business processes, and the sources the auditor draws on.

---

## Why the Understanding Matters {/* #why-the-understanding-matters */}

The understanding of the entity is the auditor's frame of reference for the whole audit. It is used to:

- **Identify and assess risks** of material misstatement at the financial statement and assertion levels
- **Design responses** to those risks
- **Develop expectations** for analytical procedures
- **Evaluate estimates** and management's judgments
- **Recognize** conditions that suggest fraud or going concern problems, and exercise professional skepticism

**Example:** Grizzly Inc. sells products in many countries. An auditor who did not know that Grizzly has large foreign currency transactions would never assess the risk of errors in remeasuring and translating them, which could be a material area.

<MultipleChoice id="MCQ-AUD-00197">

Kodiak Corp. raised prices 6% for Year 2 and sold about as many units as in Year 1. The auditor predicts a 6% increase in revenue and compares it with recorded revenue. Which use of the understanding of the entity does this illustrate?

- Designing responses to the assessed risks
  > Responses are the further audit procedures chosen after risks are assessed. Here the auditor is forming a prediction to compare with a recorded amount.
- Evaluating management's accounting estimates
  > Revenue from units sold at known prices is not an accounting estimate. The auditor is predicting a recorded amount from business facts.
- [o] Developing expectations for analytical procedures
  > Knowing the price increase and the steady volume lets the auditor form an expectation of revenue, the starting point of an analytical procedure.
- Recognizing conditions that suggest going concern doubts
  > Nothing in the facts suggests financial difficulty. A price increase with steady volume points to higher revenue, not to doubt about the entity's survival.

The understanding of the entity is the auditor's frame of reference. It is used to identify and assess risks, design responses, develop expectations for analytical procedures, evaluate estimates and judgments, and recognize conditions that suggest fraud or going concern problems. Here the auditor turns two business facts, a 6% price increase and flat volume, into an expectation that revenue should rise about 6%. A large gap between that expectation and recorded revenue would point to a possible misstatement.

</MultipleChoice>

---

## External Factors {/* #external-factors */}

<Picture name="newspaper" />

The auditor considers the factors outside the entity that could affect its operations or the inherent risk of misstatement. The blueprint lists economic, environmental, financial reporting framework, government policy, industry, regulatory, supply chain, and technology factors. In practice these include:

- **Industry conditions**: competition, demand, seasonality, and industry-specific accounting practices
- **Regulation**: the regulators with authority over the entity, pending rule changes, and laws such as tax and environmental rules
- **Economic conditions**: growth or recession, inflation, interest rates, exchange rates, and access to credit
- **Other factors**: technological change, supply chain disruption, tariffs and trade policy, and climate-related and other environmental events

**Example:** Polar Inc. explores for and produces oil and gas. The auditor's understanding of external factors includes the commodity price environment (which affects revenue and the risk of asset impairment), environmental regulation (which affects cleanup liabilities), and the volatile capital spending tied to drilling.

:::tip[Exam Tip]

Questions often ask which external factor is most relevant to a specific risk. A sharp fall in commodity prices, for example, points first to **impairment** risk for an oil and gas producer.

:::

<MultipleChoice id="MCQ-AUD-00198">

In obtaining an understanding of Polar Inc., an oil and gas producer, the auditor gathers information on several matters. Which of the following is an external factor?

- [o] Proposed environmental rules for Polar's industry
  > Regulation, including pending rule changes and environmental laws, is a factor outside the entity that can affect its operations and its cleanup liabilities.
- Polar's plan to finance an acquisition with new debt
  > Investment and financing plans are internal factors that define the nature of the entity.
- The composition of Polar's board and audit committee
  > Ownership and governance structure, including the board and audit committee, is an internal factor.
- Polar's use of an AI model to estimate its reserves
  > The entity's own adoption and use of technology, including AI, is an internal factor, even though technological change in the wider world is an external one.

External factors are conditions outside the entity that affect its operations or the inherent risk of misstatement: industry conditions, regulation, economic conditions, and others such as technological change, supply chain disruption, and environmental events. Internal factors define the entity itself: its operations, ownership and governance, investments and financing, accounting policies, objectives and strategies, and its own use of technology, including AI. Proposed environmental rules come from regulators, outside Polar.

</MultipleChoice>

### Economic Concepts the Exam Tests {/* #economic-concepts-the-exam-tests */}

The blueprint expects candidates to understand a few basic economic ideas and to connect them to audit risk.

<Picture name="too-many-tents" />

**Supply and demand.** The market price of a product settles where the quantity buyers want equals the quantity sellers offer. When demand falls (the demand curve shifts left), prices and quantities fall. For the auditor, falling demand raises questions about inventory obsolescence and write-downs to net realizable value, and about whether long-lived assets are impaired.

Suppose that campers buy 10,000 tents a year at \$200 each, and then fewer people go camping:

```drawing
id: FIG-AUD-00071
# Demand falls, and so do the price and the quantity
text: A supply line rises and a demand line falls, and they cross at $200 and 10,000 tents. When demand falls, the demand line shifts left, and the new crossing is at $190 and 9,000 tents.
slide: aud/4.2/shift
chart h=560 x=5..13 y=160..240:20 $ xt="6 6, 8 8, 10 10, 12.3 Thousands of tents"
- line gray 7,170 13,230 ;; Supply
- line dark 6,240 13,170 ;; Demand
- dot dark 10,200 at=10.5,200 ;; $200, 10,000 tents
- line green 5,230 12,160 ;; Lower demand
- dot green 9,190 at=6.6,190 ;; $190, 9,000 tents
[phone]
svg h=620
<path class="gr" d="M0 554H800" /><text class="ax" x="0" y="40">Price</text><text class="ax" x="800" y="606" text-anchor="end">Tents</text>
<path d="M150 470L620 90" fill="none" stroke="var(--quiet)" stroke-width="7" stroke-linecap="round" /><text x="800" y="86" text-anchor="end">Supply</text>
<path d="M150 90L620 470" fill="none" stroke="var(--text)" stroke-width="7" stroke-linecap="round" /><text x="800" y="484" text-anchor="end">Demand</text>
<path d="M10 100L470 472" fill="none" stroke="var(--green)" stroke-width="7" stroke-linecap="round" />
<circle cx="385" cy="280" r="13" fill="var(--text)" /><text x="430" y="292">$200, 10,000 tents</text>
<circle cx="309" cy="342" r="13" fill="var(--green)" />
<text x="0" y="334">$190,</text><text x="0" y="384">9,000 tents</text>
<text x="470" y="524" text-anchor="middle" fill="var(--green-text)" font-weight="500">Lower demand</text>
```

**Elasticity.** The **price elasticity of demand** measures how strongly the quantity demanded responds to a price change:

$$\text{Price elasticity of demand} = \frac{\%\ \text{change in quantity demanded}}{\%\ \text{change in price}}$$

Demand is **elastic** when the absolute value is greater than 1 (buyers respond strongly) and **inelastic** when it is less than 1. If a 10% price increase causes a 20% drop in units sold, elasticity is 2, and revenue falls by 12% (1.10 × 0.80 = 0.88). An auditor evaluating a forecast that assumes higher prices with no loss of volume should ask whether that is plausible for an elastic product.

Suppose that demand for tents has an elasticity of 2, and that Bear Co. sold 10,000 of them at \$200 last year. Its management forecasts the same number at \$220:

```drawing
id: FIG-AUD-00072
# The forecast assumes that no buyer leaves
text: Three columns of tent sales. Last year, 10,000 tents at $200 brought in $2,000,000. Management forecasts 10,000 tents at $220, or $2,200,000. With an elasticity of 2, the auditor expects 8,000 tents at $220, or $1,760,000, which is 12% less than last year.
slide: aud/4.2/forecast/2
columns h=420 $ lines=2
- gray Last year // 10,000 at $200 | 2000000
- gray The forecast // 10,000 at $220 | 2200000
- green The auditor // 8,000 at $220 | 1760000
[phone]
columns h=420 $ lines=3
- gray Last year // 10,000 // at $200 | 2000000
- gray Forecast // 10,000 // at $220 | 2200000
- green Auditor // 8,000 // at $220 | 1760000
```

<Picture name="fuel-stop" />

Real products sit far apart on this scale. In 2014, when the price of gasoline fell 28% in less than six months, the [U.S. Energy Information Administration](https://www.eia.gov/todayinenergy/detail.php?id=19191) told readers not to expect much more driving. It put the short-term elasticity of gasoline at only 0.02 to 0.04, in absolute value. At that rate, it takes a 25% to 50% fall in the price to raise driving by 1%. Air travel for vacations is elastic, according to the same article: a price that is 10% higher cuts it by more than 10%.

**Profit maximization.** A firm maximizes profit by producing up to the point where **marginal revenue** (the revenue from one more unit) equals **marginal cost** (the cost of one more unit). Production beyond that point adds more cost than revenue.

**The business cycle.** Economies move through four phases: **expansion**, **peak**, **recession** (contraction), and **trough**, after which expansion begins again. Recessions raise many audit risks at once: weaker collections, impairments, covenant violations, and going concern doubts.

<Picture name="three-workers" />

**Economic indicators.** Indicators are grouped by when they move relative to the economy. **Leading** indicators change before the economy does (examples include stock prices, building permits, new orders, and the gap between long-term bond yields and short-term rates). **Coincident** indicators move with it (gross domestic product, industrial production, personal income, payroll employment). **Lagging** indicators change afterward (the unemployment rate, consumer price inflation, the prime rate). The blueprint names several specific measures:

| Indicator | What It Measures | Why the Auditor Cares |
|---|---|---|
| **Consumer price index (CPI)** | Prices paid by consumers for a basket of goods and services; a lagging measure of inflation | Rising costs and wages; pricing pressure; assumptions in estimates |
| **Producer price index (PPI)** | Prices received by domestic producers; often an early signal of consumer price changes | Input cost increases that squeeze margins and affect inventory costs |
| **Federal funds rate** | The Federal Reserve's target rate for overnight lending between banks; a policy rate | Changes flow through to borrowing costs, discount rates, and fair values |
| **Bond yields** | The return investors require on bonds | Rising yields lower the value of bond investments and raise discount rates used in impairment tests and fair value models |
| **Unemployment rate** | The share of the labor force without jobs; a lagging indicator | Higher unemployment hurts collections for lenders and consumer businesses |

<MultipleChoice id="MCQ-AUD-00199">

Management's going concern forecast assumes that Bear Co. can raise its only product's price from \$50 to \$55 and still sell 100,000 units. An industry study estimates the price elasticity of demand at 2.0. Using that elasticity, what revenue should the auditor expect?

- \$4,000,000
  > This applies the 20% drop in units to the old price (80,000 × \$50). The forecast is at the new price of \$55.
- [o] \$4,400,000
  > A 10% price increase with an elasticity of 2.0 reduces units sold by 20%, to 80,000, and 80,000 × \$55 = \$4,400,000.
- \$5,225,000
  > This divides the price change by the elasticity (10% ÷ 2.0 = 5% fewer units, or 95,000 × \$55). Elasticity is the percentage change in quantity divided by the percentage change in price, so the quantity change is the price change times the elasticity.
- \$5,500,000
  > This is management's forecast, which assumes no loss of volume. With an elasticity above 1, demand is elastic, and a price increase cuts units sold by a larger percentage.

Price elasticity of demand equals the percentage change in quantity demanded divided by the percentage change in price. The price rises from \$50 to \$55, or 10%, so with an elasticity of 2.0 the quantity demanded falls 20%, from 100,000 to 80,000 units. Expected revenue is 80,000 × \$55 = \$4,400,000, 12% below this year's \$5,000,000 rather than 10% above it. The forecast's assumption is not plausible for a product with elastic demand, and the auditor should challenge it.

```drawing
id: FIG-AUD-01108
# The higher price drives away more than it brings in
text: Columns. This year 100,000 at $50: $5,000,000. The forecast 100,000 at $55: $5,500,000. The auditor 80,000 at $55: $4,400,000.
columns h=340 $
- gray This year // 100,000 at $50 | 5000000
- gray The forecast // 100,000 at $55 | 5500000
- green The auditor // 80,000 at $55 | 4400000
[phone]
table | Units | Price | Revenue
- This year | 100,000 | $50 | $5,000,000
- Forecast | 100,000 | $55 | 5,500,000
- Auditor | 80,000 | $55 | __$4,400,000__
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00200">

Polar Inc. sells lumber and other building products. Its going concern forecast assumes that demand will recover next year as the economy comes out of a recession. To evaluate that assumption, the auditor wants an economic indicator that tends to change before the economy as a whole does. Which of the following indicators best meets that need?

- [o] Building permits issued
  > Building permits are a leading indicator: they rise or fall before construction and the wider economy do, and they bear directly on demand for Polar's products.
- Gross domestic product
  > GDP is a coincident indicator. It measures the economy's output as it happens, so it confirms a recovery rather than signaling one in advance.
- The unemployment rate
  > Unemployment is a lagging indicator. Employers tend to hire only after a recovery is under way, so the rate falls after the economy has already turned.
- The consumer price index
  > The CPI measures prices paid by consumers and tends to lag the business cycle. It says little about whether construction demand is about to recover.

Economic indicators are grouped by when they move relative to the economy. Leading indicators, such as building permits, new orders, stock prices, and the gap between long-term and short-term interest rates, change first. Coincident indicators, such as GDP, industrial production, and payroll employment, move with it. Lagging indicators, such as the unemployment rate and consumer price inflation, change afterward. An auditor testing a forecast of recovery looks to leading indicators, preferably ones tied to the entity's own market.

```drawing
id: FIG-AUD-01109
# Permits move first, so they can hint at a recovery
text: A timeline. Building permits: Leading: change first. The economy recovers: Coincident: output changes now. Unemployment rate: Lagging: changes afterward.
timeline 0..10 pad=40
- 0 w=420 __Building permits__ ;; Leading: change first
- 5 w=420 The economy recovers ;; Coincident: output changes now
- 10 w=420 Unemployment rate ;; Lagging: changes afterward
```

</MultipleChoice>

#### Income and Cross-Price Elasticity {/* #income-and-cross-price-elasticity */}

The blueprint refers to elasticity measures in the plural. Besides price elasticity, two others help the auditor judge how a change outside the entity will affect its sales.

**Income elasticity of demand** measures how the quantity demanded responds to a change in buyers' income:

$$\text{Income elasticity of demand} = \frac{\%\ \text{change in quantity demanded}}{\%\ \text{change in income}}$$

It is positive for **normal goods**, which people buy more of as their income rises, and greater than 1 for luxuries, whose sales swing more than income does. It is negative for **inferior goods**, which people buy less of as their income rises, such as store-brand groceries.

<RealExample logos="winnebago" title="Motor homes in a recession">

The recession of 2008 and 2009 shows how far apart two companies can be. Winnebago makes motor homes, which people buy when they have money to spare. Its revenue fell 76% from fiscal 2007 to fiscal 2009 ([Form 10-K for fiscal 2009](https://www.sec.gov/Archives/edgar/data/0000107687/000089710109002143/wgo094796_10k.htm)):

```drawing
id: FIG-AUD-00073
# Winnebago's revenue fell 76% in two years
text: Three columns of Winnebago's revenue by fiscal year: $870 million in 2007, $604 million in 2008, and $212 million in 2009.
slide: aud/4.2/hook/3
[left 34]
image motor-home 1:1 w=400
[right]
columns h=380 max=1000 lines=1
- (legend) green Millions of dollars, by fiscal year
- 2007 | 870
- 2008 | 604
- 2009 | 212
```

</RealExample>

<RealExample logos="dollar-tree" title="Household basics in the same recession">

<Picture name="price-basket" />

Dollar Tree sells household basics at low prices. In its [fiscal 2009](https://corporate.dollartree.com/_assets/_f62ce33f0e49f98e68424b06444b5b94/dollartreeinfo/db/893/7741/annual_report/2dbd075a-ade5-4e06-9cfa-d66575cb083a.pdf), sales at its existing stores rose 7.2%, and it wrote of "increases in the demand for basic, consumable products". So one economy brought two companies different risks. At Winnebago, they were in unsold inventory and a plant being closed. At Dollar Tree, they were those of fast growth.

</RealExample>

**Cross-price elasticity of demand** measures how the quantity demanded of one product responds to a change in the price of another:

$$\text{Cross-price elasticity of demand} = \frac{\%\ \text{change in quantity demanded of product A}}{\%\ \text{change in price of product B}}$$

It is positive for **substitutes**: when a rival's product gets cheaper, buyers switch to it, and demand for the entity's product falls. It is negative for **complements**, products used together, such as printers and ink cartridges: a higher price for one reduces demand for the other.

**Example:** Panda Industries sells high-end bicycles with an income elasticity of 2.5. If a recession cuts household income by 4%, Panda should expect unit sales to fall by about 10% (2.5 × 4%). An auditor evaluating a forecast that assumes flat sales through the recession, or an inventory valuation that assumes the bicycles will sell at full price, has reason to challenge it.

<MultipleChoice id="MCQ-AUD-00201">

Grizzly Inc. sold 2,000,000 budget frozen meals this year, and management forecasts 6% growth in units. Household income is expected to rise 6%, and the meals' income elasticity of demand is -0.5. Using the elasticity, how many units should the auditor expect next year?

- 1,760,000
  > This divides the income change by the elasticity (6% ÷ 0.5 = 12% fewer units). Income elasticity is the percentage change in quantity divided by the percentage change in income, so the quantity change is the income change times the elasticity.
- [o] 1,940,000
  > A 6% rise in income times an elasticity of -0.5 gives a 3% drop in units sold, and 2,000,000 × 97% = 1,940,000.
- 2,060,000
  > This ignores the negative sign and treats the meals as a normal good. For an inferior good, higher income reduces the quantity demanded.
- 2,120,000
  > This is management's forecast, which assumes that sales rise with income. For an inferior good, rising income lowers sales.

Income elasticity of demand equals the percentage change in quantity demanded divided by the percentage change in income. It is negative for inferior goods, which buyers replace with better products as their income rises. Here the quantity change is -0.5 × 6% = -3%, so expected sales are 2,000,000 × 0.97 = 1,940,000 units. The forecast's 6% growth is not plausible, and the auditor should challenge it.

```drawing
id: FIG-AUD-01110
# As buyers earn more, they trade up from budget meals
text: A chart of units sold. From 2,000,000 this year, management's forecast goes up 6% to 2,120,000. With an income elasticity of -0.5, the auditor expects a fall of 3% to 1,940,000.
chart h=420 x=0..1 y=1900000..2150000:50000 xt="0 This year, 1 Next year"
- line gray 0,2000000 1,2120000 ;; Forecast: 2,120,000
- line green 0,2000000 1,1940000 ;; Expected: 1,940,000
[phone]
chart h=420 x=0..1 y=1900000..2150000:50000 xt="0 Now, 1 Next year"
- line gray 0,2000000 1,2120000 ;; Forecast
- line green 0,2000000 1,1940000 ;; Expected
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00202">

Polar Inc. makes ink cartridges for one printer brand, whose maker raises printer prices by 10%. The cartridges' cross-price elasticity of demand with the printer is -0.8, and their own price elasticity is 1.2. What change in cartridge demand should the auditor expect?

- [o] A decrease of about 8%, because the products are complements
  > The cross-price elasticity times the price change gives -0.8 × 10% = -8%. The negative sign shows that the products are complements: fewer printers sold means fewer cartridges needed.
- A decrease of about 12%, because demand for cartridges is elastic
  > This uses the cartridges' own price elasticity (1.2 × 10%). Polar's price did not change; the printer's price did, which calls for the cross-price elasticity.
- A decrease of about 12.5%, because the products are complements
  > This divides the price change by the elasticity (10% ÷ 0.8). The quantity change is the price change times the elasticity.
- An increase of about 8%, because the products are substitutes
  > This ignores the negative sign. A negative cross-price elasticity means that the products are complements, so a higher printer price reduces cartridge demand.

Cross-price elasticity of demand equals the percentage change in the quantity demanded of one product divided by the percentage change in the price of another. It is negative for complements and positive for substitutes. Printers and their cartridges are used together, so the 10% increase in printer prices reduces cartridge demand by about 0.8 × 10% = 8%. The cartridges' own price elasticity measures the response to a change in Polar's price, which did not change.

```drawing
id: FIG-AUD-01111
# What another product's price does to demand for yours
text: A table. Used together: a printer, Its price rises: Your demand falls; Its price falls: Your demand rises. Used instead: a rival, Its price rises: Your demand rises; Its price falls: Your demand falls.
table The other product | Its price rises | Its price falls
- Used together: a printer | __Your demand falls__ | Your demand rises
- Used instead: a rival | Your demand rises | Your demand falls
[phone]
table Other product | Price rises | Price falls
- A printer: used together | __Demand falls__ | Demand rises
- A rival: used instead | Demand rises | Demand falls
```

</MultipleChoice>

---

## Internal Factors {/* #internal-factors */}

<Picture name="robot-clerk" />

Next the auditor looks at the entity itself. The blueprint groups the internal factors that define the nature of an entity as its operations, ownership and governance structure, investment and financing plans, selection of accounting policies, objectives and strategies, and adoption and use of technologies, including artificial intelligence.

- **Operations**: products and services, revenue sources, key customers and suppliers, locations and segments, and related party relationships
- **Ownership and governance**: public or private, the legal structure, and the composition of the board and audit committee
- **Investments and financing**: acquisitions and disposals, special-purpose entities, debt and equity financing, and related party financing
- **Objectives and strategies**: the business risks that come with them, such as rapid expansion or a new product line
- **Technology, including AI**: new systems, automation, and the use of AI in processes that feed the financial statements. An entity that uses an AI model to approve credit or estimate reserves creates new risks around the model's data, logic, and controls.

**Example:** Kodiak Partners is a private equity fund organized as a limited partnership. The auditor's understanding includes its investment strategy, the valuation methods used for portfolio companies (which involve significant estimation), the management fee and carried interest arrangements, and the division of authority between the general partner and the limited partners.

<MultipleChoice id="MCQ-AUD-00203">

Grizzly Inc.'s strategy for Year 2 is to grow sales by 40% by offering 120-day payment terms to new customers with limited credit histories. Grizzly's suppliers have not changed, and its inventory turns over every 30 days. Which of the following risks of material misstatement does this strategy most directly raise?

- Accounts payable overstated for new suppliers
  > Grizzly's suppliers have not changed. The strategy concerns customers and the payment terms Grizzly offers them.
- Obsolete inventory carried above its realizable value
  > Inventory that turns over every 30 days is unlikely to be obsolete, and the strategy concerns sales terms, not inventory.
- [o] An allowance for credit losses that is too low
  > Long payment terms for customers with limited credit histories raise the chance that receivables will not be collected, so the allowance may be understated.
- Receivables due in 120 days classified as noncurrent
  > Receivables due in 120 days are current assets, and nothing in the strategy points to misclassification. The risk lies in whether they will be collected.

An entity's objectives and strategies bring business risks, and some of them become risks of material misstatement. Growing sales by extending long credit terms to customers with limited credit histories makes collection less certain, which bears on the valuation of receivables through the allowance for credit losses. The facts about suppliers and inventory turnover rule out the other risks.

</MultipleChoice>

### Corporate Governance Under the Sarbanes-Oxley Act {/* #corporate-governance-under-the-sarbanes-oxley-act */}

For issuers, part of the understanding is the entity's responsibilities under the corporate governance provisions of the **Sarbanes-Oxley Act of 2002** (SOX). The key provisions are:

| Section | Requirement |
|---|---|
| **301** | The audit committee consists of independent directors, is directly responsible for appointing, compensating, and overseeing the auditor, and sets up procedures for handling complaints, including confidential reports from employees (whistleblowers) |
| **302** | The CEO and CFO certify each annual and quarterly report: that, based on their knowledge, it contains no material misstatement and the statements fairly present the company's position, and that they are responsible for disclosure controls and internal control and have disclosed significant deficiencies and fraud to the auditor and audit committee |
| **402** | Personal loans to directors and executive officers are generally prohibited |
| **404** | Management reports annually on the effectiveness of internal control over financial reporting (404(a)); for accelerated and large accelerated filers (not non-accelerated filers or emerging growth companies), the auditor also attests to it (404(b)) |
| **406** | The company discloses whether it has a code of ethics for its senior financial officers, and if not, why not |
| **407** | The company discloses whether its audit committee includes at least one financial expert, and if not, why not |
| **806** | Protects whistleblowers by prohibiting public companies and their contractors from retaliating against employees who report suspected securities fraud |
| **906** | Requires a separate CEO and CFO criminal certification with periodic financial reports, carrying criminal fines and prison terms for knowing or willful violations |

<Picture name="clubhouse" />

An honest report on weak controls is not enough: the company has to fix them. In January 2019, the SEC [charged four companies](https://www.sec.gov/news/press-release/2019-6) for reporting material weaknesses in their internal control year after year without fixing them. Grupo Simec had done so for 10 years in a row, and Lifeway Foods for 9. An SEC official said, "Disclosure of material weaknesses is not enough without meaningful remediation." All four settled without admitting or denying the SEC's findings.

<RealExample logos="costco" title="Every member is a financial expert">

A company's proxy statement is where shareholders can check Sections 301 and 407 for themselves. In its [proxy statement of December 2026](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000176/cost-20261209.htm), Costco says that every member of its audit committee is independent and is an "audit committee financial expert", though Section 407 asks only whether at least one is. The committee also keeps a channel for "the confidential and anonymous submission by employees of concerns regarding questionable accounting", which Section 301 requires.

</RealExample>

Two exam distinctions around Sections 302 and 404 come up regularly. First, **timing**: **SOX Section 302** CEO and CFO certifications accompany **every quarterly (Form 10-Q) and annual (Form 10-K) report**, whereas **SOX Section 404** internal control reporting is required **annually** with Form 10-K. Second, **who needs an auditor attestation**: every issuer must include management's annual ICFR assessment under Section 404(a), but the independent auditor's ICFR attestation under **Section 404(b)** is required only for **accelerated filers and large accelerated filers**. **Non-accelerated filers** and **emerging growth companies (EGCs)** are exempt from Section 404(b), though they still file management's Section 404(a) report.

#### Criminal Certifications (Section 906) and Whistleblower Protection (Section 806) {/* #sox-criminal-certifications-and-whistleblower-protection */}

<Picture name="sox-civil-criminal" />

While **SOX Section 302** imposes civil certification requirements enforced by the SEC, **SOX Section 906** adds a separate **criminal certification** that the CEO and CFO must provide with each periodic report containing financial statements. The officers certify that the report fully complies with the Securities Exchange Act and fairly presents, in all material respects, the company's financial condition and results of operations. A false Section 906 certification triggers steep criminal penalties: a **knowing** violation carries a fine of up to **\$1 million**, up to **10 years** in prison, or both, while a **willful** violation carries a fine of up to **\$5 million**, up to **20 years** in prison, or both.

To encourage employees to surface fraud before it reaches investors, **SOX Section 806** establishes federal **whistleblower protection**. It prohibits public companies, as well as their officers, employees, contractors, subcontractors, and agents, from retaliating against (discharging, demoting, suspending, threatening, harassing, or discriminating against) an employee who lawfully reports suspected securities fraud or assists in an investigation. An employee who suffers retaliation may pursue remedies including **reinstatement** with the same seniority status, **back pay** with interest, and **special damages** such as litigation costs, expert witness fees, and reasonable attorney fees. Section 806 pairs with Section 301's anonymous audit committee complaint channel to strengthen the company's control environment.

The provisions that govern auditors themselves, such as the prohibited nonaudit services under SOX Section 201, are covered in [SEC, PCAOB, and Other Independence Rules](../ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules.md).

<MultipleChoice id="MCQ-AUD-00204">

Grizzly Inc. is an issuer. Its auditor is gaining an understanding of how the company meets its governance responsibilities under the Sarbanes-Oxley Act of 2002. Under the Act, which of the following is a responsibility of Grizzly's audit committee?

- Certifying that each quarterly report fairly presents the company's financial position
  > Section 302 places the certification of annual and quarterly reports on the CEO and CFO, not the audit committee.
- Reporting annually on the effectiveness of internal control over financial reporting
  > Section 404(a) requires management to assess and report on internal control over financial reporting. The audit committee oversees the process but does not issue the report.
- Attesting to the effectiveness of internal control over financial reporting
  > Under Section 404(b), the external auditor attests to internal control for larger public companies. That is the auditor's report, not the audit committee's.
- [o] Appointing, compensating, and overseeing the work of the external auditor
  > Section 301 makes the audit committee, made up of independent directors, directly responsible for appointing, compensating, and overseeing the auditor, and for procedures to handle complaints.

The Sarbanes-Oxley Act divides governance responsibilities among several parties. The audit committee, made up of independent directors, appoints, compensates, and oversees the external auditor and sets up procedures for complaints, including confidential reports from employees (Section 301). The CEO and CFO certify each annual and quarterly report (Section 302). Management reports on internal control over financial reporting (Section 404(a)), and for larger public companies the auditor attests to it (Section 404(b)).

```drawing
id: FIG-AUD-01112
# Four parties, and each has its own duty under the Act
text: Audit committee: Hires the auditor. CEO and CFO: Certify each report. Management: Reports on internal control. Auditor: Attests to it, at larger companies.
cards h=210
- ![board] Audit committee ;; __Hires the auditor__
- ![signs-report] CEO and CFO ;; Certify each report
- ![boss] Management ;; Reports on internal control
- ![audit] Auditor ;; Attests to it, at larger companies
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00205">

Bear Co. is an issuer. Its audit committee has three independent directors, none of whom qualifies as an audit committee financial expert. Under the Sarbanes-Oxley Act of 2002, what must Bear do?

- Appoint a financial expert to the committee before its next filing
  > The Act does not require a financial expert on the committee. It requires disclosure of whether there is one.
- [o] Disclose that it has no financial expert, and explain why not
  > Section 407 requires the company to disclose whether its audit committee includes at least one financial expert, and if not, why not.
- Have its auditor attest to the committee members' qualifications
  > The auditor's attestation under Section 404(b) covers internal control over financial reporting, not the qualifications of audit committee members.
- Have the CEO and CFO certify the committee's membership
  > Section 302 certifications cover the annual and quarterly reports and the officers' responsibility for controls, not the committee's membership.

Section 407 is a disclosure requirement: the company discloses whether its audit committee includes at least one financial expert, and if not, why not. Section 406 works the same way for a code of ethics for senior financial officers. Section 301 requires the audit committee to consist of independent directors, which Bear's does. Section 302 covers the officers' certifications, and Section 404 covers reporting on internal control.

</MultipleChoice>

### Business Risks and Risks of Material Misstatement {/* #business-risks-and-risks-of-material-misstatement */}

An entity's objectives and strategies bring **business risks**: conditions, events, or actions that could keep the entity from achieving its objectives or carrying out its strategies. Business risk is broader than the risk of material misstatement. It includes that risk, but many business risks never reach the financial statements, so the auditor is not responsible for identifying or assessing all of them. The auditor's interest is in the business risks that could lead to a material misstatement.

<Picture name="retired" />

Some have an immediate effect on the statements. A shrinking customer base, for example, raises the risk that receivables will not be collected, so the allowance for credit losses may be understated. Others have a longer-term effect: the same shrinking customer base, combined with a weak economy, may eventually raise substantial doubt about the entity's ability to continue as a going concern. Still others, such as the chance that a key engineer will retire in a few years, may matter a great deal to the business without creating any risk of misstatement in this year's statements.

```drawing
id: FIG-AUD-00074
# Only some business risks reach the statements
text: A large circle of business risks with a smaller circle inside it, the risks of material misstatement. A shrinking customer base is in the smaller circle, because it affects the allowance for credit losses. A key engineer who will retire in a few years is in the large circle only.
slide: aud/4.3/kinds/2
svg h=574
<circle cx="300" cy="280" r="272" fill="var(--track)" />
<circle cx="350" cy="345" r="128" fill="var(--tint)" stroke="var(--green)" stroke-width="5" />
<path d="M530 130H690" stroke="var(--quiet)" stroke-width="3" /><circle cx="530" cy="130" r="7" fill="var(--quiet)" />
<text x="720" y="126" font-weight="500">Business risks</text><text class="ax" x="720" y="176">They could keep the entity from its goals</text>
<path d="M440 300H690" stroke="var(--quiet)" stroke-width="3" /><circle cx="440" cy="300" r="7" fill="var(--quiet)" />
<text x="720" y="296" font-weight="500">Risks of material misstatement</text><text class="ax" x="720" y="346">They could make the statements wrong</text>
<g><path d="M350 390L400 420H690" fill="none" stroke="var(--quiet)" stroke-width="3" /><circle cx="350" cy="390" r="12" fill="var(--green)" /><text x="720" y="433">Inside: a shrinking customer base</text></g>
<g><path d="M250 510H690" fill="none" stroke="var(--quiet)" stroke-width="3" /><circle cx="250" cy="510" r="12" fill="var(--text)" /><text x="720" y="523">Outside: a key engineer who will retire</text></g>
[phone]
svg h=880
<circle cx="380" cy="280" r="272" fill="var(--track)" />
<circle cx="380" cy="355" r="178" fill="var(--tint)" stroke="var(--green)" stroke-width="5" />
<text x="380" y="130" text-anchor="middle" font-weight="500">Business risks</text>
<text x="380" y="330" text-anchor="middle" font-weight="500">Risks of material</text><text x="380" y="378" text-anchor="middle" font-weight="500">misstatement</text>
<circle cx="380" cy="430" r="12" fill="var(--green)" />
<circle cx="172" cy="220" r="12" fill="var(--text)" />
<g><circle cx="20" cy="630" r="12" fill="var(--green)" /><text x="60" y="643">Inside: a shrinking customer base</text><text class="ax" x="60" y="693">The allowance may be too low</text></g>
<g><circle cx="20" cy="780" r="12" fill="var(--text)" /><text x="60" y="793">Outside: a key engineer will retire</text><text class="ax" x="60" y="843">No effect on this year's statements</text></g>
```

**Example:** Bear Co. plans to expand into three new countries in Year 2. Its business risks include unfamiliar regulations, currency swings, and the cost of a failed launch. The auditor concentrates on the ones that reach the statements: receivables and payables in foreign currencies that must be remeasured at current exchange rates, new tax filings and the related liabilities, and start-up costs that must be expensed rather than capitalized.

<RealExample logos="peloton" title="From slow sales to an inventory reserve">

<Picture name="exercise-bike" />

Peloton, which sells exercise bikes, shows a business risk on its way into the statements. In the year ended June 30, 2022, its revenue fell 11%, but its inventory rose 18%, to about \$1.1 billion. The company added \$222 million to its inventory reserves for "excess inventory we do not expect to sell above cost" ([Form 10-K](https://www.sec.gov/Archives/edgar/data/1639825/000163982522000117/pton-20220630.htm)). The business risk is that people stop buying bikes. The risk of material misstatement is that the bikes in the warehouse are carried at more than they will bring, which is a matter of valuation. An auditor who follows the business sees it before opening the ledger.

</RealExample>

<MultipleChoice id="MCQ-AUD-00206">

In discussing business risks with Kodiak Corp.'s management, the auditor learns of four matters. Which of the following most likely creates a risk of material misstatement in Kodiak's December 31, Year 2, financial statements?

- A competitor may open a store next to Kodiak's largest location in Year 4
  > A possible future event may matter to the business, but it does not affect any amount or disclosure in the Year 2 statements.
- Kodiak's founder and chief engineer may retire within the next five years
  > Losing a key person is a business risk, but it creates no risk of misstatement in the Year 2 statements.
- [o] A customer owing Kodiak a large balance filed for bankruptcy in Year 2
  > A customer's bankruptcy bears directly on whether its receivable will be collected, so the allowance for credit losses at December 31, Year 2, may be understated.
- Kodiak's brand may slowly lose its appeal to younger buyers over time
  > A gradual shift in tastes is a business risk for Kodiak's strategy, but it does not by itself point to a misstatement in this year's statements.

Business risk is broader than the risk of material misstatement, and the auditor is not responsible for identifying or assessing every business risk. It concentrates on those that could lead to a material misstatement. Some, like a large customer's bankruptcy, affect the current statements immediately, here through the allowance for credit losses. Others, such as a possible competitor years from now, the retirement of a key person, or a slow change in tastes, matter to the business but create no risk of misstatement in the Year 2 statements.

```drawing
id: FIG-AUD-01113
# Only the bankruptcy reaches the Year 2 statements
text: A timeline. In Year 2, a customer with a large balance files for bankruptcy, which affects the allowance at December 31. After Year 2, a competitor may open, the founder may retire, and the brand may slowly fade.
timeline 0..4 pad=0
- year green 0..1 Year 2
- year gray 1..4 Later years
- 0.5 w=330 __Customer bankrupt__ ;; A higher allowance
- 1.9 w=300 New competitor
- 2.7 w=300 Founder retires
- 3.5 w=300 Brand fades
```

</MultipleChoice>

### Measures Used to Assess Financial Performance {/* #measures-used-to-assess-financial-performance */}

Auditing standards also require the auditor to understand the **measures used, internally and externally, to assess the entity's financial performance**. Inside the entity, these include key performance indicators, budgets and variance analyses, segment and divisional reports, and the targets behind incentive pay. Outside it, analysts' forecasts, credit rating agencies, lenders' debt covenants, and comparisons with competitors all judge the entity by its numbers.

The purpose is not to judge how well management runs the business but to see the **pressure** the measures create. People manage what they are measured on, and a target that is hard to reach may push management to improve the business or to misstate the financial statements. A measure can also show unexpected results or trends that the auditor should ask about, such as a division that lands exactly on budget every quarter. Understanding the measures therefore helps the auditor identify risks of material misstatement, including risks due to fraud.

<Picture name="loan" />

**Example:** Polar Inc.'s loan agreement requires it to keep its ratio of debt to EBITDA below 3.0, and its regional managers earn bonuses for beating quarterly sales budgets. Both measures put pressure on the same numbers: revenue and earnings. The auditor plans more work on revenue cutoff at the end of each quarter and on year-end expense accruals that may be understated.

Suppose that Polar owes \$5,800,000 and reports EBITDA of \$2,000,000. One unrecorded expense of \$100,000 is all that keeps it within the limit:

```drawing
id: FIG-AUD-00075
# One missing expense keeps Polar under the limit
text: Polar's ratio of debt to EBITDA has to stay below 3.0. With a $100,000 expense left out, $5,800,000 of debt divided by $2,000,000 of EBITDA is 2.9. With the expense recorded, $5,800,000 divided by $1,900,000 is 3.05, which breaks the agreement.
slide: aud/4.3/loan/2
[left 30]
image hidden-bill 1:1 w=400
[right]
table If a $100,000 bill is | Left out | Recorded
- Debt | $5,800,000 | $5,800,000
- EBITDA | $2,000,000 | $1,900,000
- (total) Debt ÷ EBITDA | 2.9 | __=yellow 3.05__
```

<MultipleChoice id="MCQ-AUD-00207">

Panda Industries' loan becomes due on demand if its year-end current ratio is below 1.5. The ratio was 1.52 at the end of Year 1, and sales fell in Year 2. Which risk of material misstatement does this most directly raise for the Year 2 balance sheet?

- Current assets reported as noncurrent
  > Moving current assets out of the current section would lower the current ratio. The covenant pressures management to raise the ratio, not lower it.
- Long-term debt reported as current
  > Reporting more debt as current would lower the current ratio, the opposite of what the covenant pressures management to do.
- Year 2 sales recorded in Year 3
  > Pushing sales into Year 3 would leave Year 2 receivables out of current assets, with only the lower cost of the goods remaining in inventory, so the current ratio would fall. The pressure runs the other way.
- [o] Current debt reported as long-term
  > Reporting debt that is due within a year as long-term shrinks current liabilities and raises the current ratio, which helps Panda stay above the covenant's 1.5 minimum.

Performance measures, whether internal targets or external ones such as debt covenants, create pressure that may lead management to misstate the statements. With its ratio barely above the 1.5 minimum and sales falling, Panda has an incentive to raise its current ratio, and reporting current debt as long-term does that. The other choices would all lower the ratio.

</MultipleChoice>

#### Which Way the Pressure Pushes {/* #which-way-the-pressure-pushes */}

Pressure has a direction, and the direction tells the auditor which assertion is at risk and where a test should start:

| Who Is Under Pressure | Wants Profit to Be | The Auditor Watches For | Where the Test Starts |
|---|---|---|---|
| Managers just short of a bonus, or a company close to a covenant limit | Higher | Sales that did not happen; expenses left out or capitalized | The recorded sale, back to proof of delivery (occurrence) |
| An owner who pays tax on the profit | Lower | Sales left out; expenses that are not real | The delivery record, forward to the recorded sale (completeness) |
| Managers who have already earned the whole bonus | Later | Sales held back for next year | Deliveries just before year-end, and when they were recorded (cutoff) |

A company that only just meets a target deserves a harder look, because one entry may be all that got it there.

<Picture name="truck-repair" />

**Example:** Kodiak Freight Corp., a trucking company, has to keep its operating profit at 3 times its interest or more. It reports operating profit of \$3,100,000 and interest of \$1,000,000, which is 3.10 times. The auditor opens the repair invoices for December and finds that \$250,000 of routine repairs were recorded as equipment. They only keep the trucks running, so they are an expense of the year. Corrected, operating profit is \$2,850,000, or 2.85 times the interest, and the covenant is broken. The effects go further than the repairs: if the bank may now demand repayment and has not waived that right, the whole loan may have to be reported as a current liability. The managers' bonus, which required operating profit of \$3,000,000, was not earned either.

<RealExample logos="under-armour" title="Six quarters of orders shipped early">

Investors' expectations are a measure too. The [SEC found](https://www.sec.gov/newsroom/press-releases/2021-78) in 2021 that Under Armour, whose own forecasts were coming in below what analysts expected, had moved up \$408 million of orders that customers had asked to receive in later quarters. It did so in six quarters in a row, starting with the third quarter of 2015. The SEC did not say that those sales were fake. Its point was that the company had not told investors what was behind its growth, or that future quarters were now less certain. Under Armour paid \$9 million to settle, without admitting or denying the findings. An auditor who knows which number a company is watching knows where to look at the end of each quarter.

</RealExample>

#### When a Measure Shows Something Odd {/* #when-a-measure-shows-something-odd */}

A company's own measures can also point to a misstatement. The auditor compares the measure with what the business should have produced, asks about the difference, and then tests the answer.

**Example:** Kodiak Freight Corp. watches its revenue per mile:

| | Year 1 | Year 2 |
|---|---:|---:|
| Revenue | \$30,000,000 | \$33,000,000 |
| Miles driven | 12,000,000 | 12,000,000 |
| **Revenue per mile** | **\$2.50** | **\$2.75** |

Revenue grew 10%, and the trucks drove no farther. Management says that prices went up, but the contracts show an increase of 2%. At \$2.50 × 1.02 = \$2.55 a mile, 12,000,000 miles should have brought in \$30,600,000, so \$2,400,000 of the recorded revenue has no explanation:

```drawing
id: FIG-AUD-01714
# The miles explain all but $2,400,000 of the revenue
text: A bar of Kodiak Freight's recorded revenue of $33,000,000. The miles driven, at the contract prices, explain $30,600,000 of it. Nothing explains the other $2,400,000.
stack max=33000000 Revenue in the books: $33,000,000
- gray 30600000 $30,600,000 ;; 12,000,000 miles at $2.55
- green 2400000 __=yellow $2,400,000__ ;; No explanation
```

Management's explanation is not evidence by itself. The auditor reads the contracts and vouches the added sales to delivery records. And because the miles come from the company's own system, the auditor tests that they are accurate and complete before relying on them.

---

## Accounting Policies and the Financial Reporting Framework {/* #accounting-policies-and-the-financial-reporting-framework */}

The auditor understands the **applicable financial reporting framework** (U.S. GAAP, IFRS, or a special-purpose framework) and how the entity selects and applies its accounting policies: revenue recognition, inventory costing, depreciation, significant estimates and their assumptions, changes in policies, and new standards adopted.

| Area | What the Auditor Considers |
|---|---|
| **Appropriateness** | Are the policies suitable for the entity's transactions and consistent with the framework? |
| **Consistency** | Have they been applied consistently from period to period? |
| **Disclosure** | Are they adequately disclosed? |
| **Estimates** | Are significant estimates based on supportable assumptions? |

The four questions are separate, and a good answer to one does not make up for a bad answer to another. Suppose that Kodiak Freight Corp. records the whole price of a trip as revenue when the truck leaves. It has done so for five years, and its notes say so clearly. The policy is consistent and disclosed, and it is still not appropriate, because under U.S. GAAP a carrier earns its revenue over time, as it moves the goods. For a truck that leaves on December 30 and arrives on January 3, part of the revenue belongs to the next year.

<MultipleChoice id="MCQ-AUD-00208">

For the past five years, Bear Co. has capitalized all routine maintenance on its delivery trucks as part of the trucks' cost, and its notes describe the policy clearly. Maintenance costs were about the same each year. Which of the auditor's considerations about accounting policies does this practice most directly call into question?

- Whether the policy is disclosed adequately
  > The notes describe the policy clearly, so disclosure is not the problem.
- Whether it is applied consistently between periods
  > Bear has followed the same policy for five years, so it has been applied consistently. Consistency does not make an unsuitable policy acceptable.
- Whether significant estimates rest on supportable assumptions
  > Maintenance costs are amounts actually incurred, not estimates, so no assumptions are involved.
- [o] Whether the policy is appropriate under the framework
  > Routine maintenance keeps an asset in working order without extending its life or capacity, so U.S. GAAP requires it to be expensed. A policy that capitalizes it is not appropriate.

The auditor considers whether the entity's accounting policies are appropriate for its transactions and consistent with the applicable financial reporting framework, whether they are applied consistently from period to period, whether they are adequately disclosed, and whether significant estimates rest on supportable assumptions. Under U.S. GAAP, routine maintenance is expensed as incurred; capitalizing it overstates the carrying amount of the trucks. A policy that is clearly disclosed and applied the same way every year is still inappropriate if the framework does not permit it.

</MultipleChoice>

### Estimates That Lean One Way {/* #estimates-that-lean-one-way */}

Estimates are where a company has the most room to choose, so the auditor asks what supports each assumption, and which way it moves the result.

**A useful life.** Kodiak Freight Corp. bought trucks for \$12,000,000 at the start of Year 1 and depreciated them over 5 years, with no salvage value, so Year 1's depreciation was \$2,400,000. In Year 2, management raises the life to 9 years. A change in estimate is accounted for going forward: Year 1 stays as it was, and what is left is spread over what is left of the new life, \$9,600,000 ÷ 8 = \$1,200,000. Depreciation falls by half, and profit rises by \$1,200,000, without one more delivery. The arithmetic is right. The question for the auditor is whether 9 years can be supported when Kodiak Freight usually sells its trucks after about 6.

<RealExample logos="wm" title="Garbage trucks that lasted longer on paper">

<Picture name="garbage-truck" />

In 2002, the SEC [charged](https://www.sec.gov/litigation/litreleases/lr-17435) the founder of Waste Management and five other former top officers with fraud. Among other things, it said that from 1992 to 1997 they had put off depreciation on the company's garbage trucks by giving them longer useful lives and higher salvage values that had no support. When new management reviewed the accounts, the company restated its results in February 1998 and said that it had misstated its earnings before taxes by about \$1.7 billion, for that and for other reasons.

</RealExample>

**A discount rate.** Kodiak Freight also owns a small trucking company that it bought years ago, a reporting unit carried at \$6,500,000, goodwill included. It should bring in \$1,000,000 a year for 10 years. At the 7% rate that Kodiak Freight has used for three years, those cash flows are worth about \$7,024,000 (\$1,000,000 × 7.023582), so no impairment appears. At 10%, which is what buyers now require, they are worth about \$6,145,000 (\$1,000,000 × 6.144567), and there is a loss of about \$355,000 to record. A discount rate that is too low makes the value too high.

Put the findings side by side. Revenue that the miles do not explain, repairs recorded as equipment, a longer life for the trucks, and an old discount rate all raise profit, at a company with a bonus and a covenant that depend on profit. Any one of them may be an honest mistake. Together they may indicate **management bias**, which is not proof of fraud, but it does raise the assessed risk. The auditor responds with more testing of revenue and repairs, a valuation specialist for the discount rate, and more experienced staff on those accounts. See [Auditing Accounting Estimates](../auditing-specific-accounts-and-transactions/auditing-accounting-estimates.md) for how each estimate is tested.

---

## Internal Control and the IT Environment {/* #internal-control-and-the-it-environment */}

The auditor obtains an understanding of the entity's **system of internal control**, organized around the five COSO components (covered in detail in the [COSO Framework](../internal-control/coso-framework.md) chapter). AICPA auditing standards distinguish what the auditor does for each:

- **Control environment, the entity's risk assessment process, and its process for monitoring controls**: the auditor understands them and evaluates whether they are appropriate for the entity's circumstances. Weaknesses here are often financial statement level risks.
- **Information system and communication**: the auditor understands how significant transactions are initiated, recorded, processed, and reported, including the IT involved, and how the entity communicates responsibilities, then evaluates whether the system appropriately supports the preparation of the financial statements.
- **Control activities**: the auditor identifies the controls that address risks at the assertion level: controls over significant risks, controls over journal entries, controls the auditor plans to test, and any others the auditor judges appropriate (formerly called "controls relevant to the audit"). For each one, the auditor **evaluates its design** and **determines whether it has been implemented**.

<Picture name="ceo-cfo-sign" />

Controls that operate across the whole organization rather than within one process are often called **entity-level controls**. Examples are the tone at the top and code of conduct, audit committee oversight, the risk assessment process, controls over management override, the period-end financial reporting process, and monitoring by internal audit. Most entity-level controls work indirectly, by making the process-level controls more reliable, so a weakness in them tends to affect many assertions at once. A few, such as a detailed monthly review of results by location, can be precise enough to catch a misstatement in a specific account.

The auditor also understands the **IT environment**: the IT applications that produce financial information, the supporting infrastructure (including cloud and hosted systems), any automated or AI tools used in financial reporting, and the IT processes for managing access, program changes, and operations. From that, the auditor identifies the **risks arising from the use of IT** and the **IT general controls** that address them, and evaluates the design and implementation of those IT general controls as well. For detailed coverage of IT general controls, automated application controls, and evaluating the reliability of system-generated data and AI-assisted outputs, see [Information Technology Controls](../internal-control/information-technology-controls.md) and [Reliability of Data and Information](../audit-evidence-and-procedures/reliability-of-data-and-information.md).

:::caution

Understanding internal control is required in **every** audit. **Testing** controls is required only when the auditor plans to rely on them or when substantive procedures alone cannot provide sufficient evidence. Evaluating design and implementation is not the same as testing operating effectiveness.

:::

<MultipleChoice id="MCQ-AUD-00209">

The auditor of Grizzly Inc., a nonissuer, plans a fully substantive approach and will not rely on any controls. Which of the following must the auditor still do for the controls it identifies as addressing risks at the assertion level, such as controls over journal entries?

- Test their operating effectiveness throughout the period
  > Testing operating effectiveness is required only when the auditor plans to rely on controls or when substantive procedures alone cannot provide sufficient appropriate evidence.
- Test them only if they address a significant risk
  > Controls over a significant risk must be tested in the current period only if the auditor plans to rely on them. A significant risk calls for evaluating the related controls' design and implementation, not for testing them.
- Document them without evaluating them, because no reliance is planned
  > The understanding of internal control is required on every audit, and for identified controls it includes evaluating their design and implementation whether or not the auditor relies on them.
- [o] Evaluate their design and determine whether they are implemented
  > For each identified control, AICPA auditing standards require the auditor to evaluate its design and determine whether it has been implemented, on every audit.

Under AICPA auditing standards, the auditor identifies the controls that address risks of material misstatement at the assertion level, including controls over significant risks and over journal entries, and for each one evaluates its design and determines whether it has been implemented. That requires more than inquiry: observation, inspection, or a walkthrough. Testing operating effectiveness is a separate step, required only when the auditor plans to rely on the controls or when substantive procedures alone cannot provide sufficient appropriate evidence.

```drawing
id: FIG-AUD-01114
# Two checks are always due, and one only for reliance
text: A control that addresses an assertion-level risk: Always: Is it well designed? Is it in use?; Only if relied on, or if other tests fall short: Did it work all period?.
tree
- A control that addresses an assertion-level risk
  - Always ;; __Is it well designed? Is it in use?__
  - Only if relied on, or if other tests fall short ;; Did it work all period?
[phone]
buckets
- Always
  - __Is it well designed?__
  - __Is it in use?__
- Only if relied on, or if other tests fall short
  - Did it work all period?
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00210">

In obtaining an understanding of Panda Industries' system of internal control, the auditor identifies the following controls. Which of them is an entity-level control?

- A three-way match performed before vendor invoices are paid
  > Matching purchase orders, receiving reports, and invoices is a process-level control within purchasing and cash disbursements.
- A credit check on each new customer before its first order
  > A credit check is a process-level control within the sales process, aimed at specific transactions.
- [o] Audit committee oversight of the financial reporting process
  > Audit committee oversight operates across the whole organization rather than within one process, so it is an entity-level control.
- A system edit that rejects sales over a customer's credit limit
  > An automated edit in the sales application is a process-level control, even though its reliability depends on IT general controls.

Entity-level controls operate across the whole organization: the tone at the top and code of conduct, audit committee oversight, the risk assessment process, controls over management override, the period-end financial reporting process, and monitoring by internal audit. Most work indirectly, by making process-level controls more reliable, so a weakness in them tends to affect many assertions at once. The three-way match, the credit check, and the credit limit edit each address transactions within a single process.

```drawing
id: FIG-AUD-01115
# One control stands over every process
text: Audit committee oversight: Sales: Credit check, credit limit edit; Purchasing: Three-way match.
tree
- __Audit committee oversight__
  - Sales ;; Credit check, credit limit edit
  - Purchasing ;; Three-way match
```

</MultipleChoice>

---

## Business Processes and Walkthroughs {/* #business-processes-and-walkthroughs */}

<Picture name="bike-buyer" />

The auditor learns how each significant class of transactions is **initiated**, **authorized**, **recorded**, **processed**, **corrected**, and **reported**, and documents that flow with **flowcharts**, **process diagrams**, or **narratives**. A **walkthrough** follows a single transaction, such as one Bear Co. sale, from the customer's purchase order to the general ledger and the financial statements, using the entity's own documents and systems, to confirm the understanding and to evaluate the design and implementation of the controls along the way. [Business Processes and Walkthroughs](../internal-control/business-processes-and-walkthroughs.md) covers identifying significant processes and data flows and performing and documenting a walkthrough, and [Risk and Control Matrices](../internal-control/risk-and-control-matrices.md) covers concluding whether transaction-level controls are effectively designed and placed in operation.

<MultipleChoice id="MCQ-AUD-00211">

As part of obtaining an understanding of Bear Co.'s sales process, the auditor follows one credit sale from the customer's purchase order through shipping, billing, and posting to the general ledger, using Bear's own documents and systems and asking employees about the controls they perform at each step. What does this walkthrough primarily provide evidence about?

- Whether the sales controls operated effectively throughout the year
  > A single transaction shows how a control worked once. Evidence that a control operated effectively throughout the period requires tests of controls over a sample of transactions or periods.
- [o] Whether the controls are suitably designed and implemented
  > A walkthrough confirms the auditor's understanding of how transactions flow and lets it evaluate the design of the controls along the way and determine that they have been placed in operation.
- Whether the sales recorded during the year actually occurred
  > Occurrence of recorded sales is tested with substantive procedures, such as vouching a sample of recorded sales to shipping documents. One transaction says little about the whole class.
- Whether the year-end receivables are stated at the right amount
  > Valuation of receivables is addressed with substantive procedures, such as reviewing the aging and subsequent collections, not by following one sale through the process.

A walkthrough follows a transaction from initiation to the financial statements, using the entity's documents and systems, to confirm the auditor's understanding of the process and to evaluate the design and implementation of the controls along the way. Evaluating design and implementation is required on every audit; testing operating effectiveness is a separate step that needs evidence across the period.

</MultipleChoice>

---

## Sources of Information and Documentation {/* #sources-of-information-and-documentation */}

The understanding comes from many sources: inquiries of management, accounting staff, internal audit, and legal counsel; prior-year audit documentation; board minutes, budgets, and strategic plans; industry publications and AICPA audit guides; regulatory filings; credit reports and economic data; and observation of operations. The engagement team's discussion of how the statements could be misstated (described in [Risk Assessment Procedures](./risk-assessment-procedures.md)) pulls these together.

The auditor documents the key elements of the understanding, the sources used, the identified and assessed risks at the financial statement and assertion levels, the significant risks, and the controls evaluated. That documentation becomes the basis for the audit strategy and plan.

**Example:** For Panda Industries, a music distributor, the auditor documents a highly competitive and fast-changing industry, complex royalty accounting for digital rights, a change in revenue recognition policy this year, and a small accounting department with limited segregation of duties. These findings lead the auditor to treat revenue recognition and royalty liabilities as significant risks.

<MultipleChoice id="MCQ-AUD-00212">

In gaining an understanding of Polar Inc., the auditor wants to learn which major transactions Polar's board of directors approved during the year, such as a planned acquisition and a new credit facility. Which of the following sources is most likely to provide that information?

- [o] Minutes of the board's meetings during the year
  > Board minutes record the matters the board discussed and approved, including major transactions such as acquisitions and financing.
- Credit reports on Polar's largest customers
  > Credit reports describe the creditworthiness of customers. They say nothing about what Polar's board approved.
- AICPA audit and accounting guides for the industry
  > Industry guides describe accounting and auditing practices in an industry, not the decisions of a particular entity's board.
- The prior-year audit documentation for Polar
  > Last year's documentation records what the auditor learned last year. It cannot show what the board approved this year.

The understanding comes from many sources: inquiries of management and others, prior-year audit documentation, board minutes, budgets and strategic plans, industry publications and AICPA guides, regulatory filings, credit reports and economic data, and observation. Each answers a different question. Board minutes are the primary record of what the board discussed and approved, so they are the place to look for major transactions it authorized during the year.

</MultipleChoice>

### Information From Prior Audits and Other Engagements {/* #information-from-prior-audits-and-other-engagements */}

<Picture name="notes" />

On a recurring audit, much of what the auditor knows about the client comes from earlier work: prior-year audit documentation, the results of last year's procedures, the misstatements found and whether they were corrected, and the firm's own client continuance procedures. AICPA auditing standards let the auditor draw on this information, with three requirements:

- The auditor considers whether information obtained in the firm's **acceptance or continuance** procedures is relevant to identifying and assessing risks.
- If the engagement partner has performed **other engagements** for the entity, such as a tax engagement, the partner considers whether information from that work is relevant.
- When the auditor intends to use information from **previous audits** and its previous experience with the entity, it evaluates whether that information **remains relevant and reliable** as audit evidence for the current audit.

The last requirement is the one candidates miss. Last year's narrative of the purchasing process is a good starting point, but it is evidence about this year only if the process has not changed, and systems, people, and controls do change. The auditor usually confirms that with inquiry combined with other procedures, such as a walkthrough.

**Example:** Last year's documentation for Kodiak Corp. describes a manual payroll process with a supervisor's review of time cards. In its continuance procedures, the firm learned that Kodiak moved payroll to an outside service in March of this year. Last year's understanding no longer describes how payroll works, so the auditor updates it for the new process, including the controls at the service organization and Kodiak's own controls over the data it sends.

<MultipleChoice id="MCQ-AUD-00213">

Honeycomb & Hollow LLP is beginning its third audit of Polar Inc., a nonissuer. Last year's documentation includes a detailed narrative of Polar's sales process and the conclusion that its sales controls were suitably designed and implemented. Polar's controller says nothing in the sales process has changed. How may the auditor use last year's understanding of the sales process?

- Carry it forward unchanged, since the controller says nothing changed
  > Inquiry alone does not show that last year's understanding still holds. The auditor must evaluate whether it remains relevant and reliable, usually with inquiry combined with other procedures, such as a walkthrough.
- [o] Use it after evaluating whether it remains relevant and reliable
  > AICPA auditing standards allow the auditor to use information from previous audits once it has evaluated whether that information remains relevant and reliable as audit evidence for the current audit.
- Set it aside, since evidence from a prior audit can never be used
  > Information from previous audits can be used. It is a good starting point, as long as the auditor evaluates whether it is still relevant and reliable.
- Use it only if the sales controls are tested for operating effectiveness
  > Testing operating effectiveness is a separate step, required only if the auditor plans to rely on the controls. It is not a condition for using last year's understanding.

On a recurring audit, the auditor may use information from previous audits and its previous experience with the entity, but AICPA auditing standards require it first to evaluate whether that information remains relevant and reliable for the current audit. A controller's statement that nothing changed is a start, but the auditor usually confirms it with other procedures, such as a walkthrough of the current year's process. The auditor also considers information from the firm's continuance procedures and from any other engagements the engagement partner has performed for Polar.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| **Purpose** | The basis for identifying and assessing risks and designing responses |
| **External factors** | Industry, regulation, economy, technology, supply chain, environment |
| **Economic concepts** | Supply and demand, elasticity, marginal revenue equals marginal cost, business cycle phases, leading, coincident, and lagging indicators |
| **Internal factors** | Operations, ownership and governance, investments and financing, accounting policies, strategies, technology and AI |
| **Performance measures** | Show where the pressure is, and which way it pushes; an odd result is a question to ask and then to test |
| **Accounting policies and estimates** | Appropriate, consistent, disclosed, and supported; choices that all lean one way may indicate management bias |
| **SOX governance** | Audit committee (301), civil certifications (302), executive loans (402), internal control reporting (404), code of ethics (406), financial expert (407), whistleblower protection (806), criminal certifications (906) |
| **Internal control** | Understand all components, including entity-level controls; evaluate design and implementation of identified controls and the related ITGCs |
| **Business processes and walkthroughs** | Follow one transaction from initiation to reporting to confirm the understanding and evaluate the controls; see [Business Processes and Walkthroughs](../internal-control/business-processes-and-walkthroughs.md) |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-AUD-00214">

Bear Co. is preparing a production budget that the auditor will use in evaluating Bear's going concern forecast. Bear's analysis shows the marginal revenue and marginal cost of the last unit produced at four levels of annual output:

| Units produced | Marginal revenue | Marginal cost |
|---:|---:|---:|
| 8,000 | \$40 | \$26 |
| 10,000 | 34 | 22 |
| 12,000 | 28 | 28 |
| 14,000 | 0 | 36 |

Bear's fixed costs are \$200,000 a year. Management has budgeted 14,000 units because total revenue is highest at that level. At what level of output would Bear maximize its profit?

- 8,000 units
  > This is where marginal revenue exceeds marginal cost by the most. Each unit beyond it still adds more revenue than cost, so stopping here leaves profit unearned.
- 10,000 units
  > This is where marginal cost is lowest. Marginal revenue still exceeds marginal cost at this level, so producing more adds profit.
- [o] 12,000 units
  > Profit is maximized where marginal revenue equals marginal cost. At 12,000 units both are \$28.
- 14,000 units
  > This maximizes total revenue, not profit. Units beyond 12,000 cost more to make than they bring in, so they reduce profit.

A firm maximizes profit by producing up to the point where marginal revenue equals marginal cost. Below that point, each additional unit adds more revenue than cost; beyond it, each unit adds more cost than revenue. Marginal revenue and marginal cost are both \$28 at 12,000 units. Management's plan to maximize revenue would overproduce, and the auditor should question a forecast built on it. Fixed costs do not change with output, so they do not affect the profit-maximizing level.

```drawing
id: FIG-AUD-01116
# Past 12,000 units, each unit costs more than it brings in
text: Two lines against units produced. Marginal revenue falls from $40 at 8,000 units to $28 at 12,000 and $0 at 14,000. Marginal cost goes from $26 to $22, then up to $28 and $36. They cross at 12,000 units, where profit is highest.
chart h=460 x=8..14 y=0..40:10 $ xt="8 8, 10 10, 12 12, 14 14"
- line green 8,40 10,34 12,28 14,0 ;; Marginal revenue
- line gray 8,26 10,22 12,28 14,36 ;; Marginal cost
- dot dark 12,28 at=11.4,34 ;; Most profit
small Units produced, in thousands.
[phone]
chart h=460 x=8..14 y=0..40:10 $ xt="8 8, 10 10, 12 12, 14 14"
- line green 8,40 10,34 12,28 14,0 ;; Revenue
- line gray 8,26 10,22 12,28 14,36 ;; Cost
- dot dark 12,28
small Of the last unit. Units produced, in thousands.
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00215">

Kodiak Corp. is an issuer. During Year 2, its board approved a personal loan from Kodiak to its chief financial officer to help him buy a house. Kodiak is not a bank or other lender, and the loan carries a market rate of interest. Which of the following provisions of the Sarbanes-Oxley Act of 2002 does the loan most directly violate?

- Section 302, on officers' certifications
  > Section 302 requires the CEO and CFO to certify each annual and quarterly report. It does not address loans.
- [o] Section 402, on loans to executives
  > Section 402 generally prohibits an issuer from making personal loans to its directors and executive officers. A market rate of interest does not make the loan acceptable.
- Section 404, on internal control reports
  > Section 404 requires management's report on internal control over financial reporting and, for larger public companies, the auditor's attestation. It does not address loans.
- Section 406, on codes of ethics
  > Section 406 requires disclosure of whether the company has a code of ethics for its senior financial officers. It does not itself prohibit loans.

Section 402 of the Sarbanes-Oxley Act generally prohibits issuers from making personal loans to directors and executive officers. Its narrow exceptions, such as consumer credit that an issuer extends in the ordinary course of its business on the terms it offers the public, do not apply to Kodiak, and the market rate of interest does not matter. The other provisions cover the officers' certifications (302), reporting on internal control (404), and the code of ethics disclosure (406).

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00216">

In testing goodwill for impairment, Grizzly Inc. discounted a reporting unit's cash flows at last year's 8% rate, although yields on bonds of similar risk had risen about 3 percentage points. Which risk of material misstatement does this most directly raise?

- [o] Impairment understated, because the discount rate is too low
  > Rising bond yields raise the return investors require, so the discount rate should rise. A rate that is too low overstates the present value of the cash flows and the unit's fair value, which can hide or reduce an impairment.
- Impairment overstated, because the discount rate is too low
  > This gets the direction wrong. A lower discount rate produces a higher present value and a higher fair value, which reduces the impairment rather than increasing it.
- Interest expense understated on Grizzly's fixed-rate debt
  > Interest on fixed-rate debt does not change when market yields rise. The rising yields matter here because they affect the discount rate in the impairment model.
- No added risk, because the discount rate is management's choice
  > Significant estimates must rest on supportable assumptions. A discount rate that ignores a 3-point rise in market yields is not supportable.

Two parts of the understanding combine here. Bond yields are an economic indicator, and rising yields raise the discount rates used in impairment tests and fair value models. Among accounting policies, the auditor considers whether significant estimates rest on supportable assumptions. Keeping last year's 8% rate after yields rose about 3 points overstates the present value of the reporting unit's cash flows, and so its fair value, which may understate or hide a goodwill impairment.

```drawing
id: FIG-AUD-01117
# An old rate can hide an impairment
text: A table. Discount rate, At last year's rate: 8%; At today's yields: About 11%. Value of the cash flows, At last year's rate: Too high; At today's yields: Lower. Impairment, At last year's rate: Hidden or too small; At today's yields: In full.
table | At last year's rate | At today's yields
- Discount rate | 8% | About 11%
- Value of the cash flows | Too high | Lower
- Impairment | __Hidden or too small__ | In full
```

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00217">

The auditor of Bear Co. needs to evaluate the design of the three-way match that Bear performs before paying vendor invoices and to determine whether the match has been implemented. Bear's written policy has required the match for many years. Which of the following procedures would best accomplish both?

- An inquiry of the accounts payable clerk who performs the match
  > Inquiry alone is not enough to evaluate design and determine implementation. The auditor must also observe, inspect, or follow a transaction through the process.
- A reading of Bear's written policy that requires the match
  > A written policy describes how the control is supposed to work, which bears on design. It does not show that the control is actually in use.
- A review of last year's documentation of the match
  > Last year's documentation can be a starting point, but the auditor must evaluate whether it remains relevant and reliable this year. It does not show that the control is in place now.
- [o] A walkthrough of one payment and its documents
  > Following one payment through the process with Bear's own documents lets the auditor evaluate the match's design and see that it is actually performed.

For each identified control, the auditor evaluates its design and determines whether it has been implemented, which takes more than inquiry. A walkthrough follows a transaction from initiation to the ledger using the entity's own documents and systems, so it shows both how the control is designed and that it is in use. A written policy speaks only to design, and last year's documentation must first be evaluated to see whether it remains relevant and reliable.

</MultipleChoice>

<MultipleChoice id="MCQ-AUD-00218">

Polar Inc.'s board minutes show approval in December, Year 2, of a plan to close a plant in March, Year 3, and sell its equipment, carried at \$4,000,000, for scrap. Which risk of material misstatement does this most directly raise for Year 2?

- [o] Equipment overstated, because an impairment is unrecorded
  > Expecting to dispose of an asset well before the end of its useful life is an indicator that its carrying amount may not be recoverable. Equipment carried at \$4,000,000 and headed for scrap is likely impaired.
- Equipment understated, because depreciation has been too high
  > This gets the direction wrong. A plan to scrap the equipment early shortens its useful life and points to an impairment; nothing suggests past depreciation was excessive.
- No risk for Year 2, since the plant does not close until Year 3
  > The plan was approved in Year 2, and the conditions that point to impairment existed at December 31, Year 2. The closing date does not postpone the risk.
- Revenue overstated, since the plant's sales will stop next year
  > Sales the plant made in Year 2 really occurred. Lower future sales are a business risk, not a misstatement of Year 2 revenue.

Board minutes are the primary record of what the board approved, and they can reveal plans that management has not mentioned. An approved plan to close a plant and scrap its equipment is a strategic decision with an immediate effect on the statements: disposing of assets well before the end of their useful lives is an indicator that their carrying amount may not be recoverable, so the equipment must be tested for impairment at December 31, Year 2. The closing date in Year 3 does not defer the risk.

```drawing
id: FIG-AUD-01118
# The plan existed at year-end, and so did the loss in value
text: A timeline. December: Board approves the plan. December 31: Test for impairment. March: Plant closes.
timeline 0..4 pad=0
- year gray 0..1.5 Year 2
- year gray 1.5..4 Year 3
- 0.8 w=330 December ;; Board approves the plan
- 1.45 ^ w=330 December 31 ;; __Test for impairment__
- 3.2 w=330 March ;; Plant closes
```

</MultipleChoice>
