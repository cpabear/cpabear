---
uid: bar-risk-management
description: "Risk concepts, the COSO ERM framework, ESG risk, hedging financial risks, and SWOT analysis. Free BAR chapter with practice questions."
---

# Risk Management

<Picture name="erm-climate-umbrella" />

Every strategy carries risk. A new product may not sell, a key supplier may fail, interest rates may jump, or a customer may never pay. **Risk management** is the discipline of identifying such events, judging how likely and how serious they are, and deciding what to do about them. The goal is not to eliminate risk, which would mean doing nothing, but to keep it within limits the organization has chosen so it can pursue its strategy with confidence.

The BAR section tests the COSO Enterprise Risk Management (ERM) framework, including its application to environmental, social, and governance (ESG) risks, along with practical tools: strategies for mitigating financial risks, SWOT analysis, and the effect of a proposed transaction on key performance measures. This chapter covers them in that order. The blueprint also lists strategies for managing working capital with these topics; a short section here introduces them, and [Working Capital Management](./working-capital-management.md) and [Managing Receivables, Inventory, and Payables](./managing-receivables-inventory-and-payables.md) cover them in full.

---

## Basic Risk Concepts {/* #basic-risk-concepts */}

<Picture name="signpost" />

COSO defines **risk** as the possibility that events will occur and affect the achievement of strategy and business objectives. That effect can be negative or positive: the same uncertainty that creates a threat can also create an opportunity. Managing risk follows a continuous cycle:

```mermaid
graph LR
    A["Identify<br/>risks"] --> B["Assess likelihood<br/>and impact"]
    B --> C["Select<br/>responses"]
    C --> D["Monitor<br/>and report"]
    D --> A
```

A few terms recur throughout the framework:

| Concept | Definition |
|---|---|
| **Inherent risk** | The risk before management takes any action to change its likelihood or impact |
| **Residual risk** | The risk that remains after management's response |
| **Risk capacity** | The maximum amount of risk the entity is able to absorb in pursuing its strategy |
| **Risk appetite** | The types and amount of risk, on a broad level, the entity is willing to accept in pursuit of value |
| **Tolerance** | The acceptable range of variation in performance around a specific business objective |

Risk appetite and tolerance work at different levels. The board sets the **risk appetite** as a broad statement about the entity as a whole. Management translates it into **tolerances**: specific, measurable limits for individual objectives.

**Example (Bear Co.):** Bear Co.'s board adopts this risk appetite statement: "We accept moderate financial risk to pursue organic revenue growth of 8% to 12% a year." The CFO sets a tolerance for currency exposure: "Receivables denominated in foreign currencies shall not exceed 15% of total receivables."

<MultipleChoice id="MCQ-BAR-00329">

Kodiak Partners' board states, "We accept moderate risk in pursuit of steady revenue growth." Its CFO then sets a limit: "Variable-rate borrowing shall not exceed 30% of total debt." Kodiak could absorb a loss of up to \$40,000,000. Under the COSO Enterprise Risk Management framework, the CFO's limit is an example of which of the following?

- [o] Tolerance
  > The limit is a specific, measurable range for one objective, set by management to put the board's broad appetite into practice. That is a tolerance.
- Risk appetite
  > The risk appetite is the board's broad statement about the types and amount of risk the entity as a whole will accept. The CFO's limit translates that statement into a measure for one area.
- Risk capacity
  > Risk capacity is the most risk the entity is able to absorb in pursuing its strategy, here a \$40,000,000 loss. The CFO's limit is a chosen limit well inside that capacity.
- Inherent risk
  > Inherent risk is the risk before management takes any action to change its likelihood or impact. It describes an exposure, not a limit that management sets.

The framework sets limits at two levels. The board sets the risk appetite, a broad statement about the entity as a whole: here, moderate risk in pursuit of revenue growth. Management translates the appetite into tolerances, specific and measurable limits on variation around individual objectives, such as the 30% cap on variable-rate debt. Risk capacity, the \$40,000,000 loss Kodiak could absorb, is the outer boundary that both must stay within.

</MultipleChoice>

---

## The COSO ERM Framework (2017) {/* #the-coso-erm-framework-2017 */}

<Picture name="telescope" />

The Committee of Sponsoring Organizations of the Treadway Commission (COSO) published *Enterprise Risk Management: Integrating with Strategy and Performance* in 2017. Its central message is in the title. Risk is managed as part of setting and carrying out strategy, not as a separate compliance exercise. The framework's purpose is to help an organization create, preserve, and realize value by considering risk when it chooses a strategy and when it measures performance. COSO accordingly defines ERM as "the culture, capabilities, and practices, integrated with strategy-setting and its performance, that organizations rely on to manage risk in creating, preserving, and realizing value." ERM is not a department or a checklist; it is how the whole organization makes decisions. (COSO's separate *Internal Control* framework addresses the narrower subject of internal control over operations, reporting, and compliance.)

COSO lists the benefits an organization can expect: a wider range of opportunities, risks identified and managed entity-wide, more positive outcomes with fewer negative surprises, less variability in performance, better deployment of resources, and greater resilience (the ability to anticipate and respond to change).

<MultipleChoice id="MCQ-BAR-00330">

Polar Inc.'s board asks its new chief risk officer to describe enterprise risk management (ERM) as COSO's framework *Enterprise Risk Management: Integrating with Strategy and Performance* defines it. Which of the following descriptions should the chief risk officer give?

- A compliance function that checks business plans after they are adopted
  > COSO says ERM is not a department or a checklist. Risk is considered when the strategy is chosen and as it is carried out, not reviewed afterward.
- [o] Practices integrated with strategy and performance to create value
  > COSO defines ERM as the culture, capabilities, and practices, integrated with strategy-setting and its performance, that organizations rely on to manage risk in creating, preserving, and realizing value.
- A system of internal control over operations, reporting, and compliance
  > This is the subject of COSO's separate *Internal Control* framework, which addresses a narrower subject than ERM.
- A process for removing the risks that threaten the entity's objectives
  > The aim is to keep risk within limits the entity has chosen, not to remove it, which would mean doing nothing. COSO's definition of risk also includes positive effects.

The framework's central message is in its title: risk is managed as part of setting and carrying out strategy, not as a separate compliance exercise. ERM is how the whole organization makes decisions, and its purpose is to help the entity create, preserve, and realize value. COSO's *Internal Control* framework covers the narrower subject of internal control, and no framework aims to eliminate risk, since every strategy carries some.

</MultipleChoice>

### Five Components and Twenty Principles {/* #five-components-and-twenty-principles */}

The framework has five interrelated components, supported by 20 principles. You do not need to memorize the principles word for word, but you should know which component each group belongs to.

| Component | Focus | Principles |
|---|---|---|
| **Governance and Culture** | Who is responsible for risk, and what values guide decisions | 1-5: board risk oversight, operating structures, desired culture, commitment to core values, attracting, developing, and retaining capable individuals |
| **Strategy and Objective-Setting** | How much risk the entity is willing to take | 6-9: analyzing business context, defining risk appetite, evaluating alternative strategies, formulating business objectives |
| **Performance** | What could go wrong, or right, and what to do about it | 10-14: identifying risk, assessing severity, prioritizing risks, implementing risk responses, developing a portfolio view |
| **Review and Revision** | Whether the approach is still working | 15-17: assessing substantial change, reviewing risk and performance, pursuing improvement in ERM |
| **Information, Communication, and Reporting** | Whether the right people get the right risk information | 18-20: leveraging information and technology, communicating risk information, reporting on risk, culture, and performance |

<MultipleChoice id="MCQ-BAR-00331">

Panda Industries' board forms a risk committee to oversee enterprise risk management, and management adopts a code of conduct that states the company's core values and the behavior it expects from employees. Under the COSO ERM framework, to which of the following components do these actions belong?

- [o] Governance and Culture
  > Board risk oversight, the desired culture, and commitment to core values are principles 1, 3, and 4, all part of Governance and Culture.
- Strategy and Objective-Setting
  > This component analyzes the business context, defines risk appetite, and formulates business objectives. Board oversight and core values set the tone for all of that from Governance and Culture.
- Performance
  > This component identifies, assesses, prioritizes, and responds to specific risks. Forming an oversight committee and stating values do not assess any risk.
- Information, Communication, and Reporting
  > A code of conduct must be communicated, but stating core values is a Governance and Culture principle. This component covers information systems, communicating risk information, and reporting on risk.

The framework's five components are supported by 20 principles. Governance and Culture (principles 1-5) covers board risk oversight, operating structures, the desired culture, commitment to core values, and attracting, developing, and retaining capable individuals. Panda's risk committee is board oversight, and its code of conduct states its core values and desired behavior, so both belong to this component.

</MultipleChoice>

### Identifying and Assessing Risks {/* #identifying-and-assessing-risks */}

<Picture name="insurance" />

Within the Performance component, management first identifies the events that could affect its objectives, using techniques such as brainstorming, scenario analysis, process flow analysis, and industry benchmarking. It then assesses each risk's severity on two dimensions: **likelihood** (how probable the event is) and **impact** (how much it would matter). A **heat map** plots the two to show where attention is needed most:

| | Low Impact | Medium Impact | High Impact |
|---|---|---|---|
| **High Likelihood** | Monitor | Significant | Critical |
| **Medium Likelihood** | Low | Monitor | Significant |
| **Low Likelihood** | Low | Low | Monitor |

The framework also asks for a **portfolio view**: looking at risks together, because several moderate risks that move together can add up to more than the entity's appetite.

<MultipleChoice id="MCQ-BAR-00332">

Grizzly Industries' risk team rates the likelihood and the impact of each risk as low, medium, or high and plots them on a heat map to set priorities. Which of the following risks should the team rate as the most severe?

- A strike at a supplier, rated high likelihood and low impact
  > A likely event that would matter little is worth monitoring, but likelihood is only one of the two dimensions. Its low impact keeps its severity low.
- A flood at the main plant, rated low likelihood and high impact
  > A high impact alone does not make a risk the most severe. Its low likelihood puts it in the same band as the supplier strike.
- [o] A product recall, rated medium likelihood and high impact
  > This risk is at least medium on both dimensions and high on one, which places it in the significant band of the heat map, above the other three.
- A departure of key staff, rated medium likelihood and medium impact
  > This risk is in the middle on both dimensions. The product recall is just as likely and would matter more, so it is more severe.

