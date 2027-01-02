---
uid: bar-internally-developed-software
description: "Software costs for internal use (ASC 350-40) and for sale (ASC 985-20): expense or capitalize. Free BAR chapter with practice questions."
---

# Internally Developed Software

<Picture name="software-box" />

Companies build software for two very different reasons: to run their own operations, or to sell to customers. GAAP treats the two cases differently. Internal-use software follows **ASC 350-40**, which starts capitalizing costs once a project moves past the planning stage. Software to be sold follows **ASC 985-20**, which treats nearly everything as research and development until the product is technologically feasible. This chapter works through each model in turn (what to capitalize, when to start and stop, how to amortize, and how to test for impairment) and ends with a side-by-side summary. The 2027 BAR blueprint (Area II, Group B) asks you to recall the capitalization criteria for both kinds of software and to calculate the capitalized cost and the related amortization.

---

## Part 1: Software for Internal Use (ASC 350-40) {/* #part-1-software-for-internal-use-asc-350-40 */}

### Scope {/* #scope */}

ASC 350-40 applies when software is developed or obtained **solely to meet the entity's internal needs** and there is **no substantive plan** to market it externally. Typical examples are an ERP system, an internal accounting platform, and a company intranet. If a plan to sell the software exists, the project falls under ASC 985-20 instead. Software bought from a vendor, and the implementation costs of a cloud computing arrangement, also follow ASC 350-40; FAR covers both in [Intangible Assets](../../far/assets/intangible-assets.md#cloud-computing-arrangements).

<MultipleChoice id="MCQ-BAR-00476">

Grizzly Inc. incurred costs on four software projects during Year 2. Which of these projects should Grizzly account for under the guidance for internal-use software?

- Coding a scheduling product to sell to dental offices
  > Software developed to be sold, leased, or otherwise marketed follows ASC 985-20, which treats costs as research and development until technological feasibility.
- Building an internal ERP system it has a substantive plan to market
  > Software is internal-use only when there is no substantive plan to market it externally. With such a plan, the project falls under ASC 985-20.
- Developing a working model of an app it will lease to clients
  > Software to be leased is software to be marketed, so ASC 985-20 applies; the working model is how the project reaches technological feasibility.
- [o] Implementing a cloud payroll service it subscribes to
  > The implementation costs of a cloud computing arrangement follow ASC 350-40, like software developed or obtained solely for internal needs.

ASC 350-40 applies to software developed or obtained solely to meet the entity's internal needs, with no substantive plan to market it, and to the implementation costs of cloud computing arrangements. Software developed to be sold, leased, or otherwise marketed follows ASC 985-20, and so does software built for internal use once a substantive plan to market it exists. Only the cloud payroll implementation falls under ASC 350-40.

</MultipleChoice>

#### Software Used to Provide a Hosted Service {/* #software-used-to-provide-a-hosted-service */}

<Picture name="cloud-desk" />

Many software companies never hand their customers a copy of the product. They sell subscriptions to software that runs on their own servers, and customers use it over the internet. The company markets a service, but the software itself never leaves its hands, so the development costs usually follow ASC 350-40 rather than ASC 985-20.

The dividing line comes from the scope of ASC 985-20. Software in a hosting arrangement falls under ASC 985-20 only if both of these are true: the customer has a contractual right to take possession of the software at any time during the hosting period without significant penalty, and it is feasible for the customer to run the software on its own hardware or to have an unrelated party host it. If either condition fails, the arrangement is a service contract, and the vendor accounts for the software it uses to provide the service as internal-use software. Its costs are capitalized during the application development stage, and amortization begins when the software is ready for its intended use.

The difference matters because the two models start capitalizing at different points. Suppose Polar Inc. builds an online payroll service that its customers cannot download. Once the preliminary project stage is complete and management commits to funding a project it judges probable of completion, Polar capitalizes its coding and testing costs, including those incurred before the software would have reached technological feasibility. Under ASC 985-20, those early costs would have been research and development expense.

```drawing
id: FIG-BAR-00097
# A hosted service usually counts as internal use
text: Whether software that a customer uses over the internet counts as software to be sold. The customer must have the right to take the software at any time without a significant penalty, and must be able to run it on its own hardware or have an unrelated party host it. If either answer is no, the internal-use rules apply, as for Polar Inc.'s online payroll service.
stairs
- Can the customer take it // without penalty? | No > Internal use
- Could the customer // run it elsewhere? | No > Internal use
- (end) Software to be sold
```

<MultipleChoice id="MCQ-BAR-00477">

Kodiak Corp. is building an online scheduling service that dental offices will subscribe to and use over the internet. Subscribers cannot take possession of the software. During Year 1, Kodiak incurred these costs:

| Cost | Amount |
|---|---:|
| Evaluating alternative technologies, before management approved the project | \$50,000 |
| Coding and testing after management committed to funding the project, which it judged probable of completion, and before a working model was complete | 300,000 |
| Coding and testing after the working model was complete, before the service was ready to launch | 100,000 |
| Training Kodiak's customer support staff | 20,000 |

What amount should Kodiak capitalize for the software in Year 1?

- \$100,000
  > This applies ASC 985-20 and capitalizes only the costs after the working model, the point of technological feasibility. Subscribers cannot take possession of the software, so it is internal-use software under ASC 350-40.
- [o] \$400,000
  > All of the coding and testing after the funding commitment is application development work, capitalized under ASC 350-40: \$300,000 + \$100,000.
- \$420,000
  > This adds the training of support staff. Training costs are expensed under ASC 350-40, even when they are incurred during development.
- \$450,000
  > This adds the evaluation of alternative technologies. That is preliminary project stage work, which is expensed.

Software used to provide a service that the customer cannot take possession of is outside ASC 985-20: the arrangement is a service contract, and Kodiak's software is internal-use software under ASC 350-40. Capitalization begins once the preliminary project stage is complete and management commits to funding a project it judges probable of completion, so the working model does not matter. Kodiak capitalizes the coding and testing from that point until the service is ready for its intended use, \$300,000 + \$100,000 = \$400,000, and expenses the \$50,000 of preliminary work and the \$20,000 of training.

```drawing
id: FIG-BAR-01170
# The working model changes nothing for a hosted service
text: A timeline. A period: $50,000. A period: Capitalized: $300,000 + $100,000. Funding committed. Working model. Ready to launch.
timeline 0..6
- span gray 0..1.4 $50,000
- span green 1.4..5 Capitalized: $300,000 + $100,000
- 1.4 w=380 Funding committed
- 3.8 ^ w=380 Working model
- 5 w=380 Ready to launch
```

</MultipleChoice>

### The Three Stages {/* #the-three-stages */}

<Picture name="three-gates" />

An internal-use project moves through three stages, and the stage in which a cost is incurred decides whether it is expensed or capitalized. The logic is simple: until management has chosen a path and committed money to it, the project is still an idea, so its costs are expensed. Once the company is actually building the software, the costs create an asset. Once the software is running, the remaining costs keep it running and are expensed.

```mermaid
%% FIG-BAR-00098
graph LR
    A["Preliminary project<br/>Expense"] --> B["Application development<br/>Capitalize"]
    B --> C["Post-implementation<br/>Expense"]
    style A fill:#ffd2cc,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#ffd2cc,stroke:#333
```

| Stage | Typical activities | Treatment |
| --- | --- | --- |
| **1. Preliminary project** | Conceptual formulation, evaluating alternatives, choosing the technology, selecting vendors | Expense as incurred |
| **2. Application development** | Designing the chosen path, coding, installing the software on hardware, testing (including parallel processing) | Capitalize |
| **3. Post-implementation and operation** | Training, maintenance, minor bug fixes | Expense as incurred |

Capitalization **begins** when two things are true: the preliminary project stage is complete, and management with the relevant authority commits to funding the project and believes it is probable the project will be completed and the software will be used as intended. Capitalization **stops** when the software is substantially complete and ready for its intended use, which means all substantial testing is done.

<MultipleChoice id="MCQ-BAR-00478">

Bear Co. is developing a logistics system for its own use and has no plan to market it. On April 1, Year 1, management with the relevant authority committed to funding the project and judged its completion probable. Bear's Year 1 costs were:

| Cost | Amount |
|---|---:|
| Evaluating alternative technologies and selecting a vendor, January and February | \$60,000 |
| Designing the chosen system in March, before management approved funding | 50,000 |
| Coding, April through August | 400,000 |
| Testing in September, including parallel processing of the old and new systems | 90,000 |
| Fixing minor bugs after the system became ready for its intended use on October 1 | 15,000 |

What amount should Bear capitalize as internal-use software?

- [o] \$490,000
  > The coding and testing between the funding commitment on April 1 and October 1, when the system was ready for its intended use: \$400,000 + \$90,000.
- \$505,000
  > This adds the bug fixes made after October 1. Capitalization stops when the software is substantially complete and ready for its intended use; later maintenance is expensed.
- \$540,000
  > This adds the March design work. Designing the chosen system is application development work, but capitalization begins only once management has committed to funding the project, on April 1.
