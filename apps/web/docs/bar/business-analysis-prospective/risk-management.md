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

<Picture name="storm-or-sail" />

COSO defines **risk** as the possibility that events will occur and affect the achievement of strategy and business objectives. That effect can be negative or positive: the same uncertainty that creates a threat can also create an opportunity. Managing risk follows a continuous cycle:

```mermaid
%% FIG-BAR-00068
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

<Picture name="clear" />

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

```drawing
id: FIG-BAR-00752
# The recall sits closest to the critical corner
text: A heat map of likelihood against impact. The strike is high in likelihood and low in impact. The staff's departure is medium in both. The flood is low in likelihood and high in impact. The recall is medium in likelihood and high in impact, next to the critical corner, which is high in both.
svg h=392
<text x="520" y="36" text-anchor="middle" class="ax">Low impact</text><text x="972" y="36" text-anchor="middle" class="ax">Medium</text><text x="1424" y="36" text-anchor="middle" class="ax">High impact</text>
<text x="0" y="118" class="ax">High likelihood</text><text x="0" y="230" class="ax">Medium</text><text x="0" y="342" class="ax">Low likelihood</text>
<rect x="300" y="56" width="440" height="100" fill="var(--track)" /><rect x="752" y="56" width="440" height="100" fill="var(--track)" /><rect x="1204" y="56" width="440" height="100" fill="var(--track)" />
<rect x="300" y="168" width="440" height="100" fill="var(--track)" /><rect x="752" y="168" width="440" height="100" fill="var(--track)" /><rect x="1204" y="168" width="440" height="100" fill="var(--tint)" />
<rect x="300" y="280" width="440" height="100" fill="var(--track)" /><rect x="752" y="280" width="440" height="100" fill="var(--track)" /><rect x="1204" y="280" width="440" height="100" fill="var(--track)" />
<text x="520" y="118" text-anchor="middle">Strike</text><text x="1424" y="118" text-anchor="middle" class="ax">Critical: none</text>
<text x="972" y="230" text-anchor="middle">Key staff</text><text x="1424" y="230" text-anchor="middle" font-weight="500">Product recall</text>
<text x="1424" y="342" text-anchor="middle">Flood</text>
[phone]
svg h=440 w=760
<text x="290" y="36" text-anchor="middle" class="ax">Low</text><text x="468" y="36" text-anchor="middle" class="ax">Medium</text><text x="664" y="36" text-anchor="middle" class="ax">High impact</text>
<text x="0" y="122" class="ax">High</text><text x="0" y="234" class="ax">Medium</text><text x="0" y="346" class="ax">Low</text>
<rect x="190" y="60" width="182" height="100" fill="var(--track)" /><rect x="380" y="60" width="182" height="100" fill="var(--track)" /><rect x="570" y="60" width="190" height="100" fill="var(--track)" />
<rect x="190" y="172" width="182" height="100" fill="var(--track)" /><rect x="380" y="172" width="182" height="100" fill="var(--track)" /><rect x="570" y="172" width="190" height="100" fill="var(--tint)" />
<rect x="190" y="284" width="182" height="100" fill="var(--track)" /><rect x="380" y="284" width="182" height="100" fill="var(--track)" /><rect x="570" y="284" width="190" height="100" fill="var(--track)" />
<text x="281" y="122" text-anchor="middle">Strike</text><text x="665" y="122" text-anchor="middle" class="ax">Critical</text>
<text x="471" y="234" text-anchor="middle">Staff</text><text x="665" y="234" text-anchor="middle" font-weight="500">Recall</text>
<text x="665" y="346" text-anchor="middle">Flood</text>
<text x="0" y="430" class="ax">Likelihood is down the side.</text>
```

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

<Picture name="slow-and-fast-fuse" />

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

On a heat map, each response moves the risk its own way. Accepting leaves it where it is, and avoiding takes it off the map, along with whatever the activity would have earned. Pursuing moves it toward the critical corner, on purpose. Reducing usually lowers its likelihood, as a second approval on payments does, but it may lower the impact instead, as a backup of the data does. Sharing leaves the likelihood alone and lowers the impact: a fire is as likely after Kodiak buys insurance as before, but it costs Kodiak less.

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

<Picture name="cost-of-fence" />

Every response has a cost. COSO lists the factors management weighs when it selects a response, among them the risk's severity, the entity's risk appetite, and the response's costs and benefits, which should be in proportion to the severity of the risk. The aim is a residual risk within the entity's appetite, at a sensible cost. A first way to compare responses in numbers is the **expected loss**: likelihood × impact. Add each response's annual cost to the expected loss that remains after it, and compare the total with the expected loss of accepting the risk.

**Example (Bear Co.):** Bear estimates a 10% chance each year that a data breach will cost it \$2,000,000, an expected loss of \$200,000. Security upgrades costing \$70,000 a year would cut the likelihood to 4%. Cyber insurance would cost \$230,000 a year and pay any loss above a \$100,000 deductible.

| Response | Annual cost | Expected loss retained | Total expected cost | Largest possible loss |
|---|---:|---:|---:|---:|
| Accept | \$0 | \$200,000 | \$200,000 | \$2,000,000 |
| Reduce (upgrades) | 70,000 | 80,000 | 150,000 | 2,000,000 |
| Share (insurance) | 230,000 | 10,000 | 240,000 | 100,000 |

The upgrades have the lowest expected cost. The insurance costs more than accepting the risk, which is normal: the premium must cover the insurer's expected payouts, \$190,000 here (10% × \$1,900,000), plus its own costs and profit. But expected cost is not the whole test. After the upgrades, Bear still faces a 4% chance of a \$2,000,000 loss. If its tolerance for any single loss is \$500,000, only a response that caps the loss, such as the insurance, brings the residual risk within it. In practice Bear might combine the two, since an insurer charges less to cover a company with stronger security.

**If Bear combines them:** Once the upgrades are in place, the insurer expects to pay only 4% × \$1,900,000 = \$76,000 a year, so suppose it lowers the premium to \$85,000. Bear's total is then \$70,000 for the upgrades, \$85,000 for the insurance, and an expected loss of 4% × \$100,000 = \$4,000, or **\$159,000**. That is \$9,000 more than the upgrades alone, and the largest possible loss is now \$100,000, within the tolerance.

```drawing
id: FIG-BAR-00069
# Only the insurance keeps a loss within the tolerance
text: Three bars on one scale. Bear Co. tolerates a single loss of up to $500,000. After the upgrades, which cost the least in all at $150,000 a year, a breach could still cost $2,000,000. With insurance, at $240,000 a year, the most that Bear could lose is $100,000.
stack max=2000000 Bear's tolerance for a single loss
- gray 500000 $500,000
stack max=2000000 With the upgrades: $150,000 a year
- dark 2000000 $2,000,000 ;; Largest possible loss
stack max=2000000 With the insurance: $240,000 a year
- green 100000 $100,000 ;; Largest possible loss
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