COSO assesses a risk's severity on two dimensions, likelihood and impact, and a heat map combines them. A risk that is high on one dimension and low on the other, like the strike and the flood, falls in the monitor band, as does a risk that is medium on both. Medium likelihood with high impact is significant, so the product recall needs attention first. Only a risk that is high on both dimensions would rank as critical.

</MultipleChoice>

#### Prioritizing Risks {/* #prioritizing-risks */}

Severity shows how large a risk is, but it does not settle which risk to deal with first. Two risks can land in the same cell of the heat map and still deserve different attention. COSO's principle 12 asks the organization to prioritize risks using criteria it agrees on in advance, and the framework suggests five:

| Criterion | What it considers |
|---|---|
| **Adaptability** | The entity's capacity to adapt and respond to the risk |
| **Complexity** | The scope and nature of the risk to the entity's success |
| **Velocity** | The speed at which the risk affects the entity |
| **Persistence** | How long the risk affects the entity |
| **Recovery** | The entity's capacity to return to tolerance |

<Picture name="bank-umbrella" />

Velocity and persistence are both about time: how fast the effect arrives and how long it lasts. Recovery is different. It asks whether the entity can get back within tolerance at all, and COSO counts the time that takes as part of persistence, not recovery.

**Example (Panda Industries):** Panda's heat map rates two risks as significant: a gradual shift in customer taste toward lighter tents, and a ransomware attack on its order system. The attack would stop orders within hours, so its velocity is high, and Panda would have no time to react once it began. The shift in taste would build over several years, giving Panda time to adapt its product line. Panda ranks the attack first and funds its response, offline backups and staff training, before it commissions new tent designs. The ranked list then guides the choice of responses, the next step in the Performance component.

<MultipleChoice id="MCQ-BAR-00333">

Grizzly Industries rates a plant fire and a supplier strike as equally likely. Either would halt production at once and cost about the same in the first month, and after either Grizzly could shift work to a second plant and later return to normal output. The fire's effect would last a year and the strike's a few weeks. Which COSO prioritization criterion best explains why Grizzly ranks the fire first?

- Velocity
  > Velocity is the speed at which a risk affects the entity. Both events would halt production at once, so velocity does not separate them.
- [o] Persistence
  > Persistence is how long a risk affects the entity. The fire's effect would last a year and the strike's a few weeks, which is the only real difference between them.
- Recovery
  > Recovery is the entity's capacity to return to tolerance at all. Grizzly could recover from either event, and COSO counts the time recovery takes as part of persistence.
- Adaptability
  > Adaptability is the entity's capacity to adapt and respond to a risk. Grizzly would respond to either event the same way, by shifting work to its second plant.

COSO's principle 12 prioritizes risks using agreed criteria: adaptability, complexity, velocity, persistence, and recovery. The facts make Grizzly's two risks equal in likelihood, first-month cost, speed of onset, the response available, and Grizzly's ability to recover. They differ only in how long the effect lasts, a year against a few weeks, which is persistence.

</MultipleChoice>

### Risk Responses {/* #risk-responses */}

For each significant risk, management chooses a response. COSO 2017 lists five:

| Response | Description | Example |
|---|---|---|
| **Accept** | Take no action, because the risk is within appetite | Bear Co. accepts minor price swings on office supplies |
| **Avoid** | Exit the activity that creates the risk | Bear Co. leaves an unprofitable foreign market rather than carry its currency risk |
| **Pursue** | Accept more risk to achieve better performance | Polar Inc. expands aggressively into a fast-growing market, judging that the added risk is within its appetite |
| **Reduce** | Act to lower the likelihood or impact | Polar Inc. strengthens its controls over cash disbursements to reduce fraud risk |
| **Share** | Transfer part of the risk to another party | Kodiak Partners buys property insurance to cover catastrophic loss |

Sharing usually means insurance, hedging, or outsourcing. The risk does not disappear; a counterparty bears it in exchange for a premium or fee.

<MultipleChoice id="MCQ-BAR-00334">

Kodiak Partners must pay a Canadian supplier 5,000,000 Canadian dollars in six months. To stay within its CFO's tolerance for currency exposure, it enters into a forward contract with its bank to buy the Canadian dollars at a fixed rate. Under the COSO Enterprise Risk Management framework, which of the following risk responses has Kodiak chosen?

- Accept
  > Accepting means taking no action because the risk is already within appetite. Kodiak acted because the exposure exceeded its tolerance.
- Avoid
  > Avoiding means exiting the activity that creates the risk, for example by buying from a domestic supplier instead. Kodiak kept the Canadian purchase and its exposure to the Canadian dollar.
- Reduce
  > Reducing means acting to lower a risk's likelihood or impact, often inside the entity, such as by strengthening controls or adding suppliers. COSO classifies hedging, which moves the risk to another party, as sharing.
- [o] Share
  > The forward contract transfers the currency risk to the bank, which takes the other side of the exchange. COSO lists hedging, along with insurance and outsourcing, as ways to share a risk.

COSO's ERM framework names five risk responses: accept, avoid, pursue, reduce, and share. Kodiak keeps the purchase but passes the effect of currency movements to a counterparty, which is sharing. The risk does not disappear: the bank bears it, and Kodiak gives up any gain if the Canadian dollar falls. What remains is the residual risk, which the hedge brings back within Kodiak's tolerance.

</MultipleChoice>

#### Weighing the Costs and Benefits of a Response {/* #weighing-the-costs-and-benefits-of-a-response */}

<Picture name="umbrella-bench" />

Every response has a cost. COSO lists the factors management weighs when it selects a response, among them the risk's severity, the entity's risk appetite, and the response's costs and benefits, which should be in proportion to the severity of the risk. The aim is a residual risk within the entity's appetite, at a sensible cost. A first way to compare responses in numbers is the **expected loss**: likelihood × impact. Add each response's annual cost to the expected loss that remains after it, and compare the total with the expected loss of accepting the risk.

**Example (Bear Co.):** Bear estimates a 10% chance each year that a data breach will cost it \$2,000,000, an expected loss of \$200,000. Security upgrades costing \$70,000 a year would cut the likelihood to 4%. Cyber insurance would cost \$230,000 a year and pay any loss above a \$100,000 deductible.

| Response | Annual cost | Expected loss retained | Total expected cost | Largest possible loss |
|---|---:|---:|---:|---:|
| Accept | \$0 | \$200,000 | \$200,000 | \$2,000,000 |
| Reduce (upgrades) | 70,000 | 80,000 | 150,000 | 2,000,000 |
| Share (insurance) | 230,000 | 10,000 | 240,000 | 100,000 |

The upgrades have the lowest expected cost. The insurance costs more than accepting the risk, which is normal: the premium must cover the insurer's expected payouts, \$190,000 here (10% × \$1,900,000), plus its own costs and profit. But expected cost is not the whole test. After the upgrades, Bear still faces a 4% chance of a \$2,000,000 loss. If its tolerance for any single loss is \$500,000, only a response that caps the loss, such as the insurance, brings the residual risk within it. In practice Bear might combine the two, since an insurer charges less to cover a company with stronger security.

```drawing
# Lowest expected cost still leaves Bear outside its tolerance
text: Bear Co.'s three risk responses compared on annual expected cost and worst-case loss. Accept costs $200,000 expected ($0 outlay plus $200,000 expected loss) with a $2,000,000 max loss. Reduce (security upgrades) has the lowest expected cost at $150,000 ($70,000 outlay plus $80,000 expected loss) but still leaves a $2,000,000 max loss. Share (cyber insurance) costs $240,000 expected ($230,000 premium plus $10,000 expected deductible) and is the only choice that caps the worst-case loss at $100,000, inside Bear's $500,000 tolerance.
[left 52]
stack max=260000 Accept: $200,000 expected
- dark 200000 $200k ;; Expected loss
stack max=260000 Reduce (upgrades): $150,000 expected
- gray 70000 $70k ;; Annual cost
- dark 80000 $80k ;; Retained loss
stack max=260000 Share (insurance): $240,000 expected
- gray 230000 $230k ;; Premium
- green 10000
small Insurance retained expected loss is $10,000 (10% of the $100,000 deductible)
[right]
columns h=370 $
- dark Accept // max loss | 2000000
- dark Reduce // max loss | 2000000
- green Share // max loss | 100000
small Tolerance cap: $500,000 per event (only Share stays inside)
[phone]
stack max=260000 Accept: $200k expected (max loss $2.0M)
- dark 200000 $200k ;; Retained loss
stack max=260000 Reduce: $150k expected (max loss $2.0M)
- gray 70000 $70k ;; Upgrades
- dark 80000 $80k ;; Retained
stack max=260000 Share: $240k expected (max loss $100k)
- gray 230000 $230k ;; Premium
- green 10000
small Only Share caps a single loss inside Bear's $500,000 tolerance
```

<MultipleChoice id="MCQ-BAR-00335">

Polar Inc. estimates a 5% chance each year that a flood at its main warehouse will cause a loss of \$4,000,000. Flood barriers would cost \$60,000 a year and cut the likelihood to 2%. The warehouse holds about \$6,000,000 of inventory, and Polar's risk capacity is \$40,000,000. Compared with accepting the risk, by how much would the barriers reduce Polar's total expected annual cost of the flood risk?

- [o] \$60,000
  > Accepting the risk has an expected cost of \$200,000 a year (5% × \$4,000,000). With the barriers, the expected loss falls to \$80,000, and adding their \$60,000 cost gives \$140,000.
- \$80,000
  > This is the expected loss that remains with the barriers, 2% × \$4,000,000. The saving compares the total expected cost with and without the barriers.
- \$120,000
  > This is the drop in the expected loss, from \$200,000 to \$80,000, but it leaves out the \$60,000 a year the barriers cost.
- \$140,000
  > This is the total expected cost with the barriers, their \$60,000 cost plus the \$80,000 expected loss that remains. The saving is its difference from the \$200,000 of accepting the risk.

The expected loss is likelihood × impact. Accepting the risk costs 5% × \$4,000,000 = \$200,000 a year on average. Reducing it with the barriers costs \$60,000 + 2% × \$4,000,000 = \$140,000, a saving of \$60,000, so the barriers pass the cost-benefit test. The inventory value and the risk capacity do not enter the calculation, though Polar should still check that a \$4,000,000 loss, still possible at 2%, is within its tolerance.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00336">