- \$550,000
  > This adds the cost of evaluating technologies and selecting a vendor. Those are preliminary project stage activities, which are expensed.

Capitalization begins when the preliminary project stage is complete and management with the relevant authority commits to funding a project it considers probable of completion, here April 1. It stops when the software is substantially complete and ready for its intended use, which means all substantial testing is done, here October 1. Testing, including parallel processing, is part of application development. Bear capitalizes \$400,000 + \$90,000 = \$490,000 and expenses the \$60,000 of preliminary costs, the \$50,000 of March design, and the \$15,000 of bug fixes.

</MultipleChoice>

### Which Costs Are Capitalized {/* #which-costs-are-capitalized */}

<Picture name="software-code-sprint" />

Only three kinds of cost incurred during the application development stage are capitalized:

1. External direct costs of materials and services, such as fees paid to consultants and the cost of purchased software.
2. Payroll and payroll-related costs of employees who work directly on the project, to the extent of the time they spend on it.
3. Interest cost incurred during development, under the capitalized interest rules of ASC 835-20.

Several costs are expensed even when they are incurred during the application development stage. General and administrative overhead and the cost of reengineering business processes are expensed. **Data conversion** costs are expensed as well; the one exception is the cost to develop or obtain software that lets the new system access or convert old data, which is capitalized. Upgrades and enhancements are capitalized only if they add functionality the software did not have before; routine maintenance is expensed.

:::warning[Common Trap]

**Training costs are always expensed**, even when the training happens during the application development stage. The stage rule tells you when capitalization is possible, but only qualifying cost types are capitalized.

:::

<MultipleChoice id="MCQ-BAR-00479">

Grizzly Inc. is building a payroll system for its own use and has no plan to market it. The preliminary project stage, which cost \$25,000, is complete, and management has committed to funding the project, which it considers probable of completion. During the application development stage, Grizzly incurs these costs:

| Cost | Amount |
|---|--:|
| License for a software package bought from a vendor and built into the system | \$150,000 |
| Fees paid to consultants for coding interfaces | 220,000 |
| Software bought to convert data from the old system | 30,000 |
| Employee time spent cleansing and converting the old data | 45,000 |
| Interest cost capitalized under the capitalized interest rules | 12,000 |
| Reengineering the payroll department's business processes | 60,000 |
| Training payroll staff | 20,000 |

What amount should Grizzly capitalize as internal-use software?

- \$382,000
  > This expenses the data conversion software along with the other conversion costs. Software developed or bought to let the new system access or convert old data is the one conversion cost that is capitalized.
- [o] \$412,000
  > The vendor license, consultant fees, conversion software, and capitalized interest: \$150,000 + \$220,000 + \$30,000 + \$12,000.
- \$432,000
  > This adds the training. Training is expensed even when it happens during the application development stage.
- \$457,000
  > This adds the employee time spent cleansing and converting data. Data conversion is expensed, except for software that lets the new system access or convert old data.

During the application development stage, only external direct costs of materials and services, payroll costs of employees who work directly on the software, and capitalized interest are capitalized: \$150,000 + \$220,000 + \$30,000 + \$12,000 = \$412,000. The preliminary stage, the manual data conversion, the reengineering, and the training (\$150,000 in all) are expensed. A coming change to this guidance removes the project stages but keeps this list of qualifying costs, so the answer would not change.