```drawing
id: FIG-BAR-00755
# The barriers take away twice what they cost
text: Bars to compare. Accepting the risk, each year: $200,000 (expected loss). With the barriers: $140,000: $60,000 (the barriers), $80,000 (expected loss) and $60,000 (saved).
stack max=200000 Accepting the risk, each year
- gray 200000 $200,000 ;; Expected loss
stack max=200000 With the barriers: $140,000
- dark 60000 $60,000 ;; The barriers
- gray 80000 $80,000 ;; Expected loss
- (hatch) 60000 $60,000 ;; Saved
```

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

```drawing
id: FIG-BAR-00756
# The tolerance comes first, and then the cost
text: Questions in order. Could one claim still cost over $1,000,000? If yes: Out: accept, and the quality program. Is there a cheaper one left? If yes: Out: dropping the line, $500,000. At the end: The insurance, $365,000.
fork
- Could one claim still cost over $1,000,000? | Yes > Out: accept, and the quality program
- Is there a cheaper one left? | Yes > Out: dropping the line, $500,000
- (end) The insurance, $365,000
```

</MultipleChoice>

---

## ESG Risk Management {/* #esg-risk-management */}

<Picture name="windmills" />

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

```drawing
id: FIG-BAR-00757
# The team sizes, ranks, and answers the risk
text: A timeline. Before: How much water risk to accept: strategy. Now: How likely, how costly, what to fund first: performance. After: Did it work? Review and revision.
timeline 0..2
- 0 w=440 Before ;; How much water risk to accept: strategy
- 1 w=440 __Now__ ;; How likely, how costly, what to fund first: performance
- 2 w=440 After ;; Did it work? Review and revision
```

</MultipleChoice>

### One ESG Risk, from the Board to the Report {/* #one-esg-risk-from-the-board-to-the-report */}

Panda Soda Inc. has one factory, beside a river that runs a little lower each summer. Here is how the company takes that risk through the framework.