Kodiak Partners estimates a 10% chance each year of a product liability claim of \$3,000,000. Its management has set a tolerance that no single loss may exceed \$1,000,000. Kodiak is considering four responses:

| Response | Annual cost | Effect |
|---|---:|---|
| Accept the risk | \$0 | None |
| Quality program | 100,000 | Cuts the likelihood to 5% |
| Liability insurance | 340,000 | Pays any loss above a \$250,000 deductible |
| Drop the product line | 500,000 | Removes the risk; the cost is lost contribution margin |

Under the COSO ERM framework, which response should Kodiak choose?

- Accept the risk and absorb any claims
  > Accepting has an expected cost of \$300,000 a year (10% × \$3,000,000), but it leaves a possible \$3,000,000 loss, three times the tolerance.
- Reduce the risk with the quality program
  > This has the lowest expected cost, \$250,000 (\$100,000 plus 5% × \$3,000,000), but a \$3,000,000 claim is still possible, outside the \$1,000,000 tolerance.
- [o] Share the risk by buying the insurance
  > At an expected \$365,000 a year (\$340,000 plus 10% × \$250,000), it costs more than accepting, but it caps any loss at \$250,000, within tolerance, for less than dropping the line.
- Avoid the risk by dropping the product line
  > This also keeps every loss within tolerance, but it gives up \$500,000 a year, more than the insurance's expected cost of \$365,000.

| Response | Total expected cost | Largest possible loss |
|---|---:|---:|
| Accept | \$300,000 | \$3,000,000 |
| Reduce | 250,000 | 3,000,000 |
| Share | 365,000 | 250,000 |
| Avoid | 500,000 | 0 |

COSO weighs a response's costs and benefits, but the response must also bring the residual risk within the entity's appetite and tolerance. Only the insurance and dropping the line keep any single loss at or below \$1,000,000, and the insurance is the cheaper of the two. The quality program has the lowest expected cost, but it leaves a claim three times the tolerance possible.

</MultipleChoice>

---

## ESG Risk Management {/* #esg-risk-management */}

<Picture name="shield" />

In 2018, COSO and the World Business Council for Sustainable Development (WBCSD) issued *Enterprise Risk Management: Applying Enterprise Risk Management to Environmental, Social and Governance-related Risks*. Its message is that ESG risks belong in the same ERM process as every other risk, not in a separate silo.

| Category | Examples | Potential Impact |
|---|---|---|
| **Environmental** | Carbon emissions, water scarcity, waste, physical climate risks such as floods | Regulatory fines, asset impairment, supply chain disruption |
| **Social** | Labor practices, data privacy, community relations, workforce diversity | Litigation, reputational damage, loss of talent |
| **Governance** | Board independence, executive pay, anti-corruption policies, lobbying transparency | Shareholder activism, regulatory sanctions, loss of investor confidence |

The guidance walks each ESG risk through the five components:

1. **Governance and Culture.** The board takes on oversight of ESG risks and sets the tone for sustainable practices.
2. **Strategy and Objective-Setting.** Management builds ESG factors into the business context, the risk appetite, and strategic planning.
3. **Performance.** ESG risks are identified, assessed for severity, prioritized alongside other risks, and given responses, such as reducing emissions, diversifying the supply chain, or strengthening data privacy controls.
4. **Review and Revision.** ESG exposures are monitored against targets, such as emissions reduction goals, and the approach is revised as conditions and regulations change.
5. **Information, Communication, and Reporting.** ESG risk information is communicated inside the entity and reported to stakeholders, often using a recognized sustainability reporting framework.

ESG regulation keeps changing, so the exam focuses on applying the COSO framework, not on any one set of reporting rules. The SEC's climate disclosure rules adopted in 2024, for example, were stayed and never took effect, and in 2026 the SEC proposed rescinding them. They are not tested as requirements.

<MultipleChoice id="MCQ-BAR-00337">

Applying COSO's guidance on environmental, social, and governance (ESG) risks, Polar Inc. estimates how likely water shortages are at each bottling plant and how much they would cost, then ranks water risk against its other risks to decide which responses to fund first. To which component of the COSO ERM framework does this work belong?

- [o] Performance
  > Identifying risks, assessing their severity, prioritizing them, and choosing responses are principles 10-14 of the framework, all in the Performance component.
- Strategy and Objective-Setting
  > This component analyzes the business context, defines risk appetite, and evaluates alternative strategies. Assessing and ranking specific risks comes later, in Performance.
- Review and Revision
  > This component asks whether ERM is still working, for example by tracking emissions against targets and responding to substantial change. It does not assess individual risks.
- Governance and Culture
  > This component covers board oversight, operating structures, culture, and core values, which set the tone for ESG risk. The work described is management's assessment of a specific risk.

The COSO and WBCSD guidance on ESG-related risks applies the same five components to ESG risks as to any other. Estimating a risk's likelihood and impact (its severity), ranking it against other risks, and choosing responses fall under Performance (principles 10-14). Defining how much water risk Polar will accept would belong to Strategy and Objective-Setting, and checking later whether the responses worked would belong to Review and Revision.

</MultipleChoice>

---

## Mitigating Financial Risks {/* #mitigating-financial-risks */}

<Picture name="delivery-truck" />

Financial risks come from movements in market prices, interest rates, and exchange rates, and from the possibility of running short of cash. As with other risks, the aim is to bring exposure within the entity's appetite, not to remove it entirely.

### Market (Price) Risk {/* #market-price-risk */}

Market risk is the risk of loss from changes in market prices, such as commodity or equity prices. Derivatives are the usual hedge.

**Example (Grizzly Industries):** Grizzly Industries uses 50,000 barrels of crude oil a quarter. To protect against rising prices, it buys futures contracts at \$75 a barrel. If the spot price rises to \$85, the hedge saves \$10 a barrel, or \$500,000. If the price falls to \$70, Grizzly effectively pays \$5 a barrel more than the market price. Either way, it has locked in a cost of \$75.

<MultipleChoice id="MCQ-BAR-00338">

Panda Industries expects to buy 100,000 barrels of crude oil next quarter. To protect against rising prices, it buys futures contracts for 60,000 barrels at \$70 a barrel, on a day when the spot price is \$68. When Panda buys the oil, the spot price is \$80, and Panda settles the futures contracts at that price. What is Panda's net cost for the 100,000 barrels, after the gain or loss on the futures?

- \$7,000,000
  > This treats all 100,000 barrels as hedged at \$70. Only 60,000 barrels are covered, so the other 40,000 cost the \$80 spot price.
- [o] \$7,400,000
  > Panda pays \$8,000,000 at the spot price and gains \$600,000 on the futures (60,000 barrels × \$10), the same as paying \$70 for 60,000 barrels and \$80 for the rest.
- \$8,000,000
  > This is the cost at the spot price, without the \$600,000 gain on the futures that offsets the higher price.
- \$8,600,000
  > This treats the futures as a loss when prices rise. Panda agreed to buy at \$70, so a rise to \$80 makes the contracts worth \$10 a barrel to it.

Panda buys all 100,000 barrels at the \$80 spot price, \$8,000,000. Its futures contracts let it buy 60,000 barrels at \$70 when the market is at \$80, a gain of \$10 × 60,000 = \$600,000, so its net cost is \$7,400,000. Put another way, the hedged 60,000 barrels cost \$70 each (\$4,200,000) and the unhedged 40,000 cost \$80 each (\$3,200,000). The \$68 spot price on the day Panda bought the futures does not enter the calculation: the hedge locks in the futures price, not the spot price at that time.

</MultipleChoice>

### Interest Rate Risk {/* #interest-rate-risk */}

Interest rate risk is the risk that rate changes will raise borrowing costs (on variable-rate debt) or change the fair value of fixed-rate instruments.

| Strategy | Description | When It Fits |
|---|---|---|
| **Fixed-rate borrowing** | Locks in a known interest cost | Rates are expected to rise |
| **Variable-rate borrowing** | Interest cost moves with the market | Rates are expected to fall |
| **Interest rate swap** | Exchanges fixed payments for variable payments, or the reverse | To change existing exposure without refinancing |

**Example (Bear Co.):** Bear Co. has a \$10,000,000 variable-rate loan at SOFR + 2%. Worried about rising rates, it enters into a pay-fixed, receive-variable swap: it pays 5% fixed and receives SOFR. Whatever SOFR does, Bear's net cost is fixed at 7%:

| | SOFR at 3% | SOFR at 4% |
|---|---|---|
| Pay on loan (SOFR + 2%) | 5% | 6% |
| Receive on swap (SOFR) | (3%) | (4%) |
| Pay on swap (fixed) | 5% | 5% |
| **Net cost** | **7%** | **7%** |

The swap converts variable-rate debt into synthetic fixed-rate debt. The reverse swap, receiving fixed and paying variable, converts fixed-rate debt into synthetic variable-rate debt, which suits a borrower that expects rates to fall. Either way, add up every rate the borrower pays and subtract what it receives. Accounting for swaps as hedges is covered in [Derivatives and Hedge Accounting](../technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting.md).

```drawing
# The floating legs cancel, leaving a 7% fixed rate
text: Cash-flow diagram of Bear Co.'s synthetic fixed-rate debt. Bear pays SOFR plus 2% to the lender, receives SOFR from the swap counterparty, and pays 5% fixed to the swap counterparty. The SOFR payment and receipt cancel out, leaving a net fixed interest rate of 2% plus 5%, or 7%, regardless of whether SOFR is 3% or 4%.
svg h=320
<rect x="40" y="96" width="320" height="124" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="200" y="150" text-anchor="middle" font-weight="600">Lender</text>
<text x="200" y="192" text-anchor="middle" class="ax">Variable loan</text>
<rect x="660" y="96" width="360" height="124" rx="14" fill="var(--tint)" stroke="var(--green)" stroke-width="3" />
<text x="840" y="150" text-anchor="middle" font-weight="600">Bear Co.</text>
<text x="840" y="192" text-anchor="middle" class="g">Net cost: 7.0% fixed</text>
<rect x="1320" y="96" width="320" height="124" rx="14" fill="none" stroke="var(--text)" stroke-width="3" />
<text x="1480" y="150" text-anchor="middle" font-weight="600">Swap bank</text>
<text x="1480" y="192" text-anchor="middle" class="ax">Pay-fixed swap</text>
<path d="M645 158H375" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M393 145L373 158L393 171" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="510" y="138" text-anchor="middle" font-weight="500">SOFR + 2%</text>
<path d="M1305 130H1035" stroke="var(--green)" stroke-width="3.5" fill="none" />
<path d="M1053 117L1033 130L1053 143" stroke="var(--green)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="1170" y="110" text-anchor="middle" class="g">Receive SOFR</text>
<path d="M1035 186H1305" stroke="var(--text)" stroke-width="3.5" fill="none" />
<path d="M1287 173L1307 186L1287 199" stroke="var(--text)" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
<text x="1170" y="230" text-anchor="middle" font-weight="500">Pay 5% fixed</text>
<text x="840" y="294" text-anchor="middle" class="ax">(SOFR + 2%) - SOFR + 5% = 7% at every SOFR level</text>
[phone]
eq (~~SOFR~~ + 2%) | - ~~SOFR~~ | + 5% fixed | = **7.0% net fixed**
small SOFR paid on the loan cancels SOFR received on the swap, leaving 2% spread + 5% fixed
```