```drawing
id: FIG-BAR-01171
# Software for the data counts, and hours on the data do not
text: Capitalized: $412,000: Vendor's package; Coding of interfaces; Conversion software; Interest. Expense: Cleansing the data; Changing how the department works; Training.
buckets
- Capitalized: $412,000
  - Vendor's package
  - Coding of interfaces
  - __Conversion software__
  - Interest
- Expense
  - __Cleansing the data__
  - Changing how the // department works
  - Training
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00480">

Polar Inc.'s internal-use inventory system has been in service for two years. In Year 3, management approved and committed to funding a new module that lets the system forecast demand, a function it did not have before. During Year 3, Polar incurred these costs on the system:

| Cost | Amount |
|---|---:|
| Outside programmers' fees for coding and testing the forecasting module | \$180,000 |
| Payroll of employees who coded the module, for time spent on it | 70,000 |
| Routine maintenance and minor bug fixes on the existing system | 40,000 |
| General and administrative overhead allocated to the module project | 15,000 |

What amount should Polar capitalize in Year 3?

- \$0
  > This expenses every cost incurred after the system went into service. An upgrade or enhancement that adds functionality the software did not have before is capitalized under the same rules as the original development.
- \$180,000
  > This capitalizes only the outside programmers' fees. Payroll of employees who work directly on the module is also capitalized, to the extent of the time they spend on it.
- [o] \$250,000
  > The outside programmers' fees and the direct payroll for the forecasting module, which adds new functionality: \$180,000 + \$70,000.
- \$290,000
  > This adds the routine maintenance and bug fixes. Only upgrades and enhancements that add functionality are capitalized; maintenance of the existing system is expensed.

Costs of an upgrade or enhancement are capitalized only if it adds functionality the software did not have before, and then only the qualifying kinds of cost: external direct costs, direct payroll, and interest. The forecasting module qualifies, so Polar capitalizes \$180,000 + \$70,000 = \$250,000. Routine maintenance (\$40,000) and overhead (\$15,000) are expensed.

```drawing
id: FIG-BAR-01172
# The forecasting module passes two tests
text: Questions in order. Does it add something the system could not do? If no: Upkeep, an expense: $40,000. Is it a direct cost of building that? If no: Overhead, an expense: $15,000. At the end: Capitalize $250,000.
fork
- Does it add something the system could not do? | No > Upkeep, an expense: $40,000
- Is it a direct cost of building that? | No > Overhead, an expense: $15,000
- (end) Capitalize $250,000
```

</MultipleChoice>

### Example: Bear Co. Builds an ERP System {/* #example-bear-co-builds-an-erp-system */}

Bear Co. incurs the following costs to develop a custom ERP system for its own use.

| Cost | Amount | Stage |
| --- | --: | --- |
| Feasibility study and vendor evaluation | \$50,000 | Preliminary project |
| External consultant (coding and configuration) | \$400,000 | Application development |
| Salaries of programmers working directly on the project | \$200,000 | Application development |
| Testing before go-live | \$80,000 | Application development |
| Training end users | \$60,000 | Post-implementation |
| Bug fixes and maintenance after launch | \$30,000 | Post-implementation |

The three application development costs are capitalized:

$$
\$400{,}000 + \$200{,}000 + \$80{,}000 = \$680{,}000
$$

Everything else (\$50,000 + \$60,000 + \$30,000 = \$140,000) is expensed.

```journal
Dr. Software (Internal Use)[a] 680,000
Dr. Software Development Expense[x] 140,000
Cr. Cash[a] 820,000
```

```drawing
id: FIG-BAR-00099
# Only the middle stage builds the asset
text: The $820,000 that Bear Co. spends on its ERP system, by stage. The $50,000 of the preliminary project stage is expense. The $680,000 of the application development stage is capitalized. The $90,000 after the system is in use, for training and maintenance, is expense.
timeline 0..12
- span gray 0..3 Preliminary
- span green 3..9 Application development
- span gray 9..12 In use
- 1.5 $50,000 ;; Expense
- 6 $680,000 ;; Capitalized
- 10.5 $90,000 ;; Expense
```

<MultipleChoice id="MCQ-BAR-00481">

Kodiak Corp. hired an outside consulting firm to help it build a custom inventory system for its own use. After the firm recommended a software package, management committed to funding the project and judged its completion probable. In Year 1, Kodiak paid the firm for these services:

| Service | Amount |
|---|---:|
| Evaluating alternative software packages and recommending one | \$60,000 |
| Configuring and coding the chosen package | 300,000 |
| Testing the configured system before it went live | 40,000 |
| Training Kodiak's warehouse staff | 45,000 |
| Supporting the system after it went live | 25,000 |

What amount of the fees should Kodiak capitalize as internal-use software?

- \$300,000
  > This expenses the testing. Testing before the software is ready for its intended use is part of the application development stage, so it is capitalized.
- [o] \$340,000
  > The configuration, coding, and testing done during the application development stage: \$300,000 + \$40,000.
- \$400,000
  > This adds the evaluation of alternative packages. Evaluating alternatives and selecting a vendor belong to the preliminary project stage, which is expensed even when an outside firm does the work.
- \$470,000
  > This capitalizes everything paid to the firm. A fee paid to an outsider is capitalized only if it is incurred during the application development stage and is not for training or maintenance.

The stage in which a cost is incurred decides its treatment, not who is paid. The firm's evaluation of packages is preliminary project work and is expensed. Configuring, coding, and testing the chosen package are application development work, capitalized as external direct costs: \$300,000 + \$40,000 = \$340,000. Training is always expensed, and support after go-live is post-implementation work, also expensed.

</MultipleChoice>

### Amortization {/* #amortization */}

<Picture name="laptops" />

Amortization begins when the software is ready for its intended use, whether or not it has actually been placed in service. Internal-use software is amortized on a **straight-line basis** over its estimated useful life, unless another systematic and rational basis better reflects how the software is used.

Bear Co.'s ERP system (\$680,000) is ready for use on January 1, Year 1. Its estimated useful life is 5 years with no residual value, so annual amortization is \$680,000 / 5 = \$136,000.

```journal
Dec 31, Year 1
Dr. Amortization Expense[x] 136,000
Cr. Accumulated Amortization (Software)[ca] 136,000
```

<MultipleChoice id="MCQ-BAR-00482">

Polar Inc. is building a warehouse management system for its own use. In the preliminary project stage, it spent \$30,000 evaluating vendors and technologies. After that stage ended and management committed to funding the project, which it considered probable of completion, Polar incurred these costs:

| Cost | Amount |
|---|---:|
| Fees paid to outside programmers for coding and testing | \$300,000 |
| Payroll of employees working directly on coding and testing | 180,000 |
| General and administrative overhead allocated to the project | 40,000 |
| Training warehouse staff to use the system | 25,000 |
| Converting and cleaning data from the old system | 35,000 |

The system was ready for its intended use on July 1, Year 1, and Polar amortizes it straight-line over 4 years with no residual value. What amount should Polar report as the carrying amount of the software in its December 31, Year 1, balance sheet?

- \$360,000
  > This takes a full year of amortization (\$120,000). Amortization begins when the software is ready for its intended use, July 1, so Year 1 has six months, \$60,000.
- [o] \$420,000
  > Polar capitalizes the outside programmers' fees and the direct payroll, \$480,000, and amortizes six months of it, \$480,000 ÷ 4 × 6/12 = \$60,000, leaving \$420,000.
- \$480,000
  > This records no amortization for Year 1. Amortization begins on July 1, when the software is ready for its intended use, not at the start of the next year.
- \$507,500
  > This capitalizes the overhead, training, and data conversion because they were incurred during development (\$580,000, less \$72,500 of amortization). Those costs are expensed whenever they occur.

Only three kinds of cost are capitalized for internal-use software: external direct costs of materials and services, payroll of employees who work directly on the project, and interest. Here that is \$300,000 + \$180,000 = \$480,000. The \$30,000 spent evaluating vendors and technologies comes before capitalization begins, and the \$100,000 of overhead, training, and data conversion is expensed even though it was incurred during development. Half a year of amortization (\$60,000) leaves a carrying amount of \$420,000. A coming change to this guidance removes the project stages, but it keeps this list of costs that qualify, so the answer would be the same.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00483">

Panda Industries capitalized \$720,000 of costs to develop a reporting system for its own use. On April 1, Year 1, all substantial testing was complete and the system was ready for its intended use, but a delayed office move kept Panda from placing it in service until October 1, Year 1. Panda amortizes the system straight-line over 6 years with no residual value. What amount of amortization should Panda report for Year 1?

- \$0
  > This waits for the first full year of use. Amortization begins when the software is ready for its intended use, April 1, Year 1, so Year 1 has nine months of it.
- \$30,000
  > This starts amortization when the system was placed in service on October 1. Amortization begins when the software is ready for its intended use, whether or not it has been placed in service.
- [o] \$90,000
  > Annual amortization of \$720,000 ÷ 6 = \$120,000, for the nine months from April 1 to December 31: \$120,000 × 9/12.
- \$120,000
  > This takes a full year of amortization. The system became ready for use on April 1, so Year 1 has only nine months.

Internal-use software is amortized from the date it is ready for its intended use, meaning all substantial testing is done, even if it is placed in service later. Annual straight-line amortization is \$720,000 ÷ 6 = \$120,000, and Year 1 includes nine months: \$120,000 × 9/12 = \$90,000.

```drawing
id: FIG-BAR-01173
# Amortization does not wait for the office move
text: A timeline. A period: Nine months: $90,000. January 1. April 1: Ready for use. October 1: In service. December 31.
timeline 0..12
- span green 3..12 Nine months: $90,000
- 0 w=340 January 1
- 3 w=340 April 1 ;; __Ready for use__
- 9 w=340 October 1 ;; In service
- 12 w=340 December 31
```

</MultipleChoice>

#### Software Completed in Modules {/* #software-completed-in-modules */}

Large systems are often built and switched on in pieces: an order-entry module in the spring, a billing module in the fall. ASC 350-40 looks at each module or component of a project separately. Amortization of a module begins when that module is ready for its intended use, meaning all substantial testing of it is complete, even if the company plans to place the whole system in service later, in stages that may run past the end of a reporting period.

The exception is a module that cannot do anything on its own. If a module's functionality depends entirely on the completion of other modules, its amortization begins only when both that module and the modules it depends on are ready for their intended use.

Suppose Bear Co. capitalizes \$240,000 for an inventory module that is ready on March 1, Year 1, and works on its own, and \$120,000 for a forecasting module that is ready on June 1 but can run only on data from a purchasing module that is ready on September 1. Each is amortized on a straight-line basis over 4 years. The inventory module is amortized from March 1: \$240,000 ÷ 4 × 10/12 = \$50,000 for Year 1. The forecasting module waits for the purchasing module and is amortized from September 1: \$120,000 ÷ 4 × 4/12 = \$10,000.

<MultipleChoice id="MCQ-BAR-00484">

Grizzly Inc. is developing a two-module sales system for its own use. The order-entry module, capitalized at \$600,000, was ready for its intended use on April 1, Year 1, and the billing module, capitalized at \$300,000, on October 1, Year 1. Each works on its own, but Grizzly will place both in service after its year-end close, on January 1, Year 2. It amortizes each module straight-line over 5 years with no residual value. What amount of amortization should Grizzly report for Year 1?

- \$0
  > This waits until the system is placed in service. Amortization begins when software is ready for its intended use, whether or not it is in service.
- \$45,000
  > This treats the system as one asset and starts amortizing both modules on October 1, when the last one was ready (\$900,000 ÷ 5 × 3/12). A module that works on its own is amortized from its own ready date.
- [o] \$105,000
  > The order-entry module for nine months (\$600,000 ÷ 5 × 9/12 = \$90,000) and the billing module for three months (\$300,000 ÷ 5 × 3/12 = \$15,000).
- \$135,000
  > This amortizes both modules from April 1 (\$900,000 ÷ 5 × 9/12). The billing module was not ready for its intended use until October 1.

ASC 350-40 applies the amortization rule module by module: each module is amortized from the date it is ready for its intended use, even if the system will be placed in service later. Both of Grizzly's modules work on their own, so the order-entry module is amortized for April through December, \$90,000, and the billing module for October through December, \$15,000. Year 1 amortization is \$90,000 + \$15,000 = \$105,000.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00485">

Panda Industries is building a production system for its own use. Its scheduling module, capitalized at \$240,000, was ready for its intended use on May 1, Year 1, but can operate only on data from the plant monitoring module, which was ready on September 1, Year 1. Panda will place the system in service on January 2, Year 2, and amortizes each module straight-line over 4 years with no residual value. What amount of amortization should Panda report for the scheduling module for Year 1?

- \$0
  > This waits until the system is placed in service in Year 2. Amortization begins when the module and the module it depends on are both ready for their intended use, September 1, Year 1.
- [o] \$20,000
  > The scheduling module depends entirely on the plant monitoring module, so its amortization begins on September 1, when both are ready: \$240,000 ÷ 4 × 4/12.
- \$40,000
  > This starts amortization on May 1, when the scheduling module itself was ready. A module whose functionality depends entirely on another module is not amortized until that module is ready too.
- \$60,000
  > This takes a full year of amortization. The module could not be used until the module it depends on was ready on September 1.

A module that works on its own is amortized from the date it is ready for its intended use. A module whose functionality depends entirely on other modules is amortized only once it and those modules are all ready. The scheduling module cannot run without the plant monitoring module, so its amortization begins on September 1: \$240,000 ÷ 4 = \$60,000 a year, times 4/12, or \$20,000 for Year 1. The planned in-service date does not matter.

```drawing
id: FIG-BAR-01174
# The scheduling module has to wait for its data
text: A timeline. A period: Ready, but waiting. A period: $20,000. January 1. May 1: Scheduling is ready. September 1: Monitoring is ready. December 31.
timeline 0..12
- span gray 4..8 Ready, but waiting
- span green 8..12 $20,000
- 0 w=340 January 1
- 4 w=340 May 1 ;; Scheduling is ready
- 8 w=340 September 1 ;; __Monitoring is ready__
- 12 w=340 December 31
```

</MultipleChoice>

### Impairment and Abandonment {/* #impairment-and-abandonment */}

<Picture name="old-computer" />

Internal-use software is a finite-lived asset, so it is tested for impairment under the **ASC 360** model for long-lived assets held and used. The test runs only when events suggest the carrying amount may not be recoverable, for example when the software is no longer expected to provide substantive service or when its use changes significantly. It has two steps:

1. **Recoverability.** Compare the carrying amount with the **undiscounted** future cash flows expected from the asset. If the carrying amount is higher, the asset is impaired.
2. **Measurement.** The impairment loss is the carrying amount minus **fair value**.

Suppose Bear Co. later changes strategy. The ERP system has a carrying amount of \$420,000, expected undiscounted cash flows of \$350,000, and a fair value of \$300,000. Because \$420,000 exceeds \$350,000, the asset fails the recoverability test, and the loss is \$420,000 - \$300,000 = \$120,000.

```journal
Dr. Impairment Loss[lo] 120,000
Cr. Accumulated Amortization (Software)[ca] 120,000
```

The \$300,000 becomes the new cost basis and is amortized over the remaining useful life. The loss is never reversed. Keep this two-step model separate from the goodwill test in ASC 350-20, which is a single comparison of a reporting unit's fair value with its carrying amount.

If a project is **abandoned** before the software is ready for use, the capitalized costs are written off, because uncompleted software is presumed to have no fair value. Polar Inc., for example, had capitalized \$250,000 on a project it abandons:

```journal
Dr. Loss on Abandoned Software[lo] 250,000
Cr. Software (Internal Use)[a] 250,000
```

:::note[Coming change: ASU 2025-06]

ASU 2025-06 (issued September 2025) removes the project stages from ASC 350-40. Under the new model, capitalization starts when management has authorized and committed to funding the project and it is probable the project will be completed and the software will perform its intended function. That threshold is not met while significant development uncertainty remains: novel or unproven features that coding and testing have not yet resolved, or performance requirements that have not been identified or are still being substantially revised. The ASU also moves the website development guidance of ASC 350-50 into ASC 350-40. It is effective for annual periods beginning after December 15, 2027, and is eligible for testing starting January 1, 2028. Through December 31, 2027, the three-stage model in this chapter is the tested rule.

:::

<MultipleChoice id="MCQ-BAR-00486">

At December 31, Year 3, Bear Co. reviews three internal-use software projects. Changes in how Bear uses the two systems in service indicate that their carrying amounts may not be recoverable.

| Software | Facts |
|---|---|
| Customer relationship system, in service | Carrying amount \$600,000; expected undiscounted cash flows \$650,000; fair value \$480,000 |
| Warehouse system, in service | Carrying amount \$200,000; expected undiscounted cash flows \$150,000; fair value \$130,000 |
| Human resources system, under development | Capitalized costs \$250,000; in December, Bear stopped the project, and completion is no longer probable |

What total impairment and abandonment loss should Bear recognize for Year 3?

- \$70,000
  > This keeps the abandoned project's costs on the books. When completion is no longer probable, uncompleted software is presumed to have no fair value, so its capitalized costs are written off.
- \$300,000
  > This measures the warehouse system's loss against its undiscounted cash flows (\$50,000). Undiscounted cash flows decide only whether an asset is impaired; the loss is carrying amount less fair value.
- [o] \$320,000
  > The warehouse system fails the recoverability test and is written down to fair value (\$70,000), and the abandoned project is written off (\$250,000).
- \$440,000
  > This also writes the customer relationship system down to fair value. Its undiscounted cash flows exceed its carrying amount, so it passes the recoverability test and no loss is recognized.

Internal-use software in service is tested under ASC 360: first recoverability, comparing the carrying amount with undiscounted cash flows, then a loss measured as carrying amount less fair value. The customer relationship system's \$650,000 of cash flows recovers its \$600,000 carrying amount, so it is not impaired. The warehouse system's \$150,000 does not recover \$200,000, so the loss is \$200,000 - \$130,000 = \$70,000. The abandoned project is written off in full. The total is \$70,000 + \$250,000 = \$320,000.

```drawing
id: FIG-BAR-01175
# Undiscounted cash flows decide who takes a loss
text: A table. Customer system, Carrying amount: $600; Cash flows: $650; Fair value: $480; Loss: None. Warehouse system, Carrying amount: 200; Cash flows: 150; Fair value: 130; Loss: $70. Project stopped, Carrying amount: 250; Loss: 250. Total, Loss: $320.
table In thousands | Carrying amount | Cash flows | Fair value | Loss
- Customer system | $600 | __$650__ | $480 | None
- Warehouse system | 200 | 150 | 130 | $70
- Project stopped | 250 | | | 250
- (total) Total | | | | $320
[phone]
table In thousands | Cost left | Cash flows | Loss
- Customers | $600 | __$650__ | None
- Warehouse | 200 | 150 | $70
- Stopped | 250 | | 250
- (total) Total | | | $320
small The warehouse system's fair value is $130,000.
```

</MultipleChoice>

### Marketing Software Built for Internal Use {/* #marketing-software-built-for-internal-use */}

<Picture name="catalog" />

Sometimes a company finishes a system for its own use and then finds that other companies would pay to use it too. If a substantive plan to market the software exists or is being developed while the software is being built, the project falls under ASC 985-20 instead, as the scope section explains. But when the decision to market comes only after development is complete, the software remains internal-use software, and ASC 350-40 limits the profit the company can report on licensing it.

The rule is that the proceeds from licensing the software, net of the direct incremental costs of marketing it (such as commissions, software reproduction costs, warranty and service obligations, and installation costs), are applied against the software's carrying amount. No profit is recognized until the net proceeds and amortization together have reduced the carrying amount to zero. After that, further proceeds are recognized as revenue as they are earned.

Suppose Grizzly Inc.'s warehouse system has a carrying amount of \$200,000 when Grizzly licenses it to another company for \$150,000 and pays a \$10,000 sales commission. The \$140,000 of net proceeds reduces the carrying amount to \$60,000, and Grizzly reports no revenue:

```journal
Dr. Cash[a] 140,000
Cr. Software (Internal Use)[a] 140,000
```

Grizzly keeps amortizing the remaining \$60,000 over the rest of the system's useful life.

<MultipleChoice id="MCQ-BAR-00487">

Panda Industries developed a logistics system for its own use, with no plan to market it. The system's carrying amount was \$600,000 on January 1, Year 3. On December 31, Year 3, after recording \$150,000 of amortization for the year, Panda licensed the system to three other companies for \$520,000 in total and paid \$40,000 of sales commissions and reproduction costs. What amount of revenue should Panda recognize from the licenses in Year 3?

- \$0
  > This compares the net proceeds with the carrying amount at the start of the year. Year 3 amortization had already reduced the carrying amount to \$450,000, so the net proceeds more than cover it.
- [o] \$30,000
  > Net proceeds of \$480,000 (\$520,000 - \$40,000) first reduce the \$450,000 carrying amount to zero, and the remaining \$30,000 is revenue.
- \$70,000
  > This applies the gross proceeds against the carrying amount. The direct incremental costs of marketing, such as commissions and reproduction costs, are deducted first.
- \$480,000
  > This reports the net proceeds as revenue, as for software developed to be sold. Proceeds from licensing internal-use software first reduce its carrying amount to zero.

When a company decides to market internal-use software only after development is complete, the license proceeds, net of direct incremental marketing costs, are applied against the software's carrying amount, and no profit is recognized until net proceeds and amortization have reduced the carrying amount to zero. After Year 3 amortization, the carrying amount is \$600,000 - \$150,000 = \$450,000. Net proceeds of \$520,000 - \$40,000 = \$480,000 reduce it to zero and leave \$30,000 of revenue.

```drawing
id: FIG-BAR-01176
# Nothing is revenue until the software's cost is covered
text: A bar. Net proceeds from the licenses: $480,000: $450,000 (takes the carrying amount to zero) and $30,000 (revenue).
stack max=480000 Net proceeds from the licenses: $480,000
- gray 450000 $450,000 ;; Takes the carrying amount to zero
- green 30000 $30,000 ;; Revenue
```

</MultipleChoice>

---

## Part 2: Software to Be Sold, Leased, or Marketed (ASC 985-20) {/* #part-2-software-to-be-sold-leased-or-marketed-asc-985-20 */}

### Scope and Technological Feasibility {/* #scope-and-technological-feasibility */}

<Picture name="test-center" />

ASC 985-20 applies to software a company develops (or buys and modifies) with the intent to **sell, lease, or otherwise market** it. The central milestone is **technological feasibility**: the point at which the company has shown that the product can be built to meet its design specifications. All costs incurred to establish technological feasibility are research and development under ASC 730 and are expensed.

Technological feasibility is established when the company has completed either:

- a **detailed program design**, or
- if it does not use a detailed program design, a **working model** that has been tested and confirmed to be consistent with the product design.

Capitalization then continues until the product is **available for general release** to customers. Costs after general release are expensed, and amortization of the capitalized amount begins.

```mermaid
%% FIG-BAR-00100
graph LR
    A["Before technological<br/>feasibility<br/>Expense as R&D"] --> B["Feasibility to<br/>general release<br/>Capitalize"]
    B --> C["After general<br/>release<br/>Amortize"]
    style A fill:#ffd2cc,stroke:#333
    style B fill:#b4efbf,stroke:#333
    style C fill:#c2e2ff,stroke:#333