**Governance and Culture.** The board puts water on its agenda and makes one manager responsible for it. The company's code of conduct says that it will not take water the town needs. Writing such a code sets the company's values, so it belongs here, although telling the staff about it later is communication.

**Strategy and Objective-Setting.** Before anyone measures the risk, the company sets its limits. It could survive a loss of \$5,000,000 in one year (its risk capacity). The board wants to risk no more than \$4,000,000 a year across the whole company (its risk appetite). For the objective of keeping the factory open, management accepts at most 10 days a year of closure (its tolerance).

**Performance.** In any one year, there is a 30% chance that the river falls too low. The factory would then close for 60 days, at a cost of \$50,000 a day, or \$3,000,000. That is within the appetite, but 60 days is far over the tolerance, so Panda Soda has to respond. It can reduce the risk with equipment that cleans and reuses water, which costs \$350,000 a year and would cut the closure to 8 days.

| | Do Nothing | Recycle the Water |
|---|---:|---:|
| Equipment, each year | \$0 | \$350,000 |
| Days closed if the river falls too low | 60 | 8 |
| Loss if it happens | \$3,000,000 | \$400,000 |
| Expected loss (30%) | \$900,000 | \$120,000 |
| **Expected cost each year** | **\$900,000** | **\$470,000** |

Recycling costs less on average and brings the closure within the tolerance, so Panda Soda buys the equipment.

The last step in this component is the portfolio view. A dry summer also makes sugar \$1,500,000 more expensive and power \$1,000,000 more expensive. Each of the three losses is within the appetite by itself. Without the equipment, though, they add up to \$5,500,000, more than the company could survive. With it, the total is \$2,900,000, which is within the appetite.

```drawing
id: FIG-BAR-01489
# Three losses that arrive in the same summer
text: What one dry summer costs Panda Soda Inc. Without recycling, $3,000,000 at the factory, $1,500,000 for sugar, and $1,000,000 for power add up to $5,500,000. With recycling, the factory loses $400,000 and the total is $2,900,000, under the appetite of $4,000,000.
slide: bar/6.10/port/2
stack max=6000000 Do nothing: $5,500,000
- gray 1500000 $1,500,000 ;; Sugar
- green 1000000 $1,000,000 ;; Power
- dark 3000000 $3,000,000 ;; The factory
stack max=6000000 Recycle: __$2,900,000__
- gray 1500000 $1,500,000 ;; Sugar
- green 1000000 $1,000,000 ;; Power
- dark 400000 $400,000 ;; The factory
- (mark) 4000000 Appetite: $4,000,000
[phone]
stack max=5500000 Do nothing: $5,500,000
- gray 1500000 $1,500,000 ;; Sugar
- green 1000000 $1,000,000 ;; Power
- dark 3000000 $3,000,000 ;; Factory
stack max=5500000 Recycle: __$2,900,000__
- gray 1500000 $1,500,000 ;; Sugar
- green 1000000 $1,000,000 ;; Power
- dark 400000 $400,000 ;; Factory
small The appetite is $4,000,000 a year
```

**Review and Revision.** A year later, the company asks three questions. Has anything important changed? A new farm upstream now takes water too, so the 30% has to be estimated again. Is performance within the limits? The factory closed for 8 days, so it is. Could the process be better? Next time, Panda Soda will talk to the farms sooner.

**Information, Communication, and Reporting.** A gauge at the river supplies the data, managers and the board receive it regularly, and investors and the town read about it in the company's sustainability report.

Two of the five are easy to confuse. "We will accept 10 days of closure" says how much risk the company is willing to take, which is Strategy and Objective-Setting. "A closure would last 60 days" says how large the risk is, which is Performance.

---

## Mitigating Financial Risks {/* #mitigating-financial-risks */}

<Picture name="share-drop" />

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

```drawing
id: FIG-BAR-00758
# 60,000 barrels at $70, and the rest at $80
text: A bar. 100,000 barrels: $7,400,000: 60,000 hedged (at $70: $4,200,000) and 40,000 not hedged (at $80: $3,200,000).
stack max=100000 100,000 barrels: $7,400,000
- green 60000 60,000 hedged ;; At $70: $4,200,000
- gray 40000 40,000 not hedged ;; At $80: $3,200,000
```

</MultipleChoice>

### Interest Rate Risk {/* #interest-rate-risk */}

Interest rate risk is the risk that rate changes will raise borrowing costs (on variable-rate debt) or change the fair value of fixed-rate instruments.