<MultipleChoice id="MCQ-BAR-00339">

Polar Inc. has \$6,000,000 of bonds outstanding that pay a fixed 7% a year. Expecting interest rates to fall, Polar enters into an interest rate swap on a \$6,000,000 notional amount under which it receives a fixed 6.25% and pays SOFR plus 0.75%, settled annually. SOFR averages 4% during the year. What is Polar's net interest cost for the year on the bonds and the swap together?

- \$45,000
  > This nets the 7% bond coupon against the 6.25% Polar receives on the swap but leaves out the variable payment Polar makes on the swap, SOFR plus 0.75%.
- \$285,000
  > This counts only the swap's variable payment of 4.75%. The 6.25% Polar receives does not fully cover the 7% coupon on its bonds, so 0.75% of the coupon remains a cost.
- [o] \$330,000
  > Polar pays 7% on the bonds and 4.75% on the swap and receives 6.25%, a net 5.50% of \$6,000,000.
- \$420,000
  > This is the bond interest alone. The swap's payments and receipts change Polar's net cost.

| Item | Rate |
|---|---:|
| Pay on the bonds (fixed) | 7.00% |
| Receive on the swap (fixed) | (6.25%) |
| Pay on the swap (SOFR + 0.75%) | 4.75% |
| Net cost | 5.50% |

The net cost is 5.50% × \$6,000,000 = \$330,000. Whatever SOFR does, Polar now pays SOFR plus 1.50%: the swap has turned its fixed-rate bonds into synthetic variable-rate debt. That helps while SOFR stays below 5.50% and costs Polar more than its 7% coupon if SOFR rises above that.

</MultipleChoice>

#### Interest Rate Caps and Collars {/* #interest-rate-caps-and-collars */}

<Picture name="forecast-hedge-shield" />

A swap fixes the borrower's rate, so the borrower gives up the benefit if rates fall. An **interest rate cap** is an option on a rate. The borrower pays a premium, and for each period in which the reference rate (here SOFR) is above the cap rate, the seller pays the borrower the difference times the notional amount. The borrower keeps the benefit of falling rates and has a ceiling on its cost. An **interest rate floor** is the mirror image: its holder is paid whenever the reference rate is below the floor rate. A borrower that buys a cap and sells a floor has a **collar**. The premium it receives for the floor pays for part or all of the cap (a zero-cost collar when the two premiums are equal), but the borrower gives up the benefit of rates below the floor, because it must pay the floor's buyer the shortfall.

**Example (Bear Co.):** Return to Bear's \$10,000,000 loan at SOFR + 2%. Instead of the swap, Bear could buy a one-year cap at 5% for a premium of \$60,000 (0.6%), or enter a zero-cost collar, buying the 5% cap and selling a 3% floor. Its all-in cost at three levels of SOFR:

| SOFR | Unhedged | Swap | Cap at 5% | Collar (3% to 5%) |
|---|---:|---:|---:|---:|
| 2% | 4.0% | 7.0% | 4.6% | 5.0% |
| 4% | 6.0% | 7.0% | 6.6% | 6.0% |
| 6% | 8.0% | 7.0% | 7.6% | 7.0% |

<Picture name="currency-option-floor" />

With SOFR at 6%, the cap pays Bear 1% (\$100,000), so Bear pays 8% on the loan, less 1%, plus the 0.6% premium: 7.6%. With SOFR at 2%, the cap pays nothing, but under the collar Bear must pay the floor's buyer 1% (3% - 2%), which brings its cost to 5%. The cap costs a premium and keeps all of the benefit of falling rates; the collar costs nothing up front and keeps the benefit only down to the floor. As with swaps, add every rate the borrower pays, including the premium, and subtract every rate it receives.

```drawing
# How a swap, cap, and collar shape Bear Co.'s borrowing rate
text: Line chart plotting Bear Co.'s all-in interest rate on its SOFR plus 2% loan as SOFR moves from 2% to 6%. Unhedged rises straight from 4.0% to 8.0%. The Swap stays flat at 7.0%. The 5% Cap (plus 0.6% premium) rises from 4.6% at 2% SOFR to 7.6% at 5% SOFR, then flattens at a 7.6% ceiling. The zero-cost Collar (3% floor, 5% cap) stays flat at 5.0% up to 3% SOFR, slopes up to 7.0% at 5% SOFR, and flattens at a 7.0% ceiling.
svg h=500
<path class="gr" d="M180 60H1260M180 140H1260M180 220H1260M180 300H1260M180 380H1260" />
<path d="M180 40V380H1260" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="155" y="72" text-anchor="end" class="ax">8%</text>
<text x="155" y="152" text-anchor="end" class="ax">7%</text>
<text x="155" y="232" text-anchor="end" class="ax">6%</text>
<text x="155" y="312" text-anchor="end" class="ax">5%</text>
<text x="155" y="392" text-anchor="end" class="ax">4%</text>
<text x="180" y="432" text-anchor="middle" class="ax">2%</text>
<text x="450" y="432" text-anchor="middle" class="ax">3%</text>
<text x="720" y="432" text-anchor="middle" class="ax">4%</text>
<text x="990" y="432" text-anchor="middle" class="ax">5%</text>
<text x="1260" y="432" text-anchor="middle" class="ax">6%</text>
<text x="720" y="480" text-anchor="middle" class="ax">SOFR reference rate</text>
<path d="M180 380L1260 60" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="12 10" fill="none" />
<path d="M180 140H1260" stroke="var(--text)" stroke-width="4" stroke-dasharray="6 8" fill="none" />
<path d="M180 332L990 92H1260" stroke="var(--text)" stroke-width="5.5" fill="none" stroke-linejoin="round" />
<path d="M180 300H450L990 140H1260" stroke="var(--green)" stroke-width="6.5" fill="none" stroke-linejoin="round" />
<circle cx="990" cy="92" r="9" fill="var(--text)" />
<circle cx="450" cy="300" r="9" fill="var(--green)" />
<circle cx="990" cy="140" r="9" fill="var(--green)" />
<text x="1284" y="64" class="ax">Unhedged (8.0%)</text>
<text x="1284" y="106" font-weight="500">5% Cap (7.6% max)</text>
<text x="1284" y="152" class="g">Collar (5% to 7%)</text>
<text x="1284" y="198" class="ax">Swap (7.0% flat)</text>
<text x="510" y="354" text-anchor="middle" class="g sm">Floor 5.0% (up to 3% SOFR)</text>
[phone]
svg h=480 w=820
<path class="gr" d="M96 60H776M96 140H776M96 220H776M96 300H776M96 380H776" />
<path d="M96 40V380H776" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="80" y="70" text-anchor="end" class="ax sm">8%</text>
<text x="80" y="150" text-anchor="end" class="ax sm">7%</text>
<text x="80" y="230" text-anchor="end" class="ax sm">6%</text>
<text x="80" y="310" text-anchor="end" class="ax sm">5%</text>
<text x="80" y="390" text-anchor="end" class="ax sm">4%</text>
<text x="96" y="424" text-anchor="middle" class="ax sm">2%</text>
<text x="266" y="424" text-anchor="middle" class="ax sm">3%</text>
<text x="436" y="424" text-anchor="middle" class="ax sm">4%</text>
<text x="606" y="424" text-anchor="middle" class="ax sm">5%</text>
<text x="776" y="424" text-anchor="middle" class="ax sm">6%</text>
<text x="436" y="468" text-anchor="middle" class="ax sm">SOFR rate</text>
<path d="M96 380L776 60" stroke="var(--quiet)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M96 140H776" stroke="var(--text)" stroke-width="3.5" stroke-dasharray="6 8" fill="none" />
<path d="M96 332L606 92H776" stroke="var(--text)" stroke-width="5" fill="none" stroke-linejoin="round" />
<path d="M96 300H266L606 140H776" stroke="var(--green)" stroke-width="6" fill="none" stroke-linejoin="round" />
<circle cx="606" cy="92" r="8" fill="var(--text)" />
<circle cx="266" cy="300" r="8" fill="var(--green)" />
<circle cx="606" cy="140" r="8" fill="var(--green)" />
<text x="580" y="76" text-anchor="end" class="sm" font-weight="500">Cap: 7.6% max</text>
<text x="770" y="294" text-anchor="end" class="g sm">Collar: 5% to 7%</text>
<text x="112" y="128" class="ax sm">Swap: 7% flat</text>
```

<MultipleChoice id="MCQ-BAR-00340">

Polar Inc. has an \$8,000,000 loan at SOFR plus 1.5%, with the rate reset and interest paid once a year. To limit its cost, Polar buys a one-year interest rate cap on an \$8,000,000 notional amount with a cap rate of 4.5%, paying a premium of \$40,000. SOFR is 4% when Polar buys the cap and turns out to be 6% for the year. What is Polar's net interest cost for the year, including the premium?

- \$480,000
  > This counts the cap's \$120,000 payment but leaves out the \$40,000 premium, which is part of the cost of the protection.
- [o] \$520,000
  > Polar pays 7.5% on the loan (\$600,000), receives 1.5% under the cap (\$120,000), and paid the \$40,000 premium, a net 6.5% of \$8,000,000.