```

In practice, many companies reach technological feasibility only at the working-model stage, very close to release, so little is capitalized. On the exam, your job is to place each cost on the correct side of the two milestones.

<RealExample logos="microsoft" title="Windows Vista, proven just before its release">

Microsoft's annual report for fiscal year 2007 says that technological feasibility "is reached after all high-risk development issues have been resolved through coding and testing" and that this is "generally shortly before the products are released to manufacturing" ([Form 10-K](https://www.sec.gov/Archives/edgar/data/789019/000119312507170817/d10k.htm)). Windows Vista and the 2007 Microsoft Office system got there in the second quarter of that year, and Microsoft capitalized about \$120 million of software development costs. Whatever a company spends before that point, while the product might still fail, is charged to expense.

</RealExample>

<MultipleChoice id="MCQ-BAR-00488">

Grizzly Inc. is developing an accounting application to sell to small businesses. It uses a detailed program design, which it completed on May 31, Year 1, with all high-risk development issues resolved. It completed a working model on September 30, Year 1, and the product was available for general release on December 1, Year 1. Grizzly's Year 1 costs were:

| Cost | Amount |
|---|---:|
| Planning and product design, January through March | \$90,000 |
| Preparing the detailed program design, April and May | 60,000 |
| Coding and testing, June through September | 300,000 |
| Coding and testing, October and November | 120,000 |
| Customer support, December | 20,000 |

What amount should Grizzly capitalize as software development costs?

- \$120,000
  > This treats the working model as the point of technological feasibility. A company that uses a detailed program design reaches technological feasibility when that design is complete, May 31.
- \$300,000
  > This stops capitalizing when the working model is complete. Capitalization continues until the product is available for general release, December 1.
- [o] \$420,000
  > The coding and testing from June through November, between the completed detailed program design and general release: \$300,000 + \$120,000.
- \$480,000
  > This adds the cost of preparing the detailed program design. Costs incurred to establish technological feasibility are research and development expense.

Under ASC 985-20, technological feasibility is established by a completed detailed program design or, if the company does not use one, a working model. Grizzly uses a detailed program design, so feasibility came on May 31. Costs from then until general release on December 1 are capitalized: \$300,000 + \$120,000 = \$420,000. The \$150,000 of planning and design work before May 31 is research and development expense, and customer support after release is expensed.

```drawing
id: FIG-BAR-01177
# The detailed design comes first, so May starts the clock
text: A timeline. A period: Research and development. A period: Capitalized: $420,000. May 31: Detailed design. September 30: Working model. December 1: Release.
timeline 0..12
- span gray 0..5 Research and development
- span green 5..11 Capitalized: $420,000
- 5 w=400 May 31 ;; __Detailed design__
- 9 w=340 September 30 ;; Working model
- 11 ^ w=340 December 1 ;; Release
```

</MultipleChoice>

#### Purchased Software to Be Sold {/* #purchased-software-to-be-sold */}

<Picture name="puzzles" />

A company that sells software does not always write every line itself. It may buy a finished component from another developer to build into its product, or buy an unfinished program to complete and sell. ASC 985-20 treats the cost of purchased software that has no alternative future use the same way it treats internal development costs: if technological feasibility has been established when the company buys the software, the cost is capitalized; if it has not, the cost is research and development expense. If the purchased software does have an alternative future use, in other projects or in the company's operations, its cost is capitalized when it is bought and accounted for according to that use.

So a price paid to an outsider does not escape the milestone test. Suppose Bear Co. pays \$80,000 for a tax-calculation engine that has been fully designed, coded, and tested against its specifications, to build into a product it sells. Technological feasibility already exists, so the \$80,000 is capitalized with Bear's other software costs and amortized after the product's general release. If Bear had instead paid \$80,000 for a half-finished prototype with no other use, the payment would be research and development expense, just as Bear's own coding of a prototype would be. Costs Bear incurs afterward to finish the product follow the usual rule: expensed until technological feasibility, capitalized from then until general release.

<MultipleChoice id="MCQ-BAR-00489">

Grizzly Inc. develops accounting software to sell. During Year 1 it made three purchases:

| Purchase | Cost |
|---|---:|
| A reporting component, already designed, coded, and tested against its specifications, to build into Grizzly's product | \$200,000 |
| An early prototype of a payroll program that has not reached technological feasibility and has no other use | 150,000 |
| A testing tool that Grizzly will use on all of its current and future development projects | 90,000 |

What amount of these purchases should Grizzly capitalize?

- \$0
  > This charges every purchase to research and development. Purchased software is research and development expense only when it has no alternative future use and has not reached technological feasibility.
- \$90,000
  > This capitalizes the testing tool but expenses the reporting component. Purchased software that had reached technological feasibility when it was bought is capitalized, like internal costs incurred after feasibility.
- \$200,000
  > This expenses the testing tool. Purchased software with an alternative future use, such as a tool used on many projects, is capitalized when bought and accounted for according to its use.
- [o] \$290,000
  > The reporting component, which had reached technological feasibility when bought, and the testing tool, which has an alternative future use: \$200,000 + \$90,000.

Purchased software to be sold that has no alternative future use is accounted for like internally developed software: capitalized if technological feasibility has been established at purchase, and research and development expense if it has not. Purchased software with an alternative future use is capitalized and accounted for according to its use. Grizzly capitalizes the component and the testing tool, \$200,000 + \$90,000 = \$290,000, and charges the \$150,000 prototype to research and development expense.

```drawing
id: FIG-BAR-01178
# Only the unfinished prototype is an expense
text: Questions in order. Could it serve other future uses? If yes: Asset: tool, $90,000. Is it technologically feasible? If no: Expense: prototype, $150,000. At the end: Asset: component, $200,000.
fork
- Could it serve other future uses? | Yes > Asset: tool, $90,000
- Is it technologically feasible? | No > __Expense: prototype, $150,000__
- (end) Asset: component, $200,000
```

</MultipleChoice>

### Which Costs Are Capitalized {/* #which-costs-are-capitalized-1 */}

<Picture name="master-copy" />

Between technological feasibility and general release, the costs of producing the **product masters** are capitalized. A product master is the completed version of the software, documentation, and training materials, ready for copying. Coding and testing done after technological feasibility are part of this cost.

Three kinds of cost are not capitalized as software:

- Costs before technological feasibility are research and development expense.
- Costs of **duplicating** the software, documentation, and training materials from the product masters, and of **physically packaging** the product, are inventory costs. They become cost of sales when the units are sold.
- **Maintenance and customer support** after release are expensed.

<MultipleChoice id="MCQ-BAR-00490">

Kodiak Corp. develops a scheduling application to sell to customers. It does not prepare a detailed program design. It completed a working model, tested and confirmed to be consistent with the product design, on March 31, Year 1, and the product was available for general release on September 30, Year 1. Kodiak's Year 1 costs were:

| Cost | Amount |
|---|--:|
| Planning and concept design, before March 31 | \$120,000 |
| Coding and testing the working model, before March 31 | 80,000 |
| Coding after March 31 | 250,000 |
| Testing after March 31, before release | 90,000 |
| Documentation and training materials for the product masters, before release | 30,000 |
| Duplicating and packaging copies for customers, after release | 40,000 |
| Customer support, after release | 35,000 |

What amount should Kodiak capitalize as software development costs?

- [o] \$370,000
  > The coding (\$250,000), testing (\$90,000), and product master documentation (\$30,000) incurred between technological feasibility and general release.
- \$405,000
  > This adds customer support. Maintenance and customer support after release are expensed as incurred.
- \$410,000
  > This adds duplicating and packaging. Those costs come after the product masters are finished; they are inventory costs, charged to cost of sales as units are sold.
- \$450,000
  > This adds the cost of coding and testing the working model. Costs incurred to establish technological feasibility are research and development expense, even when they are coding and testing.

Under ASC 985-20, technological feasibility comes from a detailed program design or, without one, a working model; Kodiak's came on March 31. Costs of producing the product masters between that date and general release are capitalized: \$250,000 + \$90,000 + \$30,000 = \$370,000. The \$200,000 incurred before March 31 is research and development expense, duplication and packaging are inventory, and customer support is expensed.

</MultipleChoice>

### Example: Bear Co. Develops Tax Software for Sale {/* #example-bear-co-develops-tax-software-for-sale */}

Bear Co. develops a tax preparation product and incurs these costs:

| Cost | Amount | Timing |
| --- | --: | --- |
| Product planning and concept design | \$100,000 | Before technological feasibility |
| Coding and testing of an early prototype | \$300,000 | Before technological feasibility |
| *Working model completed (technological feasibility)* | | *Milestone* |
| Coding and testing after the working model | \$200,000 | Before general release |
| Final documentation and training materials | \$40,000 | Before general release |
| *Product available for general release* | | *Milestone* |
| Duplicating and packaging copies for customers | \$25,000 | After general release |
| Customer support | \$50,000 | After general release |

The two costs before the working model (\$400,000) are R&D expense. The two costs between the milestones (\$240,000) are capitalized. Duplication and packaging (\$25,000) go to inventory, and customer support (\$50,000) is expensed.

```journal
Dr. Research and Development Expense[x] 400,000
Dr. Capitalized Software Costs[a] 240,000
Dr. Inventory[a] 25,000
Dr. Customer Support Expense[x] 50,000
Cr. Cash[a] 715,000
```

```drawing
id: FIG-BAR-00101
# A third of the cost of Bear's tax software is an asset
text: The $715,000 that Bear Co. spends on its tax software. The $400,000 before the working model is research and development expense. The $240,000 between the working model and general release is capitalized. After release, $25,000 of copies goes to inventory, and $50,000 of customer support is expense.
stack max=715000 Bear Co.'s tax software: $715,000
- gray 400000 $400,000 ;; Before the working model
- green 240000 $240,000 ;; Capitalized
- dark 75000 $75,000 ;; After release
```

### Amortization {/* #amortization-1 */}

<Picture name="which-one" />

Amortization begins when the product is available for general release. Each year, amortization is the **greater of** two amounts:

1. **Revenue-based:** the unamortized cost at the start of the year times the ratio of current-year gross revenue to the total of current and expected future gross revenue.
2. **Straight-line:** the unamortized cost at the start of the year divided by the remaining estimated economic life (including the current year).

$$
\text{Amortization} = \max\left(\text{Unamortized cost} \times \frac{\text{Current revenue}}{\text{Current + future revenue}},\; \frac{\text{Unamortized cost}}{\text{Remaining life}}\right)
$$

The straight-line amount acts as a floor, so the asset is never amortized more slowly than evenly over its life. When a product earns most of its revenue early, the revenue-based amount wins.

Continuing the example, Bear Co.'s \$240,000 of capitalized cost has a 4-year economic life. At release, it expects total revenue of \$1,200,000. Actual revenue is \$480,000 in Year 1 and \$360,000 in Year 2, and the estimate of total revenue does not change.

| | Year 1 | Year 2 |
| --- | --- | --- |
| Unamortized cost, beginning of year | \$240,000 | \$144,000 |
| Revenue ratio | \$480,000 / \$1,200,000 = 40% | \$360,000 / \$720,000 = 50% |
| Revenue-based amount | \$96,000 | \$72,000 |
| Straight-line amount | \$240,000 / 4 = \$60,000 | \$144,000 / 3 = \$48,000 |
| **Amortization (greater)** | **\$96,000** | **\$72,000** |
| Unamortized cost, end of year | \$144,000 | \$72,000 |

In Year 2 the denominator is the \$720,000 of revenue still expected at the start of the year (\$1,200,000 - \$480,000), and the straight-line amount spreads the remaining cost over the remaining 3 years. Working from the unamortized balance this way keeps total amortization equal to the capitalized cost. The Year 1 entry:

```journal
Dec 31, Year 1
Dr. Amortization Expense[x] 96,000
Cr. Accumulated Amortization (Software)[ca] 96,000
```

```drawing
id: FIG-BAR-00102
# The revenue-based amount wins in both years
text: Two ways to amortize Bear Co.'s tax software. In Year 1 the revenue-based amount is $96,000 and the straight-line amount $60,000. In Year 2 they are $72,000 and $48,000. Bear records the greater one each year, so $96,000 and then $72,000.
columns h=340 $
- (legend) green Revenue-based
- (legend) gray Straight-line
- Year 1 | 96000 | 60000
- Year 2 | 72000 | 48000
[phone]
columns h=340 $
- (legend) green Revenue-based
- (legend) gray Straight-line
- Year 1 | 96 | 60
- Year 2 | 72 | 48
small In thousands
```

<MultipleChoice id="MCQ-BAR-00491">

Polar Inc. develops software to sell. It capitalized \$900,000 of costs incurred between technological feasibility and the product's general release on January 1, Year 1. At release, Polar estimated an economic life of 4 years and total gross revenue of \$3,000,000. Revenue was \$1,200,000 in Year 1 and \$360,000 in Year 2, and the estimate of total revenue did not change. What amount of amortization should Polar recognize for Year 2?

- \$64,800
  > This applies Year 2's revenue to the original \$3,000,000 estimate (12% of \$540,000). Each year's ratio uses the revenue still expected at the start of that year, \$1,800,000 for Year 2.
- \$108,000
  > This is the revenue-based amount, \$540,000 × (\$360,000 ÷ \$1,800,000). Amortization is the greater of that amount and the straight-line amount.
- \$135,000
  > This spreads the unamortized cost over the original 4-year life. At the start of Year 2, only 3 years of the economic life remain.
- [o] \$180,000
  > The unamortized cost at the start of Year 2 is \$540,000 (\$900,000 less Year 1's \$360,000). Straight-line over the 3 remaining years gives \$180,000, more than the \$108,000 revenue-based amount.

In Year 1, the revenue-based amount, \$900,000 × (\$1,200,000 ÷ \$3,000,000) = \$360,000, exceeds the straight-line \$225,000, so amortization is \$360,000 and \$540,000 remains. In Year 2, the revenue-based amount is \$540,000 × 20% = \$108,000, because \$360,000 is 20% of the \$1,800,000 still expected. The straight-line amount is \$540,000 ÷ 3 = \$180,000. The straight-line amount is a floor, so Year 2 amortization is \$180,000, leaving \$360,000 to amortize over Years 3 and 4.

```drawing
id: FIG-BAR-01179
# Straight-line takes over when revenue falls
text: Columns. Year 1: $360,000 (Revenue-based), $225,000 (Straight-line). Year 2: $108,000 (Revenue-based), $180,000 (Straight-line).
columns h=340 $
- (legend) green Revenue-based
- (legend) gray Straight-line
- Year 1 | 360000 | 225000
- Year 2 | 108000 | 180000
[phone]
table Amortization | Revenue-based | Straight-line
- Year 1 | __$360,000__ | $225,000
- Year 2 | 108,000 | __180,000__
```

</MultipleChoice>

#### When the Revenue Estimate Changes {/* #when-the-revenue-estimate-changes */}

<Picture name="trend" />

Estimates of future revenue rarely hold still. A competitor's launch can cut them, and a strong first year can raise them. ASC 985-20 absorbs a change through the revenue-based ratio, prospectively: each year's ratio is current gross revenue divided by current gross revenue plus the anticipated future gross revenue under the latest estimate, and it is applied to the unamortized cost at the start of the year. The straight-line floor still applies, using the remaining estimated economic life. Amortization already recorded in earlier years is not restated.

Return to Bear Co.'s tax product. At the start of Year 2 its unamortized cost is \$144,000, with three years of economic life left. Suppose Year 2 revenue is \$360,000, as expected, but at the end of Year 2 Bear cuts its estimate of revenue for Years 3 and 4 from \$360,000 to \$240,000. The Year 2 ratio becomes \$360,000 ÷ (\$360,000 + \$240,000) = 60%, so the revenue-based amount is \$144,000 × 60% = \$86,400. That exceeds the straight-line \$48,000, so Year 2 amortization is \$86,400, and \$57,600 remains. A lower revenue estimate speeds up amortization, but it does not by itself mean the asset is impaired; the net realizable value test below still applies at each balance sheet date.

<MultipleChoice id="MCQ-BAR-00492">

Kodiak Corp. capitalized \$700,000 of costs for a software product that it sells, released on January 1, Year 1, with an estimated economic life of 4 years and total revenue of \$2,000,000. Revenue was \$800,000 in Year 1 and \$300,000 in Year 2. At the end of Year 2, Kodiak cut its estimate of revenue for Years 3 and 4 to \$300,000 and expected \$40,000 of costs to complete and dispose of the product. What amount of amortization should Kodiak recognize for Year 2?

- \$140,000
  > This keeps the original estimate, under which \$1,200,000 of revenue was still expected at the start of Year 2. The revenue-based amount would then be 25%, below the straight-line floor of \$420,000 ÷ 3. The ratio uses the latest estimate of future revenue.
- \$175,000
  > This is straight-line amortization of the original cost over the original life, the method for internal-use software. Software to be sold is amortized at the greater of the revenue-based and straight-line amounts, applied to the unamortized cost.
- [o] \$210,000
  > The unamortized cost at the start of Year 2 is \$420,000 (\$700,000 less Year 1's \$280,000). Year 2 revenue is 50% of current and expected future revenue (\$300,000 ÷ \$600,000), and \$420,000 × 50% exceeds the straight-line \$140,000.
- \$350,000
  > This applies the Year 2 ratio to the original \$700,000 cost. The ratio is applied to the unamortized cost at the start of the year.

In Year 1, the revenue-based amount, \$700,000 × (\$800,000 ÷ \$2,000,000) = \$280,000, exceeds the straight-line \$175,000, leaving \$420,000. In Year 2, the ratio uses the revised estimate: \$300,000 ÷ (\$300,000 + \$300,000) = 50%, so the revenue-based amount is \$420,000 × 50% = \$210,000. The straight-line amount is \$420,000 ÷ 3 = \$140,000. Amortization is the greater, \$210,000. The remaining \$210,000 is below the net realizable value of \$300,000 - \$40,000 = \$260,000, so no write-down is needed.

```drawing
id: FIG-BAR-01180
# A lower forecast makes Year 2 a larger share
text: Bars to compare. Year 2 and later, by the first estimate: $300,000, or 25% and $900,000 (years 3 and 4). By the new estimate: $300,000, or 50% and $300,000 (years 3 and 4).
stack max=1200000 Year 2 and later, by the first estimate
- green 300000 $300,000, or 25%
- gray 900000 $900,000 ;; Years 3 and 4
stack max=1200000 By the new estimate
- green 300000 $300,000, or __50%__
- gray 300000 $300,000 ;; Years 3 and 4
```

</MultipleChoice>

### Impairment: The Net Realizable Value Test {/* #impairment-the-net-realizable-value-test */}

At **each balance sheet date**, the company compares the unamortized capitalized cost with the product's **net realizable value (NRV)**: the estimated future gross revenue from the product, minus the estimated future costs of completing and disposing of it (including maintenance and customer support). Any excess of cost over NRV is written off. The reduced amount becomes the new cost basis and is not written back up later.

<Picture name="rival-release" />

Polar Inc. has a software product with unamortized capitalized cost of \$180,000. After a competitor releases a better product, Polar Inc. expects \$200,000 of remaining revenue and \$90,000 of remaining costs. NRV is \$200,000 - \$90,000 = \$110,000, so the write-down is \$180,000 - \$110,000 = \$70,000.

```journal
Dr. Loss on Software Write-Down[lo] 70,000
Cr. Capitalized Software Costs[a] 70,000
```

```drawing
id: FIG-BAR-00103
# The software is carried at what it can still earn
text: Polar Inc.'s software product. The revenue still expected is $200,000, which is $90,000 of remaining costs and $110,000 of net realizable value. The unamortized cost is $180,000, so $110,000 stays on the balance sheet and $70,000 is written off.
stack max=200000 Revenue still expected: $200,000
- green 110000 $110,000 ;; Net realizable value
- gray 90000 $90,000 ;; Remaining costs
stack max=200000 Unamortized cost: $180,000
- green 110000 $110,000 ;; Stays
- dark 70000 $70,000 ;; Written off
```

<MultipleChoice id="MCQ-BAR-00493">

Polar Inc. capitalized \$1,200,000 of costs for a software product that it sells, released on January 1, Year 1, with an estimated economic life of 5 years and total revenue of \$3,000,000. Year 1 revenue was \$400,000. In December, Year 1, Polar cut its estimate of later revenue to \$600,000, with future costs of \$60,000 to sell and distribute the product and \$240,000 for maintenance and customer support. What amount should Polar report as the carrying amount of the software costs in its December 31, Year 1, balance sheet?

- [o] \$300,000
  > After Year 1 amortization of \$480,000, the unamortized cost of \$720,000 exceeds net realizable value of \$600,000 - \$60,000 - \$240,000 = \$300,000, so it is written down to \$300,000.
- \$540,000
  > This leaves maintenance and customer support out of net realizable value. The test subtracts all estimated future costs of completing and disposing of the product, including maintenance and support.
- \$600,000
  > This compares the unamortized cost with gross future revenue. Net realizable value is future revenue less the future costs of completing and disposing of the product.
- \$720,000
  > This records Year 1 amortization but skips the net realizable value test, which is required at each balance sheet date.

Year 1 amortization uses the latest revenue estimate. The revenue-based amount is \$1,200,000 × \$400,000 ÷ (\$400,000 + \$600,000) = \$480,000, more than the straight-line \$1,200,000 ÷ 5 = \$240,000, so amortization is \$480,000, leaving \$720,000. Net realizable value is \$600,000 - \$60,000 - \$240,000 = \$300,000, so Polar writes off \$420,000. The \$300,000 becomes the new cost basis and is not written back up later. Amortizing with the original estimate would leave more cost on the books, but the write-down would bring it to the same \$300,000.

</MultipleChoice>

---

## Presentation {/* #presentation */}

Capitalized internal-use software is reported with intangible assets or with property and equipment, and its amortization follows the function the software supports (for example, selling and administrative expense). Capitalized software to be sold is usually a separate noncurrent asset, and its amortization is charged to cost of sales or a similar expense. Impairment losses are reported in operating income, and costs incurred before technological feasibility are included in R&D expense.

<MultipleChoice id="MCQ-BAR-00494">

Bear Co. has capitalized costs for two software products: an expense-reporting system that its administrative staff uses, and a tax preparation product that it sells to customers. In which income statement line should Bear report the amortization of the expense-reporting system and of the tax product, respectively?

- Cost of sales; selling and administrative expense
  > This reverses the two. Amortization of internal-use software follows the function the software supports, and amortization of software sold to customers is charged to cost of sales.
- Research and development expense; cost of sales
  > Amortization of internal-use software is not research and development. It follows the function the software supports, here administration.
- Selling and administrative expense; research and development expense
  > Research and development expense includes the costs a seller incurs before technological feasibility. Once costs are capitalized, their amortization is charged to cost of sales or a similar expense.
- [o] Selling and administrative expense; cost of sales
  > The expense-reporting system supports administration, so its amortization is an administrative expense; the tax product's amortization is a cost of the product sold.

Amortization of capitalized internal-use software is reported with the function the software supports, so an administrative system's amortization is part of selling and administrative expense. Capitalized software to be sold is usually a separate noncurrent asset, and its amortization is charged to cost of sales or a similar expense. Research and development expense holds only the costs incurred before technological feasibility.

</MultipleChoice>

## Summary {/* #summary */}

| Question | Internal use (ASC 350-40) | For sale (ASC 985-20) |
| --- | --- | --- |
| When does capitalization start? | Preliminary stage complete, management commits to funding, completion is probable | Technological feasibility (detailed program design or working model) |
| When does it stop? | Software is substantially complete and ready for intended use | Product is available for general release |
| What is capitalized? | External direct costs, direct payroll, and interest during application development | Costs of the product masters, including coding and testing after feasibility |
| What is always expensed? | Preliminary stage costs, training, overhead, data conversion | Costs before feasibility (R&D), maintenance and support |
| How is it amortized? | Straight-line over useful life | Greater of revenue-based or straight-line, applied to the unamortized cost |
| How is impairment tested? | ASC 360: recoverability, then fair value, when indicators exist | NRV test at each balance sheet date |
| Can impairment be reversed? | No | No |

The deciding question is always **purpose**. Software built for the company's own use follows ASC 350-40 and is capitalized during application development. Software built to sell follows ASC 985-20 and is capitalized only after technological feasibility.

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-BAR-00495">

Polar Inc. is developing a purchasing system for its own use. The preliminary project stage ended on March 31, Year 1. On April 1, management committed to funding the project, which it judged probable of completion, and the system was ready for its intended use on October 1. Year 1 payroll costs included:

| Payroll cost | Amount |
|---|---:|
| Programmer, evaluating alternative technologies, January through March | \$30,000 |
| Programmer, coding the system, April through September | 60,000 |
| Systems analyst, April through September; she spent half her time testing the system and half on unrelated work | 48,000 |
| Trainer, training users in October | 5,000 |
| IT director, managing all of Polar's IT operations | 150,000 |

What amount of payroll cost should Polar capitalize for the system in Year 1?

- [o] \$84,000
  > The programmer's coding from April through September (\$60,000) and the half of the analyst's time spent testing the system (\$48,000 × 50% = \$24,000).
- \$89,000
  > This adds the trainer's salary. Training is always expensed, and this training also came after the system was ready for its intended use.
- \$108,000
  > This capitalizes all of the analyst's salary for April through September. Payroll is capitalized only to the extent of the time an employee spends directly on the project.
- \$114,000
  > This adds the programmer's January through March salary. Evaluating alternative technologies is preliminary project stage work, which is expensed.

Payroll of employees who work directly on internal-use software is capitalized during the application development stage, to the extent of the time they spend on the project. Polar's application development stage ran from April 1, when management committed to funding, to October 1, when the system was ready for its intended use. Coding and testing in that period qualify: \$60,000 + \$24,000 = \$84,000. The preliminary stage payroll, the training, the analyst's unrelated work, and the IT director's general oversight are expensed.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00496">

Bear Co. capitalized \$900,000 of costs for a system for its own use, which it has amortized straight-line since January 1, Year 1, over 6 years with no residual value. At December 31, Year 3, after that year's amortization, a change in use indicates that the carrying amount may not be recoverable. Undiscounted future cash flows are \$390,000, fair value is \$300,000, and the remaining useful life is still 3 years. What amount of amortization should Bear recognize for Year 4?

- \$50,000
  > This spreads the new cost basis over the original 6-year life. After an impairment, the written-down amount is amortized over the remaining useful life, 3 years.
- [o] \$100,000
  > The system is written down to its \$300,000 fair value at the end of Year 3, and that new cost basis is amortized over the 3 remaining years.
- \$130,000
  > This writes the system down to its undiscounted cash flows (\$390,000 ÷ 3). Undiscounted cash flows only decide whether the asset is impaired; the loss is measured against fair value.
- \$150,000
  > This continues the original amortization. The carrying amount of \$450,000 exceeds the \$390,000 of undiscounted cash flows, so the system is impaired and written down.

Annual amortization was \$900,000 ÷ 6 = \$150,000, so the carrying amount at December 31, Year 3, is \$900,000 - \$450,000 = \$450,000. It exceeds the undiscounted cash flows of \$390,000, so the system fails the recoverability test, and Bear recognizes a loss of \$450,000 - \$300,000 = \$150,000. The \$300,000 fair value becomes the new cost basis, amortized over the remaining 3 years: \$100,000 a year.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00497">

Panda Industries is developing a video game to sell to consumers. It does not prepare a detailed program design. Which of the following events establishes technological feasibility for the game, so that Panda begins capitalizing its development costs?

- Management commits to funding the game's development
  > A funding commitment starts capitalization for internal-use software under ASC 350-40. Software to be sold is capitalized only after technological feasibility.
- Coding of the game's main features begins
  > Coding done to establish technological feasibility is research and development expense. Starting to code does not show that the product can be built to its design.
- The finished game becomes available for general release
  > General release is when capitalization stops and amortization begins, not when capitalization starts.
- [o] A tested working model matches the product design
  > Without a detailed program design, technological feasibility is established when a working model has been completed and tested and found consistent with the product design.

Under ASC 985-20, all costs incurred to establish technological feasibility are research and development expense. Feasibility is established by a completed detailed program design or, for a company that does not use one, by a working model that has been tested and confirmed to be consistent with the product design. Costs are then capitalized until the product is available for general release.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00498">

Panda Industries develops software both for its own use and to sell. In Year 1, it incurred these costs:

| Cost | Amount |
|---|---:|
| Payroll of employees coding a human resources system for Panda's own use, during the application development stage | \$250,000 |
| Training Panda's human resources staff to use the new system | 30,000 |
| Coding a product to sell, before technological feasibility | 100,000 |
| Coding and testing the product after technological feasibility, before general release | 400,000 |
| Documentation and training materials for the product masters, before general release | 50,000 |
| Customer support for the product after general release | 40,000 |

What total amount should Panda capitalize as software in Year 1?

- [o] \$700,000
  > The human resources system's development payroll and the product master costs incurred between technological feasibility and general release: \$250,000 + \$400,000 + \$50,000.
- \$730,000
  > This adds the training of human resources staff. Training costs for internal-use software are expensed, even during the application development stage.
- \$740,000
  > This adds customer support. Maintenance and customer support after general release are expensed.
- \$800,000
  > This adds the coding before technological feasibility, as if the product followed the internal-use rules. Under ASC 985-20, costs before feasibility are research and development expense.

The two kinds of software follow different rules. For the internal-use system, direct payroll during application development is capitalized and training is expensed: \$250,000. For the product, costs of the product masters between technological feasibility and general release are capitalized, and the masters include documentation and training materials: \$400,000 + \$50,000 = \$450,000. Training materials that are part of a product to be sold are capitalized, while training employees to use internal software is expensed. Total capitalized: \$700,000.

```drawing
id: FIG-BAR-01181
# Each kind of software has its own start, end, and list
text: A table. Starts, For its own use: Funding committed; To sell: Technological feasibility. Ends, For its own use: Ready for use; To sell: General release. Training, For its own use: Expense; To sell: Part of the product. Capitalized, For its own use: $250,000; To sell: $450,000.
table | For its own use | To sell
- Starts | Funding committed | Technological feasibility
- Ends | Ready for use | General release
- Training | __Expense__ | __Part of the product__
- (total) Capitalized | $250,000 | $450,000
[phone]
table | Own use | To sell
- Starts at | Funding | Feasibility
- Ends at | Ready for use | Release
- Training | __Expense__ | __Capitalized__
- (total) Capitalized | $250,000 | $450,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00499">