| Strategy | Description | When It Fits |
|---|---|---|
| **Fixed-rate borrowing** | Locks in a known interest cost | Rates are expected to rise |
| **Variable-rate borrowing** | Interest cost moves with the market | Rates are expected to fall |
| **Interest rate swap** | Exchanges fixed payments for variable payments, or the reverse | To change existing exposure without refinancing |

**Example (Bear Co.):** Bear Co. has a \$10,000,000 variable-rate loan at SOFR + 2%. Worried about rising rates, it enters into a pay-fixed, receive-variable swap: it pays 5% fixed and receives SOFR, both on a **notional amount** of \$10,000,000. The notional amount never changes hands; it is only what the two rates are multiplied by. Whatever SOFR does, Bear's net cost is fixed at 7%:

| | SOFR at 3% | SOFR at 4% |
|---|---|---|
| Pay on loan (SOFR + 2%) | 5% | 6% |
| Receive on swap (SOFR) | (3%) | (4%) |
| Pay on swap (fixed) | 5% | 5% |
| **Net cost** | **7%** | **7%** |

The swap converts variable-rate debt into synthetic fixed-rate debt. The reverse swap, receiving fixed and paying variable, converts fixed-rate debt into synthetic variable-rate debt, which suits a borrower that expects rates to fall. Either way, add up every rate the borrower pays and subtract what it receives. Accounting for swaps as hedges is covered in [Derivatives and Hedge Accounting](../technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting.md).