- \$640,000
  > This adds the premium but leaves out the payment Polar receives. SOFR ends 1.5 percentage points above the cap rate, so the cap pays Polar \$120,000.
- \$760,000
  > This treats the cap payment as a cost to Polar. Polar bought the cap, so when SOFR rises above 4.5%, the seller pays Polar the difference.

| Item | Rate | Amount |
|---|---:|---:|
| Loan interest (6% + 1.5%) | 7.5% | \$600,000 |
| Received under the cap (6% - 4.5%) | (1.5%) | (120,000) |
| Premium | 0.5% | 40,000 |
| Net cost | 6.5% | \$520,000 |

However high SOFR goes, the cap holds Polar's cost at no more than 4.5% + 1.5% + 0.5% = 6.5%, and if SOFR had fallen, Polar would have paid less. The 4% SOFR on the day Polar bought the cap does not enter the calculation.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00341">

Grizzly Industries has a \$5,000,000 loan at SOFR plus 2.5%. To limit its interest cost, it enters into a zero-cost collar on a \$5,000,000 notional amount: it buys an interest rate cap at 5.5% and sells an interest rate floor at 3.5%, and the two premiums offset. Both settle once a year, along with the loan's interest. If SOFR averages 2.5% for the year, what is Grizzly's net interest cost?

- \$200,000
  > This treats Grizzly as receiving the floor payment. Grizzly sold the floor, so when SOFR falls below 3.5%, Grizzly pays the floor's buyer the difference.
- \$250,000
  > This is the interest on the loan alone, as if Grizzly held only the cap. The floor it sold obliges it to pay 1% when SOFR is 2.5%.
- [o] \$300,000
  > Grizzly pays 5% on the loan (\$250,000) and 1% under the floor it sold (\$50,000), a net 6% of \$5,000,000.
- \$400,000
  > This applies the cap rate plus the spread, 5.5% + 2.5% = 8%. The cap pays only when SOFR is above 5.5%; at 2.5%, the floor is the side that matters.

With SOFR at 2.5%, the loan costs 2.5% + 2.5% = 5%, or \$250,000. The cap pays nothing, and the floor Grizzly sold requires it to pay (3.5% - 2.5%) × \$5,000,000 = \$50,000. The net cost is \$300,000, or 6%, the floor rate plus the spread. The collar keeps Grizzly's cost between 6% and 8% whatever SOFR does, with no premium, but gives up the savings from SOFR below 3.5%.

</MultipleChoice>

### Currency Risk {/* #currency-risk */}

Currency risk arises when an entity has assets, liabilities, or expected cash flows in a foreign currency.

| Strategy | Description |
|---|---|
| **Forward contract** | Locks in an exchange rate for a future date, removing the uncertainty |
| **Currency option** | Gives the right, but not the obligation, to exchange at a set rate; protects against loss while keeping the upside, for a premium |
| **Natural hedge** | Matches revenues and expenses (or assets and liabilities) in the same foreign currency so they offset |

**Example (Polar Inc.):** Polar Inc. expects to receive €2,000,000 from a European customer in 90 days. The spot rate is \$1.10 per euro. Polar enters a 90-day forward contract at \$1.09, locking in proceeds of \$2,180,000 regardless of how the rate moves.

Suppose Polar instead buys an option to sell €2,000,000 at \$1.09 in 90 days, paying a premium of \$0.01 per euro, or \$20,000. If the euro falls to \$1.05, Polar exercises the option and receives \$2,180,000, or \$2,160,000 net of the premium. If the euro rises to \$1.15, Polar lets the option lapse and sells its euros at the market rate for \$2,300,000, or \$2,280,000 net. The option sets a floor under the proceeds while keeping the upside, and the premium is the price of that flexibility.

```drawing
# Forward locks $2.18M; the option sets a $2.16M floor and keeps the upside
text: Payoff chart for Polar Inc.'s 2,000,000 euro receivable across 90-day spot rates from $1.05 to $1.15 per euro. Unhedged proceeds rise straight from $2,100,000 at $1.05 to $2,300,000 at $1.15. The $1.09 forward contract stays flat at $2,180,000 at every rate. The $1.09 put option (net of the $20,000 premium) holds a flat floor at $2,160,000 from $1.05 to $1.09 (exercised), equals the forward at $1.10 ($2,180,000), and rises to $2,280,000 at $1.15 (lapsed, keeping $100,000 of upside over the forward).
svg h=540
<polygon points="700,272 1200,112 1200,272" fill="var(--tint)" opacity="0.65" />
<path class="gr" d="M200 80H1200M200 160H1200M200 240H1200M200 320H1200M200 400H1200" />
<path d="M600 80V400" stroke="var(--line)" stroke-width="2.5" stroke-dasharray="8 8" fill="none" />
<path d="M200 60V400H1200" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="176" y="92" text-anchor="end" class="ax">$2.30M</text>
<text x="176" y="172" text-anchor="end" class="ax">$2.25M</text>
<text x="176" y="252" text-anchor="end" class="ax">$2.20M</text>
<text x="176" y="332" text-anchor="end" class="ax">$2.15M</text>
<text x="176" y="412" text-anchor="end" class="ax">$2.10M</text>
<text x="200" y="446" text-anchor="middle" class="ax">$1.05</text>
<text x="600" y="446" text-anchor="middle" font-weight="500">$1.09</text>
<text x="900" y="446" text-anchor="middle" class="ax">$1.12</text>
<text x="1200" y="446" text-anchor="middle" class="ax">$1.15</text>
<text x="700" y="498" text-anchor="middle" class="ax">90-day spot rate per euro (strike $1.09; crossover $1.10)</text>
<path d="M200 400L1200 80" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="12 10" fill="none" />
<path d="M200 272H1200" stroke="var(--text)" stroke-width="5" fill="none" />
<path d="M200 304H600L1200 112" stroke="var(--green)" stroke-width="6.5" fill="none" stroke-linejoin="round" />
<circle cx="200" cy="304" r="9" fill="var(--green)" />
<circle cx="600" cy="304" r="9" fill="var(--green)" />
<circle cx="700" cy="272" r="8" fill="var(--text)" />
<circle cx="1200" cy="112" r="9" fill="var(--green)" />
<text x="1224" y="88" class="ax">Unhedged ($2.30M)</text>
<text x="1224" y="132" class="g">Option net ($2.28M)</text>
<text x="1224" y="284" font-weight="500">Forward ($2.18M locked)</text>
<text x="400" y="248" text-anchor="middle" class="sm" font-weight="500">Forward: $2.18M</text>
<text x="408" y="352" text-anchor="middle" class="g sm">Floor: $2.16M (exercise)</text>
<text x="1176" y="248" text-anchor="end" class="g sm">Option upside (lapse)</text>
<text x="600" y="64" text-anchor="middle" class="ax sm">Strike $1.09 ($20k premium gap)</text>
[phone]
svg h=500 w=820
<polygon points="460,272 770,112 770,272" fill="var(--tint)" opacity="0.65" />
<path class="gr" d="M150 80H770M150 160H770M150 240H770M150 320H770M150 400H770" />
<path d="M398 80V400" stroke="var(--line)" stroke-width="2" stroke-dasharray="8 8" fill="none" />
<path d="M150 60V400H770" stroke="var(--text)" stroke-width="3" fill="none" />
<text x="136" y="90" text-anchor="end" class="ax sm">$2.30M</text>
<text x="136" y="170" text-anchor="end" class="ax sm">$2.25M</text>
<text x="136" y="250" text-anchor="end" class="ax sm">$2.20M</text>
<text x="136" y="330" text-anchor="end" class="ax sm">$2.15M</text>
<text x="136" y="410" text-anchor="end" class="ax sm">$2.10M</text>
<text x="150" y="440" text-anchor="middle" class="ax sm">$1.05</text>
<text x="398" y="440" text-anchor="middle" class="sm" font-weight="500">$1.09</text>
<text x="770" y="440" text-anchor="middle" class="ax sm">$1.15</text>
<text x="460" y="484" text-anchor="middle" class="ax sm">90-day spot rate per euro</text>
<path d="M150 400L770 80" stroke="var(--quiet)" stroke-width="3.5" stroke-dasharray="10 8" fill="none" />
<path d="M150 272H770" stroke="var(--text)" stroke-width="4.5" fill="none" />
<path d="M150 304H398L770 112" stroke="var(--green)" stroke-width="6" fill="none" stroke-linejoin="round" />
<circle cx="150" cy="304" r="8" fill="var(--green)" />
<circle cx="398" cy="304" r="8" fill="var(--green)" />
<circle cx="770" cy="112" r="8" fill="var(--green)" />
<text x="274" y="252" text-anchor="middle" class="sm" font-weight="500">Forward $2.18M</text>
<text x="274" y="352" text-anchor="middle" class="g sm">Floor $2.16M</text>
<text x="762" y="94" text-anchor="end" class="g sm">Option $2.28M</text>
<text x="762" y="330" text-anchor="end" class="ax sm">Dashed: unhedged</text>
```

<MultipleChoice id="MCQ-BAR-00342">

Grizzly Industries expects to receive €2,000,000 from a European customer in 90 days. To protect against a weaker euro, it buys an option to sell €2,000,000 at \$1.08 per euro in 90 days and pays a premium of \$0.02 per euro. A 90-day forward contract at \$1.09 was also available, but Grizzly chose the option. When the customer pays, the spot rate is \$1.02. How much will Grizzly receive for the euros, net of the premium?

- \$2,000,000
  > This sells the euros at the \$1.02 spot rate (\$2,040,000) and then subtracts the premium. Grizzly would exercise its right to sell at \$1.08, the higher rate.
- [o] \$2,120,000
  > Grizzly exercises the option and sells at \$1.08 for \$2,160,000, less the \$40,000 premium (€2,000,000 × \$0.02).
- \$2,160,000
  > This is the proceeds from exercising the option, but the \$40,000 premium is part of the option's cost and reduces what Grizzly nets.
- \$2,180,000
  > This is the result of the forward contract at \$1.09. Grizzly chose the option, so the forward rate does not apply.

An option to sell gives Grizzly the right, but not the obligation, to sell at \$1.08. With the spot rate at \$1.02, it exercises: €2,000,000 × \$1.08 = \$2,160,000, less the \$40,000 premium, nets \$2,120,000. In this outcome the forward contract would have done \$60,000 better. Had the euro risen above \$1.11, the option would have done better, because Grizzly could let it lapse, sell at the market rate, and keep the gain.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00343">