Bear Co. capitalized costs for an inventory system it developed for its own use and for a tax preparation product it developed to sell. When should Bear begin amortizing the inventory system and the tax product, respectively?

- When placed in service; at general release
  > Internal-use software is amortized from the date it is ready for its intended use, whether or not it has been placed in service.
- When ready for its intended use; at technological feasibility
  > Technological feasibility is when capitalization of software to be sold begins. Amortization waits until the product is available for general release.
- When ready for its intended use; at the first sale
  > Amortization of software to be sold begins when the product is available for general release, not when the first copy is sold.
- [o] When ready for its intended use; at general release
  > Internal-use software is amortized from the date it is ready for its intended use, and software to be sold from the date the product is available for general release.

Amortization starts when each kind of software's capitalization period ends. Internal-use software stops capitalizing and starts amortizing when it is substantially complete and ready for its intended use, even if it is placed in service later. Software to be sold stops capitalizing and starts amortizing when the product is available for general release.

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00500">

Polar Inc. capitalized \$1,000,000 of costs for a software product that it sells, released on January 1, Year 1, with an estimated economic life of 4 years and total revenue of \$1,250,000. Year 1 revenue was \$500,000. At December 31, Year 1, after recording amortization, Polar cut its estimate of revenue for Years 2 through 4 to \$500,000 and expected \$140,000 of costs to complete, dispose of, and support the product. Year 2 revenue was \$300,000, with \$200,000 still expected in Years 3 and 4. What amount of amortization should Polar recognize for Year 2?