```drawing
id: FIG-BAR-00070
# The SOFR that comes in pays the SOFR that goes out
text: Bear Co. between its lender and a swap bank. Bear pays the lender SOFR plus 2%. The swap bank pays Bear SOFR, and Bear pays the swap bank 5%. The two SOFR payments cancel, so Bear's cost is 2% plus 5%, or 7%, wherever SOFR goes.
svg h=400
<picture name="bank" x="180" y="290" width="300" height="260" /><picture name="office" x="840" y="290" width="260" height="280" /><picture name="banker" x="1500" y="290" width="280" height="260" />
<arrow x="338" y="110" width="360" height="84" class="gray" way="back" size="38" text="SOFR plus 2%" />
<arrow x="1010" y="50" width="300" height="84" class="green" way="back" size="38" text="SOFR" />
<arrow x="1010" y="170" width="300" height="84" class="gray" size="38" text="5%" />
<text x="180" y="350" text-anchor="middle" font-weight="500">Lender</text>
<text x="840" y="350" text-anchor="middle" font-weight="500">Bear Co.</text><text x="840" y="396" text-anchor="middle" class="ax">Pays 7% in all</text>
<text x="1500" y="350" text-anchor="middle" font-weight="500">Swap bank</text>
[phone]
svg h=880 w=760
<picture name="bank" x="120" y="200" width="230" height="200" /><picture name="office" x="120" y="520" width="190" height="230" /><picture name="banker" x="120" y="820" width="220" height="200" />
<text x="280" y="86" font-weight="500">Lender</text><text x="280" y="136" class="ax">Gets SOFR plus 2%</text>
<text x="280" y="376" font-weight="500">Bear Co.</text><text x="280" y="426" class="ax">Pays 7% in all</text>
<text x="280" y="686" font-weight="500">Swap bank</text><text x="280" y="736" class="ax">Gets 5% from Bear,</text><text x="280" y="782" class="ax">and pays Bear SOFR</text>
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

```drawing
id: FIG-BAR-00759
# The swap helps for as long as SOFR stays under 5.5%
text: Polar's interest rate by the level of SOFR. The bonds alone cost 7% at any SOFR. With the swap, Polar pays SOFR plus 1.5%, which is 5.5% when SOFR is 4% and reaches 7% when SOFR is 5.5%.
chart h=460 left=110 x=3..7 y=4..10:2 % xt="3 3%, 4 4%, 5.5 5.5%, 7 7%"
- line gray 3,7 7,7
- line green 3,4.5 7,8.5
- dot green 4,5.5 at=4.12,4.9 ;; This year: 5.5%
- dot dark 5.5,7
- note 3.1,7.6 ;; Bonds alone: 7%
- note 5.55,8.9 ;; With the swap
small Polar's interest rate, by the level of SOFR
[phone]
chart h=520 left=100 x=3..7 y=4..10:2 % xt="3 3%, 4 4%, 5.5 5.5%, 7 7%"
- line gray 3,7 7,7
- line green 3,4.5 7,8.5
- dot green 4,5.5 at=4.25,4.8 ;; This year: 5.5%
- dot dark 5.5,7
- note 3.1,7.6 ;; Bonds alone
- note 4.6,9 ;; With the swap
small Polar's interest rate, by the level of SOFR
```

</MultipleChoice>

#### Interest Rate Caps and Collars {/* #interest-rate-caps-and-collars */}

<Picture name="height-bar" />

A swap fixes the borrower's rate, so the borrower gives up the benefit if rates fall. An **interest rate cap** is an option on a rate. The borrower pays a premium, and for each period in which the reference rate (here SOFR) is above the cap rate, the seller pays the borrower the difference times the notional amount. The borrower keeps the benefit of falling rates and has a ceiling on its cost. An **interest rate floor** is the mirror image: its holder is paid whenever the reference rate is below the floor rate. A borrower that buys a cap and sells a floor has a **collar**. The premium it receives for the floor pays for part or all of the cap (a zero-cost collar when the two premiums are equal), but the borrower gives up the benefit of rates below the floor, because it must pay the floor's buyer the shortfall.

**Example (Bear Co.):** Return to Bear's \$10,000,000 loan at SOFR + 2%. Instead of the swap, Bear could buy a one-year cap at 5% for a premium of \$60,000 (0.6%), or enter a zero-cost collar, buying the 5% cap and selling a 3% floor. Its all-in cost at three levels of SOFR:

| SOFR | Unhedged | Swap | Cap at 5% | Collar (3% to 5%) |
|---|---:|---:|---:|---:|
| 2% | 4.0% | 7.0% | 4.6% | 5.0% |
| 4% | 6.0% | 7.0% | 6.6% | 6.0% |
| 6% | 8.0% | 7.0% | 7.6% | 7.0% |

<Picture name="currency-option-floor" />

With SOFR at 6%, the cap pays Bear 1% (\$100,000), so Bear pays 8% on the loan, less 1%, plus the 0.6% premium: 7.6%. With SOFR at 2%, the cap pays nothing, but under the collar Bear must pay the floor's buyer 1% (3% - 2%), which brings its cost to 5%. The cap costs a premium and keeps all of the benefit of falling rates; the collar costs nothing up front and keeps the benefit only down to the floor. As with swaps, add every rate the borrower pays, including the premium, and subtract every rate it receives.

No tool is cheapest at every rate, so the choice depends on what the borrower fears. One that cannot stand any change in its interest cost fits the swap. One that fears a large rise but hopes for a fall fits the cap, because it is willing to pay a premium to keep the benefit of lower rates. One that fears a large rise and will not pay a premium fits the collar, and gives up the lowest rates instead.

```drawing
id: FIG-BAR-00071
# The collar keeps Bear's rate between 5% and 7%
text: Bear Co.'s all-in interest rate as SOFR goes from 2% to 6%. Without a hedge, it rises from 4% to 8%. With the cap, it rises from 4.6% and stops at 7.6%. With the collar, it stays between 5% and 7%.
chart h=480 left=110 x=2..6 y=4..8:1 % xt="2 2%, 3 3%, 4 4%, 5 5%, 6 6%"
- line gray 2,4 6,8 dash=1 ;; No hedge
- line dark 2,4.6 5,7.6 6,7.6 ;; Cap
- line green 2,5 3,5 5,7 6,7 ;; Collar
small Bear's all-in rate, by the level of SOFR
[phone]
chart h=520 left=100 x=2..6 y=4..8:1 % xt="2 2%, 3 3%, 4 4%, 5 5%, 6 6%"
- line gray 2,4 6,8 dash=1 ;; No hedge
- line dark 2,4.6 5,7.6 6,7.6 ;; Cap
- line green 2,5 3,5 5,7 6,7 ;; Collar
small Bear's all-in rate, by the level of SOFR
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