Kodiak Partners sells about €10,000,000 of products a year to European customers, who pay in euros, and it buys all of its materials and services in U.S. dollars. Kodiak wants to reduce its exposure to a fall in the euro. Which of the following actions would create a natural hedge?

- [o] Buying materials from European suppliers, payable in euros
  > Euro costs offset part of the euro revenue: when the euro falls, both shrink in dollars. Matching revenues and expenses in the same currency is a natural hedge.
- Entering into forward contracts with its bank to sell euros
  > A forward contract locks in an exchange rate, but it is a derivative with a counterparty, not a hedge built from Kodiak's own operations.
- Buying options that give it the right to sell euros at a set rate
  > A currency option protects against a fall while keeping the upside, for a premium. It is a derivative, not a natural hedge.
- Requiring its European customers to pay in U.S. dollars
  > This moves the currency risk to the customers, who may buy less as a result, rather than offsetting euro inflows with euro outflows.

A natural hedge matches revenues and expenses, or assets and liabilities, in the same foreign currency so that their changes in value offset. Buying materials in euros gives Kodiak euro outflows to set against its euro inflows. Forward contracts and options also reduce the exposure, but they use derivatives. Invoicing in dollars does not hedge the risk; it shifts it to the customers.

</MultipleChoice>

### Liquidity Risk {/* #liquidity-risk */}

<Picture name="working-capital-pipes" />

Liquidity risk is the risk that an entity cannot meet its obligations as they come due. The common defenses are a cash reserve, a **revolving credit facility** (pre-arranged borrowing capacity), careful cash flow forecasting, and holding assets that can be sold quickly without significant loss. When a question describes a company under liquidity pressure, look for whether it can draw on a credit line, speed up collections, or renegotiate payables.

---

## Working Capital Management {/* #working-capital-management */}

Managing working capital is liquidity risk management in daily practice: deciding how much to hold in cash, receivables, and inventory, how quickly to pay suppliers, and how to finance the difference. The blueprint asks you to compare strategies for doing it, and [Working Capital Management](./working-capital-management.md) and [Managing Receivables, Inventory, and Payables](./managing-receivables-inventory-and-payables.md) do so with one company's numbers. The first covers conservative, matching, and aggressive strategies, the cash conversion cycle, and cash; the second covers credit policy, factoring and bank lines, inventory models, and the cost of skipping a trade discount.

---

## SWOT Analysis {/* #swot-analysis */}

<Picture name="swot-compass-board" />

A **SWOT analysis** looks at an entity's **Strengths, Weaknesses, Opportunities, and Threats** to help it choose a strategy. Strengths and weaknesses are **internal**: they describe capabilities and gaps inside the entity itself. Opportunities and threats are **external**: they describe shifts in the market, competition, or regulation outside the entity's direct control.

| Factor | Source | Nature | Examples |
|---|---|---|---|
| **Strengths** | Internal | Favorable | Strong brand, proprietary technology, low-cost production |
| **Weaknesses** | Internal | Unfavorable | High employee turnover, aging equipment, limited product line |
| **Opportunities** | External | Favorable | Growing market, favorable regulation, emerging technology |
| **Threats** | External | Unfavorable | New competitors, economic downturn, changing customer preferences |

```drawing
# Two questions place every SWOT fact
text: A two-by-two SWOT grid dividing factors by Internal (inside the firm) versus External (in the market) along the rows and Favorable versus Unfavorable along the columns: Strengths (internal, favorable), Weaknesses (internal, unfavorable), Opportunities (external, favorable), and Threats (external, unfavorable).
slide: bar/6.9/sort
svg h=560
<path class="gr" d="M320 280H1560M940 10V520" />
<text x="0" y="130" font-weight="500">Internal</text><text x="0" y="174" class="ax">Inside the firm</text>
<text x="0" y="400" font-weight="500">External</text><text x="0" y="444" class="ax">In the market</text>
<text x="630" y="556" text-anchor="middle" font-weight="500">Favorable</text>
<text x="1250" y="556" text-anchor="middle" font-weight="500">Unfavorable</text>
<g><circle cx="380" cy="110" r="14" fill="var(--green)" /><text x="412" y="122" font-weight="500">Strengths</text><text x="412" y="168" class="ax">Brand, patents, low costs</text></g>
<g><circle cx="1000" cy="110" r="14" fill="var(--quiet)" /><text x="1032" y="122" font-weight="500">Weaknesses</text><text x="1032" y="168" class="ax">High turnover, aging gear</text></g>
<g><circle cx="380" cy="380" r="14" fill="var(--green)" /><text x="412" y="392" font-weight="500">Opportunities</text><text x="412" y="438" class="ax">Growing market, new tech</text></g>
<g><circle cx="1000" cy="380" r="14" fill="var(--quiet)" /><text x="1032" y="392" font-weight="500">Threats</text><text x="1032" y="438" class="ax">New rivals, downturns</text></g>
[phone]
svg h=540
<text x="0" y="36" font-weight="500">Internal (inside the firm)</text>
<circle cx="16" cy="84" r="12" fill="var(--green)" /><text x="42" y="94" font-weight="500">Strengths (favorable)</text>
<text x="42" y="134" class="ax">Brand, patents, low costs</text>
<circle cx="16" cy="188" r="12" fill="var(--quiet)" /><text x="42" y="198" font-weight="500">Weaknesses (unfavorable)</text>
<text x="42" y="238" class="ax">High turnover, aging gear</text>
<path class="gr" d="M0 274H816" />
<text x="0" y="320" font-weight="500">External (in the market)</text>
<circle cx="16" cy="368" r="12" fill="var(--green)" /><text x="42" y="378" font-weight="500">Opportunities (favorable)</text>
<text x="42" y="418" class="ax">Growing market, new tech</text>
<circle cx="16" cy="472" r="12" fill="var(--quiet)" /><text x="42" y="482" font-weight="500">Threats (unfavorable)</text>
<text x="42" y="522" class="ax">New rivals, downturns</text>
```

### Worked Example: Sloth Security {/* #worked-example-sloth-security */}

Sloth Security is a mid-size cybersecurity firm deciding whether to expand into government contracts.

| | Favorable | Unfavorable |
|---|---|---|
| **Internal** | **Strengths:** Experienced engineering team; 95% client retention rate; proprietary threat-detection software | **Weaknesses:** Little experience with government procurement; small sales team; dependence on three key engineers |
| **External** | **Opportunities:** Government cybersecurity spending projected to grow 12% a year; few competitors hold the required federal security authorizations | **Threats:** Large defense contractors entering cybersecurity; complex federal compliance requirements |

**Interpretation:** Sloth Security can use its proprietary technology (a strength) to pursue the growing government market (an opportunity). Before it does, it needs to fix its lack of procurement experience (a weakness), through hiring or a partnership, before larger competitors (a threat) take the market. A good SWOT conclusion ties each recommendation to specific factors, which is what exam questions ask you to do.

<MultipleChoice id="MCQ-BAR-00344">

Panda Industries is preparing a SWOT analysis before deciding whether to expand into Canada. Which of the following should Panda classify as a weakness?

- A recession that is reducing demand across the industry
  > A recession is unfavorable, but it comes from Panda's environment, so it is a threat. Weaknesses describe the company itself.
- A competitor's new line of lower-priced products
  > A competitor's action is external to Panda, so it is a threat, not a weakness.
- Proposed tariffs on the raw materials Panda imports
  > Tariffs are set by governments outside Panda's control, so they are an external threat.
- [o] High turnover among Panda's warehouse employees
  > Turnover is a condition inside Panda that works against it, which makes it a weakness.

SWOT sorts factors on two dimensions: internal or external, and favorable or unfavorable. Strengths and weaknesses are internal, describing the company itself; opportunities and threats are external, describing its environment. All four choices are unfavorable, so the test is where each one comes from. Only employee turnover arises inside Panda, so it is the weakness; the other three are threats.

</MultipleChoice>

### From SWOT to Strategy: The TOWS Matrix {/* #from-swot-to-strategy-the-tows-matrix */}

<Picture name="board" />

A SWOT list describes the situation; it does not yet say what to do. To turn it into options, analysts pair the internal factors with the external ones in a **TOWS matrix** (SWOT read backward), which produces four kinds of strategy:

| | Opportunities | Threats |
|---|---|---|
| **Strengths** | **SO:** use strengths to pursue opportunities | **ST:** use strengths to counter threats |
| **Weaknesses** | **WO:** use opportunities to overcome weaknesses | **WT:** limit weaknesses and avoid threats |

SO strategies are usually the most attractive, because they build on what the entity does well where its market is moving in its favor. WT strategies are defensive: retrenching, partnering, or exiting where a weakness meets a threat.

Sloth Security's analysis yields one option in each cell:

- **SO:** Bid for government contracts with its proprietary threat-detection software, in a market where few competitors hold the required federal authorizations.
- **WO:** Partner with an experienced government contractor, using the growing market to gain the procurement know-how it lacks.
- **ST:** Use its 95% client retention to sign its commercial clients to multiyear contracts before the large defense contractors arrive.
- **WT:** Cross-train staff to reduce its dependence on three key engineers, whom the large contractors entering the market could hire away.

An exam question may describe one option and ask which kind it is, or ask which option best fits the factors. Identify the internal factor and the external factor the option uses; together they name the cell.

<MultipleChoice id="MCQ-BAR-00345">

Panda Industries' SWOT analysis lists the industry's lowest production costs, a strong brand, a small distribution network in Canada, growing online sales, and a large competitor's deep price cuts. Panda matches the cuts, relying on its low costs to stay profitable. In a TOWS matrix, what type of strategy has Panda chosen?

- A strength-opportunity (SO) strategy
  > The competitor's price cuts are an external development that works against Panda, a threat, not an opportunity. Growing online sales would be the opportunity.
- A weakness-opportunity (WO) strategy
  > Panda's low production costs are a strength. A WO strategy would use an opportunity, such as online sales, to fix a weakness, such as the small Canadian network.
- A weakness-threat (WT) strategy
  > WT strategies are defensive moves that limit a weakness while avoiding a threat. Panda is meeting the threat head-on with one of its strengths.
- [o] A strength-threat (ST) strategy
  > Panda uses an internal strength, its low costs, to counter an external threat, the competitor's price cuts.