- \$120,000
  > This is the straight-line amount, \$360,000 ÷ 3. Amortization is the greater of that amount and the revenue-based amount.
- \$144,000
  > This uses the original estimate, under which \$750,000 of revenue was still expected at the start of Year 2 (40%). The ratio uses the latest estimate, \$500,000.
- [o] \$216,000
  > The cost is written down to its \$360,000 net realizable value at the end of Year 1, and Year 2 revenue is 60% of the \$500,000 then expected: \$360,000 × 60%, more than the straight-line \$120,000.
- \$300,000
  > This writes the cost down only to the \$500,000 of expected revenue (\$500,000 × 60%). Net realizable value also deducts the \$140,000 of future costs.

Year 1 amortization is the greater of \$1,000,000 × (\$500,000 ÷ \$1,250,000) = \$400,000 and \$1,000,000 ÷ 4 = \$250,000, leaving \$600,000. Net realizable value at December 31, Year 1, is \$500,000 - \$140,000 = \$360,000, so Polar writes off \$240,000, and \$360,000 becomes the new cost basis. In Year 2, the revenue-based amount is \$360,000 × (\$300,000 ÷ \$500,000) = \$216,000, and the straight-line amount is \$360,000 ÷ 3 = \$120,000. Amortization is the greater, \$216,000.