```drawing
id: FIG-BAR-00761
# At 2.5%, SOFR is below the floor that Grizzly sold
text: A timeline. SOFR: 2.5%: Grizzly pays the 1% gap. 3.5%: The floor. 5.5%: The cap. A period: Grizzly pays. A period: Neither pays. A period: Grizzly is paid.
timeline 1..8
- 2.5 ^ w=300 SOFR: 2.5% ;; Grizzly pays the 1% gap
- 3.5 w=300 3.5% ;; The floor
- 5.5 w=300 5.5% ;; The cap
- span green 1..3.5 Grizzly pays
- span gray 3.5..5.5 Neither pays
- span gray 5.5..8 Grizzly is paid
```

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
id: FIG-BAR-00072
# The option sets a floor and keeps the upside
text: What Polar gets for its 2,000,000 euros at different rates in 90 days. The forward contract gives $2,180,000 at any rate. The option, after its $20,000 premium, gives $2,160,000 at any rate up to $1.09, and more above that: $2,280,000 at $1.15.
chart h=480 x=1.05..1.15 y=2100000..2300000:100000 $ xt="1.05 $1.05, 1.09 $1.09, 1.15 $1.15"
- line dark 1.05,2180000 1.15,2180000 at=1.128,2130000 ;; Forward: $2,180,000
- line green 1.05,2160000 1.09,2160000 1.15,2280000 at=1.108,2272000 ;; Option
- dot green 1.05,2160000 at=1.052,2128000 ;; $2,160,000
- dot green 1.15,2280000 at=1.128,2283000 ;; $2,280,000
small Polar's proceeds, by the price of a euro in 90 days
[phone]
chart h=520 x=1.05..1.15 y=2100000..2300000:100000 $ xt="1.05 $1.05, 1.09 $1.09, 1.15 $1.15"
- line dark 1.05,2180000 1.15,2180000 at=1.117,2130000 ;; Forward
- line green 1.05,2160000 1.09,2160000 1.15,2280000 at=1.07,2270000 ;; Option
- dot green 1.05,2160000 at=1.052,2122000 ;; $2,160,000
small Polar's proceeds, by the price of a euro in 90 days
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

```drawing
id: FIG-BAR-00762
# The option beats no hedge, and the forward beats both
text: Columns. No hedge, at $1.02: $2,040,000. Option, after the premium: $2,120,000. Forward, at $1.09: $2,180,000.
columns h=380 $
- gray No hedge, // at $1.02 | 2040000
- green Option, after // the premium | 2120000
- gray Forward, // at $1.09 | 2180000
```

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

<Picture name="rainy-day-water-tank" />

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
id: FIG-BAR-00073
# Two questions place every fact
text: A grid of four kinds of facts, sorted by two questions: is it inside the company or outside, and is it favorable or not? A strong brand is a strength, inside and favorable. Aging equipment is a weakness, inside and unfavorable. A growing market is an opportunity, outside and favorable. A new competitor is a threat, outside and unfavorable.
slide: bar/6.9/sort
svg h=470
<text x="620" y="36" text-anchor="middle" class="ax">Favorable</text><text x="1310" y="36" text-anchor="middle" class="ax">Unfavorable</text>
<text x="0" y="172" class="ax">Internal</text><text x="0" y="382" class="ax">External</text>
<rect x="280" y="66" width="680" height="190" fill="#ecffef" /><rect x="970" y="66" width="710" height="190" fill="var(--track)" />
<rect x="280" y="268" width="680" height="190" fill="#ecffef" /><rect x="970" y="268" width="710" height="190" fill="var(--track)" />
<picture name="medal" x="370" y="231" width="140" height="140" /><text x="476" y="150" font-weight="500">Strength</text><text x="476" y="198" class="ax">A strong brand</text>
<picture name="forgotten-tool" x="1060" y="231" width="140" height="140" /><text x="1166" y="150" font-weight="500">Weakness</text><text x="1166" y="198" class="ax">Aging equipment</text>
<picture name="seed-to-big-tree" x="370" y="433" width="140" height="140" /><text x="476" y="352" font-weight="500">Opportunity</text><text x="476" y="400" class="ax">A growing market</text>
<picture name="openday" x="1060" y="433" width="140" height="140" /><text x="1166" y="352" font-weight="500">Threat</text><text x="1166" y="400" class="ax">A new competitor</text>
[phone]
svg h=664 w=760
<text x="0" y="36" class="ax">Internal</text>
<rect x="0" y="60" width="374" height="244" fill="#ecffef" /><rect x="386" y="60" width="374" height="244" fill="var(--track)" />
<picture name="medal" x="76" y="186" width="120" height="112" /><text x="24" y="234" font-weight="500">Strength</text><text x="24" y="280" class="ax">A strong brand</text>
<picture name="forgotten-tool" x="462" y="186" width="120" height="112" /><text x="410" y="234" font-weight="500">Weakness</text><text x="410" y="280" class="ax">Aging equipment</text>
<text x="0" y="372" class="ax">External</text>
<rect x="0" y="396" width="374" height="244" fill="#ecffef" /><rect x="386" y="396" width="374" height="244" fill="var(--track)" />
<picture name="seed-to-big-tree" x="76" y="522" width="120" height="112" /><text x="24" y="570" font-weight="500">Opportunity</text><text x="24" y="616" class="ax">A growing market</text>
<picture name="openday" x="462" y="522" width="120" height="112" /><text x="410" y="570" font-weight="500">Threat</text><text x="410" y="616" class="ax">A new competitor</text>
small Green is favorable, and gray is not.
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