A TOWS matrix pairs internal factors (strengths and weaknesses) with external ones (opportunities and threats). Panda's industry-low costs are a strength, and a large competitor's price cuts are a threat, so using the first to withstand the second is a strength-threat (ST) strategy. The brand, the Canadian network, and online sales are factors this strategy does not use.

</MultipleChoice>

---

## Impact of Transactions on Key Performance Measures {/* #impact-of-transactions-on-key-performance-measures */}

<Picture name="capital-mix-scale" />

A common exam task gives you a proposed transaction and asks how it would change key performance measures, such as the current ratio, debt-to-equity, return on assets (ROA), return on equity (ROE), or earnings per share. A five-step approach works every time:

1. **Identify** the measures being tested.
2. **Compute the baseline** before the transaction.
3. **Apply the transaction** to every affected account, including income effects such as interest.
4. **Recompute** the measures.
5. **Interpret** the change.

### Worked Example: Bear Co. Borrows to Buy Back Stock {/* #worked-example-bear-co-borrows-to-buy-back-stock */}

Bear Co. has total assets of \$5,000,000, total liabilities of \$2,000,000, total equity of \$3,000,000, and net income of \$450,000. It proposes to issue \$1,000,000 of long-term bonds at par at 6% and use the proceeds to repurchase common stock. Its tax rate is 25%.

The bonds bring in \$1,000,000 of cash, and the buyback pays it out, so total assets stay at \$5,000,000. Liabilities rise to \$3,000,000 and equity falls to \$2,000,000. The new interest costs \$60,000 a year, or \$45,000 after tax, so net income falls to \$405,000.

| Measure | Before | After |
|---|---|---|
| Debt-to-equity | \$2,000,000 ÷ \$3,000,000 = 0.67 | \$3,000,000 ÷ \$2,000,000 = 1.50 |
| ROA | \$450,000 ÷ \$5,000,000 = 9.0% | \$405,000 ÷ \$5,000,000 = 8.1% |
| ROE | \$450,000 ÷ \$3,000,000 = 15.0% | \$405,000 ÷ \$2,000,000 = 20.3% |

Leverage more than doubles. ROA falls because of the interest. ROE rises, because the assets earn more (9% after tax, before the new interest) than the debt costs after tax (4.5%), and the earnings are now spread over a smaller equity base. With fewer shares outstanding, EPS would also likely rise. Management has to weigh those gains against the higher financial risk and any loan covenants that limit leverage.

<MultipleChoice id="MCQ-BAR-00346">

Polar Inc. has total assets of \$8,000,000, equity of \$5,000,000, and net income of \$600,000. It proposes to repurchase its own common stock with \$1,000,000 of cash that earns 4% a year. Its income tax rate is 25%. If nothing else changes, what would Polar's return on equity be, measured as net income divided by equity after the repurchase?

- 11.40%
  > This lowers net income for the lost interest but divides by the original \$5,000,000 of equity. The repurchase also reduces equity by \$1,000,000.
- 14.00%
  > This subtracts the \$40,000 of lost interest before tax. Giving up taxable interest also lowers income tax by \$10,000, so net income falls by only \$30,000.
- [o] 14.25%
  > Net income falls by the after-tax interest given up, \$1,000,000 × 4% × (1 - 25%) = \$30,000, to \$570,000, and equity falls to \$4,000,000: \$570,000 ÷ \$4,000,000 = 14.25%.
- 15.00%
  > This divides the original \$600,000 of net income by the smaller equity. The cash used for the repurchase was earning interest, so net income falls too.

Apply the transaction to every affected account. The repurchase removes \$1,000,000 of cash and \$1,000,000 of equity, leaving equity of \$4,000,000. It also removes the interest that cash earned: \$40,000 before tax, or \$30,000 after tax, so net income falls to \$570,000. ROE rises from 12.00% (\$600,000 ÷ \$5,000,000) to 14.25%, because the cash earned only 3% after tax, far less than the 12% return on equity. ROA rises too, from 7.5% to about 8.1% (\$570,000 ÷ \$7,000,000), because the idle cash earned less than the other assets. The cost is liquidity: Polar's current ratio falls, and it has less cash to absorb a bad quarter.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00347">

Grizzly Industries has current assets of \$2,400,000, current liabilities of \$1,200,000, total liabilities of \$3,000,000, and equity of \$4,000,000. It proposes to issue \$1,000,000 of five-year notes at 7%, with no principal due within the next year, and to use \$600,000 of the proceeds to pay accounts payable, keeping the rest as cash. Its income tax rate is 25%. What would Grizzly's current ratio be immediately after the transaction?

- 1.75
  > This classifies the new notes as current liabilities. No principal is due within a year, so the notes are long-term debt.
- 2.83
  > This adds the \$1,000,000 of proceeds to current assets but leaves out the payment to suppliers, which lowers both cash and accounts payable by \$600,000.
- 3.00
  > This records the payment of accounts payable but not the \$1,000,000 of cash the notes bring in.
- [o] 4.67
  > Current assets become \$2,800,000 (\$2,400,000 + \$1,000,000 - \$600,000) and current liabilities \$600,000 (\$1,200,000 - \$600,000): \$2,800,000 ÷ \$600,000 = 4.67.

Apply the transaction to every affected account. The notes add \$1,000,000 of cash and \$1,000,000 of long-term debt, and paying suppliers removes \$600,000 of cash and \$600,000 of accounts payable. Current assets are then \$2,800,000 and current liabilities \$600,000, so the current ratio rises from 2.00 to 4.67, and working capital rises by the \$1,000,000 borrowed long term, to \$2,200,000. The added liquidity has a price: total liabilities rise to \$3,400,000, so debt-to-equity rises from 0.75 to 0.85, and the \$70,000 of annual interest, \$52,500 after tax, lowers net income.

</MultipleChoice>

### Earnings per Share After a Debt-Financed Buyback {/* #earnings-per-share-after-a-debt-financed-buyback */}

<Picture name="factory" />

The worked example said Bear's EPS would likely rise. Whether it does turns on a comparison like the one for ROE. Borrowing to buy back stock lowers net income by the after-tax interest and lowers the shares outstanding by the shares bought. EPS rises when the after-tax interest rate is below the **earnings yield** on the shares bought, EPS divided by the price paid (the inverse of the price-earnings ratio), and falls when it is above.

**Example (Bear Co.):** Suppose Bear has 150,000 shares outstanding, so its EPS is \$3.00 (\$450,000 ÷ 150,000), and the shares trade at \$40, an earnings yield of 7.5%. The \$1,000,000 raised buys 25,000 shares.

| | Before | After |
|---|---:|---:|
| Net income | \$450,000 | \$405,000 |
| Shares outstanding | 150,000 | 125,000 |
| EPS | \$3.00 | \$3.24 |

The bonds cost 4.5% after tax, below the 7.5% earnings yield, so EPS rises by 8%. If Bear's shares traded at \$80 instead, an earnings yield of 3.75%, the same \$1,000,000 would buy only 12,500 shares, and EPS would fall to \$2.95 (\$405,000 ÷ 137,500). Higher EPS does not by itself make shareholders better off: the added leverage makes each share riskier, as the jump in debt-to-equity shows. These figures assume the buyback happens at the start of the year. Reported EPS uses the weighted-average shares outstanding, so a buyback during the year counts the retired shares for the part of the year they were outstanding.

```drawing
# EPS rises only when earnings yield beats the after-tax debt cost
text: Comparison of Bear Co.'s $1,000,000 debt-financed share buyback at 6% interest (4.5% after tax). Assets stay $5,000,000 while debt rises from $2,000,000 to $3,000,000 and equity drops from $3,000,000 to $2,000,000, pushing ROE from 15.0% to 20.3%. At a $40 share price (7.5% earnings yield, above the 4.5% after-tax debt cost), EPS rises from $3.00 to $3.24. At an $80 share price (3.75% earnings yield, below 4.5%), EPS falls to $2.95.
[left 48]
stack max=5000000 Before ($5M assets, ROE 15.0%)
- gray 2000000 $2M Debt
- green 3000000 $3M Equity
stack max=5000000 After ($5M assets, ROE 20.3%)
- dark 3000000 $3M Debt
- green 2000000 $2M Equity
small Debt-to-equity jumps from 0.67 to 1.50
[right]
columns h=370 $
- gray Before // ($3.00) | 3.00
- green At $40/sh // 7.5% yield | 3.24
- dark At $80/sh // 3.75% yield | 2.95
small After-tax debt cost: 6% x (1 - 25%) = 4.5%
[phone]
stack max=5000000 Before: $2M debt, $3M equity (ROE 15.0%)
- gray 2000000 $2M
- green 3000000 $3M
stack max=5000000 After: $3M debt, $2M equity (ROE 20.3%)
- dark 3000000 $3M
- green 2000000 $2M
table Buyback price | Earnings yield | vs. 4.5% debt | New EPS
- $40 / share | 7.50% | Above 4.5% | $3.24 (+8%)
- $80 / share | 3.75% | Below 4.5% | $2.95 (-2%)
```

<MultipleChoice id="MCQ-BAR-00348">

Grizzly Industries has net income of \$1,200,000 and 400,000 common shares outstanding, which trade at \$40 a share. Its debt-to-equity ratio is 0.60. It proposes to issue \$2,000,000 of bonds at par at 8% at the start of the year and use the proceeds to repurchase its own shares at the market price. Its income tax rate is 25%. If nothing else changes, what would Grizzly's EPS be for the year after the transaction?

- \$2.70
  > This lowers net income by the after-tax interest but divides by the original 400,000 shares. The \$2,000,000 retires 50,000 shares.
- \$2.97
  > This subtracts the \$160,000 of interest before tax. Interest is deductible, so net income falls by only \$120,000.
- [o] \$3.09
  > Net income falls by the after-tax interest, \$2,000,000 × 8% × (1 - 25%) = \$120,000, to \$1,080,000, and the shares fall to 350,000: \$1,080,000 ÷ 350,000 = \$3.09.
- \$3.43
  > This divides the original \$1,200,000 of net income by the smaller share count. The new bonds add \$120,000 of after-tax interest.