```drawing
id: FIG-BAR-01182
# The write-down gives Year 2 a smaller cost to work from
text: A running total: Cost, $1,000,000; Year 1 amortization, minus $400,000; Year 1 write-down, minus $240,000; Year 2: 60% of $360,000, minus $216,000; end of Year 2, $144,000.
bridge h=360 $
- (start) Cost | 1000000
- Year 1 // amortization | -400000
- Year 1 // write-down | -240000
- Year 2: 60% of // $360,000 | -216000
- (total) End of // Year 2 | 144000
[phone]
table | Amount
- Cost | $1,000,000
- Year 1 amortization | (400,000)
- Year 1 write-down | (240,000)
- Year 2: 60% of $360,000 | (216,000)
- (total) End of Year 2 | $144,000
```

</MultipleChoice>

<MultipleChoice id="MCQ-BAR-00501">

Bear Co. sells a tax preparation product and uses an expense-reporting system it developed for its own administrative staff. Its Year 2 software-related costs included:

| Cost | Amount |
|---|---:|
| Amortization of the tax product's capitalized software costs | \$120,000 |
| Duplicating and packaging 4,000 copies of the tax product at \$10 a copy; 3,000 copies were sold in Year 2 | 40,000 |
| Amortization of the expense-reporting system | 45,000 |
| Coding a new product before it reached technological feasibility | 80,000 |