#### Facts That Are Easy to Misplace {/* #facts-that-are-easy-to-misplace */}

The four boxes look simple, but three kinds of facts often end up in the wrong one.

**Weaknesses and threats** are both bad news. Ask who can change the fact. "Our engineers are unhappy" is a weakness, because the company can do something about it. "Rivals are hiring engineers" is a threat, because the company cannot stop them. The two often appear together, which is why they have to be told apart.

**Plans** are not opportunities. "Hire more salespeople" is something the company might do. "Spending on cybersecurity grows 12% a year" is a fact about the market, and it stays true whether the company acts or not. Only the second belongs in the table. The first comes later, as a strategy.

**The same event** can be an opportunity for one company and a threat to another. A new security rule helps a company that already follows it, because its rivals have to spend money to catch up. It hurts a company that does not.

A SWOT table also has limits. It does not say which fact matters most, it is only as reliable as the evidence behind each entry, and it describes a single moment. A good analysis ranks the facts, asks where each one came from, and is repeated as conditions change.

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

```drawing
id: FIG-BAR-00765
# Low costs meet a competitor's price cuts
text: A table. Opportunity: online sales, Strength: low costs: SO; Weakness: small network: WO. Threat: price cuts, Strength: low costs: ST; Weakness: small network: WT.
table | Strength: low costs | Weakness: small network
- Opportunity: online sales | SO | WO
- Threat: price cuts | __ST__ | WT
[phone]
table | Strength | Weakness
- Opportunity | SO | WO
- Threat | __ST__ | WT
small Low costs are a strength, and the price cuts are a threat.
```

</MultipleChoice>

#### Choosing Among the Strategies {/* #choosing-among-the-strategies */}

A company can rarely carry out every strategy in its matrix at once. Two checks help it decide where to start.

**What blocks the rest?** A weakness that stands between the company and its best opportunity usually has to be fixed first. Sloth Security can begin right away to cross-train its engineers and to sign its commercial clients to longer contracts, which protects what it already has. It should find its partner next, and bid after that.

**Do the numbers support it?** Suppose a government contract would earn Sloth a profit of \$2,000,000. Bidding alone, with no experience, Sloth has a 20% chance of winning. With an experienced partner, it has a 60% chance, but it keeps only half of the profit.

| | Bid Alone | Bid with a Partner |
|---|---:|---:|
| Sloth's profit if it wins | \$2,000,000 | \$1,000,000 |
| Chance of winning | 20% | 60% |
| **Expected profit** | **\$400,000** | **\$600,000** |

The partner takes half of the profit, and the strategy is still worth \$200,000 more on average. Management would also check that it has the cash to carry out the plan and that it stays within its loan covenants.

A good recommendation then names the move and the two facts behind it: "Sloth should find an experienced partner, because it has never worked for the government, and because that market is growing 12% a year." A recommendation such as "Sloth should grow in the government market" names neither, so nobody can act on it or argue with it.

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

```drawing
id: FIG-BAR-00766
# Income falls by 5%, and equity falls by 20%
text: Bars to compare. Net income: $600,000: $570,000 and $30,000 (interest lost). Equity: $5,000,000: $4,000,000 and $1,000,000 (paid out).
stack max=100 Net income: $600,000
- green 95 $570,000
- (hatch) 5 $30,000 ;; Interest lost
stack max=100 Equity: $5,000,000
- green 80 $4,000,000
- (hatch) 20 $1,000,000 ;; Paid out
```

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

```drawing
id: FIG-BAR-00767
# Assets go up, and what is due soon is cut in half
text: Columns. Current assets: $2,400,000 (Before), $2,800,000 (After). Current liabilities: $1,200,000 (Before), $600,000 (After). The current ratio goes from 2.00 to 4.67.
columns h=380 $
- (legend) gray Before
- (legend) green After
- Current assets | 2400000 | 2800000
- Current liabilities | 1200000 | 600000
small The current ratio goes from 2.00 to 4.67.
[phone]
table Current | Before | After
- Assets | $2,400,000 | $2,800,000
- Liabilities | $1,200,000 | $600,000
- (total) Ratio | 2.00 | __4.67__
```

</MultipleChoice>