At \$40 a share, \$2,000,000 buys 50,000 shares, leaving 350,000. Net income falls by \$160,000 × (1 - 25%) = \$120,000, to \$1,080,000, so EPS rises from \$3.00 to \$3.09. The rule predicts the direction: the bonds cost 6% after tax, below the 7.5% earnings yield (\$3.00 ÷ \$40). The debt-to-equity ratio, which will rise, does not enter the calculation.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key rule or formula | What the exam tests |
|---|---|---|
| **Risk concepts** | Inherent risk (before controls) vs. residual risk (after responses); risk appetite (broad willingness) vs. risk tolerance (acceptable variance around targets) | Distinguishing risk appetite from tolerance and ranking risks by likelihood and impact |
| **COSO ERM (2017)** | Five components: Governance and Culture, Strategy and Objective-Setting, Performance, Review and Revision, and Information, Communication, and Reporting (20 principles) | Matching an action or weakness to the right COSO ERM component and selecting a response (accept, avoid, pursue, reduce, share) |
| **ESG risk management** | Integrate environmental, social, and governance risks (climate transition, physical disruption, governance gaps) into the same five COSO ERM components | Applying ERM governance, assessment, and response steps to climate and sustainability risks |
| **Financial risk mitigation** | Interest rate swaps (fix floating rate), caps (ceiling), collars (cap + floor), and FX forwards/options | Selecting the right hedging tool and calculating net cash flows under a rate move |
| **SWOT and TOWS** | Internal Strengths/Weaknesses + External Opportunities/Threats; TOWS pairs them into SO, WO, ST, and WT strategic actions | Classifying company facts cleanly and translating SWOT into concrete decisions |

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00349">

Polar Inc. estimates a 10% chance each year that a disruption at its single supplier of a component would halt production. Adding a second supplier lowers the chance to 3%. Polar's CFO limits any halt to five days. Under the COSO ERM framework, the 3% chance is an example of which of the following?

- [o] Residual risk
  > Residual risk is the risk that remains after management's response, here the 3% chance left after Polar adds a second supplier.
- Inherent risk
  > Inherent risk is the risk before management acts to change its likelihood or impact: the 10% chance with a single supplier.
- Tolerance
  > Tolerance is the acceptable range of variation around an objective, such as the CFO's five-day limit. It is a limit management sets, not the exposure that remains.
- Risk appetite
  > Risk appetite is the board's broad statement of the types and amount of risk the entity will accept. It does not measure a specific remaining exposure.

Inherent risk is the 10% chance before Polar acts. Adding a second supplier is a reduce response, because it lowers the likelihood of the event, and the 3% chance that remains is residual risk. Management then compares the residual risk with its tolerance, here the five-day limit, to decide whether a further response is needed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00350">

Grizzly Industries acquires a competitor, doubling its size. Over the following months, Grizzly's risk committee considers whether the acquisition, a substantial change, affects its strategy and the way it manages risk, reviews how well its enterprise risk management practices worked during the year, and recommends improvements. Under the COSO ERM framework, to which of the following components does this work belong?

- Strategy and Objective-Setting
  > This component analyzes the business context, defines risk appetite, and evaluates strategies before one is chosen. Checking afterward whether a change affects the strategy and whether ERM still works is a later step.
- Performance
  > This component identifies, assesses, prioritizes, and responds to specific risks. The committee is reviewing the ERM process as a whole, not assessing an individual risk.
- [o] Review and Revision
  > Assessing substantial change, reviewing risk and performance, and pursuing improvement in ERM are principles 15-17, the Review and Revision component.
- Information, Communication, and Reporting
  > This component covers the systems and channels that carry risk information and the reports on risk, culture, and performance. The committee may report its findings, but the review itself belongs elsewhere.

The Review and Revision component asks whether enterprise risk management is still working. Principle 15 assesses substantial change, and an acquisition that doubles Grizzly's size is one; principle 16 reviews risk and performance; and principle 17 pursues improvement in ERM. All three describe the committee's work.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00351">

Panda Industries closes a dyeing plant in a region with chronic water shortages and moves the work to regions with ample water. Its competitors have installed water recycling equipment instead. How should Panda classify the water risk among environmental, social, and governance (ESG) risks, and which COSO risk response has it chosen, respectively?

- Environmental; reduce
  > Reducing would keep the plant and lower the risk's likelihood or impact, as the competitors' water recycling does. Panda left the region instead.
- [o] Environmental; avoid
  > Water scarcity is an environmental risk, and closing the plant exits the activity that creates the exposure, which is avoidance.
- Social; avoid
  > The response is right, but water scarcity is an environmental risk. Social risks include labor practices, data privacy, and community relations.
- Environmental; share
  > Sharing transfers part of a risk to another party, as insurance or hedging does. Panda removed the exposure rather than passing it on.

The COSO and WBCSD guidance brings ESG risks into the same ERM process as other risks, with the same five responses. Water scarcity is an environmental risk. Avoiding a risk means exiting the activity that creates it, which is what closing the plant does; installing water recycling, as Panda's competitors did, would have been a reduce response.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00352">

Kodiak Partners produces crude oil and expects to sell 40,000 barrels next quarter at the market price. To protect against falling prices, it sells futures contracts for 40,000 barrels at \$72 a barrel, on a day when the spot price is \$68. When Kodiak sells its oil, the spot price is \$65, and it settles the futures contracts at that price. What are Kodiak's net proceeds for the 40,000 barrels, after the gain or loss on the futures?

- \$2,320,000
  > This treats the futures as a loss when prices fall. Kodiak agreed to sell at \$72, so a fall to \$65 makes the contracts worth \$7 a barrel to it.
- \$2,600,000
  > This is the proceeds at the \$65 spot price, without the \$280,000 gain on the futures that offsets the lower price.
- \$2,720,000
  > This locks in the \$68 spot price on the day Kodiak sold the futures. The hedge locks in the futures price, \$72.
- [o] \$2,880,000
  > Kodiak sells its oil for \$2,600,000 and gains \$280,000 on the futures (40,000 barrels × \$7), the same as selling at \$72.

A producer that fears falling prices hedges by selling futures, the reverse of a buyer's hedge against rising prices. Kodiak sells 40,000 barrels at the \$65 spot price for \$2,600,000. Its futures let it sell at \$72 when the market is at \$65, a gain of \$7 × 40,000 = \$280,000, so it nets \$2,880,000, or \$72 a barrel. Had prices risen instead, the loss on the futures would have offset the higher sales price, leaving the same \$72.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00353">

Bear Co. owes a European supplier €1,000,000, payable in 90 days. To protect against a stronger euro, it buys an option to buy €1,000,000 at \$1.10 per euro in 90 days and pays a premium of \$0.02 per euro. A 90-day forward contract at \$1.11 was also available, but Bear chose the option. When the payable is due, the spot rate is \$1.06. What is Bear's total cost, in dollars, of settling the payable, including the premium?

- \$1,060,000
  > This buys the euros at the \$1.06 spot rate but leaves out the \$20,000 premium, which is part of the option's cost.
- [o] \$1,080,000
  > Bear lets the option lapse and buys euros at the \$1.06 spot rate for \$1,060,000, and it has already paid the \$20,000 premium.
- \$1,110,000
  > This is the cost under the forward contract at \$1.11. Bear chose the option, so the forward rate does not apply.
- \$1,120,000
  > This exercises the option at \$1.10 and adds the premium. Bear has the right, not the obligation, to buy at \$1.10, and the market rate is lower.

An option to buy sets a ceiling on what Bear pays while keeping the benefit if the euro falls. With the euro at \$1.06, buying at the market is cheaper than exercising at \$1.10, so Bear lets the option lapse: €1,000,000 × \$1.06 = \$1,060,000, plus the \$20,000 premium (€1,000,000 × \$0.02), is \$1,080,000. The forward would have cost \$1,110,000. Had the euro ended above \$1.09, the forward would have been cheaper, and the most the option can cost is \$1,120,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00354">

A government subsidy will sharply raise demand for electric snowmobiles, which Polar Inc. does not yet make. Judging the added risk to be within its risk appetite, Polar's board decides to enter the market quickly with a large investment. How should Polar classify the subsidy in its SWOT analysis, and which COSO risk response has the board chosen, respectively?

- [o] Opportunity; pursue
  > The subsidy is an external development in Polar's favor, an opportunity, and accepting more risk to achieve better performance is the pursue response.
- Opportunity; accept
  > The subsidy is an opportunity, but accepting a risk means taking no action because it is within appetite. Polar is acting to take on more risk.
- Opportunity; share
  > Sharing transfers part of a risk to another party, as insurance or hedging does. Polar is taking on the new market's risk itself.
- Strength; pursue
  > Strengths are internal. A government subsidy comes from Polar's environment, so it is an opportunity.

SWOT sorts factors as internal or external and favorable or unfavorable; a subsidy that raises demand is external and favorable, so it is an opportunity. COSO's five responses include pursue, accepting more risk to achieve better performance, which describes a large, quick investment in a new market judged to be within appetite. A TOWS analysis would go on to ask which of Polar's strengths it can bring to the opportunity.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00355">

Grizzly Industries has current assets of \$6,000,000, current liabilities of \$4,000,000, and equity of \$10,000,000. Expecting a cash squeeze, it draws \$2,000,000 on its revolving credit facility, classified as a current liability, and holds the cash as a reserve. What is the effect of the draw on Grizzly's working capital and its current ratio, respectively?

- Increase; increase
  > This treats the draw as long-term debt, which would add to current assets without adding to current liabilities. Grizzly's draw is a current liability.
- No effect; increase
  > Equal additions to current assets and current liabilities raise a ratio only when it is below 1.0. Grizzly's current ratio is 1.50, so it falls.
- No effect; no effect
  > Working capital does not change, but a ratio does when equal amounts are added to its numerator and denominator, unless it is exactly 1.0.
- [o] No effect; decrease
  > Current assets rise to \$8,000,000 and current liabilities to \$6,000,000, so working capital stays at \$2,000,000 and the current ratio falls from 1.50 to 1.33.

Apply the transaction to every affected account. The draw adds \$2,000,000 of cash and \$2,000,000 of current liabilities, so working capital stays at \$2,000,000 while the current ratio falls from 1.50 to 1.33. The ratio looks weaker, yet the cash reserve is what lowers Grizzly's liquidity risk: a credit facility is one of the main defenses against being unable to meet obligations as they come due. The draw also adds interest cost and raises Grizzly's debt-to-equity ratio.

</MultipleChoice>