What amount of these costs should Bear include in cost of sales for Year 2?

- [o] \$150,000
  > The tax product's amortization and the duplication cost of the 3,000 copies sold: \$120,000 + \$30,000.
- \$160,000
  > This includes the duplication cost of all 4,000 copies. Duplication and packaging costs are inventory, and the 1,000 unsold copies (\$10,000) stay in inventory until they are sold.
- \$195,000
  > This adds the expense-reporting system's amortization. Amortization of internal-use software follows the function the software supports, here administration.
- \$230,000
  > This adds the coding before technological feasibility. Those costs are research and development expense, not cost of sales.

Amortization of capitalized software to be sold is charged to cost of sales, and duplication and packaging costs are inventory costs that become cost of sales when the units are sold: 3,000 × \$10 = \$30,000. Cost of sales includes \$120,000 + \$30,000 = \$150,000. The internal-use system's amortization is an administrative expense, and the coding before technological feasibility is research and development expense.

```drawing
id: FIG-BAR-01183
# Only what has been sold reaches cost of sales
text: Cost of sales: The product's amortization, $120,000; 3,000 copies, $30,000. Inventory: 1,000 copies, $10,000. Other expenses: Staff system, $45,000; New coding, $80,000.
buckets
- Cost of sales
  - The product's // amortization, $120,000
  - 3,000 copies, $30,000
- Inventory
  - 1,000 copies, $10,000
- Other expenses
  - Staff system, $45,000
  - New coding, $80,000
```

</MultipleChoice>