### Earnings per Share After a Debt-Financed Buyback {/* #earnings-per-share-after-a-debt-financed-buyback */}

<Picture name="buy-back" />

The worked example said Bear's EPS would likely rise. Whether it does turns on a comparison like the one for ROE. Borrowing to buy back stock lowers net income by the after-tax interest and lowers the shares outstanding by the shares bought. EPS rises when the after-tax interest rate is below the **earnings yield** on the shares bought, EPS divided by the price paid (the inverse of the price-earnings ratio), and falls when it is above.

**Example (Bear Co.):** Suppose Bear has 150,000 shares outstanding, so its EPS is \$3.00 (\$450,000 ÷ 150,000), and the shares trade at \$40, an earnings yield of 7.5%. The \$1,000,000 raised buys 25,000 shares.

| | Before | After |
|---|---:|---:|
| Net income | \$450,000 | \$405,000 |
| Shares outstanding | 150,000 | 125,000 |
| EPS | \$3.00 | \$3.24 |

The bonds cost 4.5% after tax, below the 7.5% earnings yield, so EPS rises by 8%. If Bear's shares traded at \$80 instead, an earnings yield of 3.75%, the same \$1,000,000 would buy only 12,500 shares, and EPS would fall to \$2.95 (\$405,000 ÷ 137,500). Higher EPS does not by itself make shareholders better off: the added leverage makes each share riskier, as the jump in debt-to-equity shows. These figures assume the buyback happens at the start of the year. Reported EPS uses the weighted-average shares outstanding, so a buyback during the year counts the retired shares for the part of the year they were outstanding.

```drawing
id: FIG-BAR-00074
# The buyback lifts EPS only when the shares are cheap enough
text: What the same $1,000,000 buys at two prices, out of 150,000 shares. At $40 a share, it buys 25,000 shares, and EPS rises from $3.00 to $3.24. At $80 a share, it buys 12,500 shares, and EPS falls to $2.95.
stack max=150000 At $40 a share: EPS rises from $3.00 to $3.24
- gray 125000 125,000 shares ;; Still outstanding
- green 25000 25,000 ;; Bought back
stack max=150000 At $80 a share: EPS falls to $2.95
- gray 137500 137,500 shares ;; Still outstanding
- green 12500 12,500 ;; Bought back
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

```drawing
id: FIG-BAR-00771
# The futures make up what the market takes away
text: A bar. What Kodiak gets for each barrel: $72: $65 (from the market) and $7 (from the futures). On 40,000 barrels, that is $2,880,000.
stack max=72 What Kodiak gets for each barrel: $72
- gray 65 $65 ;; From the market
- green 7 $7 ;; From the futures
small On 40,000 barrels, that is $2,880,000.
```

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

```drawing
id: FIG-BAR-00772
# At $1.06, the market is cheaper than the option
text: A timeline. Now: $1.06: $1.08 with the premium. $1.10: The option's price. A period: Let the option lapse. A period: Use the option.
timeline 1.02..1.16
- 1.06 ^ w=340 __Now: $1.06__ ;; $1.08 with the premium
- 1.1 w=340 $1.10 ;; The option's price
- span green 1.02..1.1 Let the option lapse
- span gray 1.1..1.16 Use the option
```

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

```drawing
id: FIG-BAR-00773
# Outside, favorable, and worth more risk
text: Questions in order. Does the subsidy come from inside Polar? If yes: A strength or a weakness. Does it hurt Polar? If yes: A threat. At the end: An opportunity, which Polar pursues.
fork
- Does the subsidy come from inside Polar? | Yes > A strength or a weakness
- Does it hurt Polar? | Yes > A threat
- (end) An opportunity, which Polar pursues
```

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

```drawing
id: FIG-BAR-00774
# The same $2,000,000 cushion, over a larger debt
text: Bars to compare. Before: current assets of $6,000,000: $4,000,000 (current liabilities) and $2,000,000 (working capital). After: current assets of $8,000,000: $6,000,000 (current liabilities) and $2,000,000 (working capital). The current ratio goes from 1.50 to 1.33.
stack max=8000000 Before: current assets of $6,000,000
- gray 4000000 $4,000,000 ;; Current liabilities
- green 2000000 $2,000,000 ;; Working capital
stack max=8000000 After: current assets of $8,000,000
- gray 6000000 $6,000,000 ;; Current liabilities
- green 2000000 $2,000,000 ;; Working capital
small The current ratio goes from 1.50 to 1.33.
```

</MultipleChoice>
