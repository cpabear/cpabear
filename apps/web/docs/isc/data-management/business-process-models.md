---
uid: isc-business-process-models
description: "Flowcharts, data flow diagrams, and BPMN: reading a business process model and improving it. Free ISC chapter with practice questions."
---

# Business Process Models

<Picture name="map-and-footprints" />

Every accounting process exists in two versions: the one in the documentation and the one people actually run. The flowchart says the accounts payable clerk matches every invoice to a purchase order and a receiving report; the clerk, short on time, matches only the large ones. A **business process model** is a picture of how a process is supposed to work: its steps, decisions, documents, data, and the people or systems that perform each step. Process owners read models to find waste, internal auditors and IT auditors to find missing controls, and external auditors to confirm their understanding of the processes that feed the financial statements.

The ISC blueprint tests reading a model at the **Analysis** skill level, under data management: "Investigate a business process model (e.g., flowchart, data flow diagram, business process model and notation (BPMN) diagram) to identify potential improvements."

This chapter follows one running case, the purchase-to-pay process at **Polar Inc.** It draws a piece of that process in each of the three notations, compares what each notation shows, and then reads the models for improvements, with a checklist, value-added analysis, and measures of cycle time and capacity. It closes with a summary and practice questions. The case continues in [Reconciling and Improving Processes](./reconciling-and-improving-processes.md), which covers the two blueprint tasks that follow reading a model, reconciling the process people actually run to its documentation and choosing improvements with their costs and controls, and works the full Polar Inc. case. The business processes an AIS supports, and the controls over its processing, are in [Enterprise and Accounting Information Systems](../information-systems/enterprise-and-accounting-information-systems.md).

---

## The Running Case {/* #the-running-case */}

**Polar Inc.** runs its accounting in an ERP system. **Purchasing** sets up vendors in the vendor master file and issues purchase orders (POs), and **Receiving** records a receipt against the PO when goods arrive. **Accounts payable (AP)** records each vendor invoice and performs the **three-way match**, comparing the invoice with the PO and the receipt so that Polar pays only for goods it ordered and received, at the agreed price. AP handles about 1,500 invoices a month (18,000 a year), worth about \$7.8 million a month, and clerk time costs \$40 an hour. The next section draws one small piece of this process three ways: recording a vendor invoice and matching it before payment.

<MultipleChoice id="MCQ-ISC-00282">

Polar Inc.'s ERP system receives a vendor invoice for 500 cartons at \$4.00 each, which agrees with the purchase order's quantity and price. Receiving recorded 450 cartons against the purchase order. Polar's policy sends any difference over 2% back to the buyer. Under the three-way match, what should happen to the invoice?

- Pay it in full, because it agrees with the purchase order
  > Agreement with the purchase order is only a two-way match. The three-way match also compares the invoice with what Receiving recorded.
- Pay it in full, because the difference is within the 2% tolerance
  > The 50-carton difference is 10% of the invoiced quantity (\$200 of a \$2,000 invoice), far over the 2% tolerance.
- Pay for 450 cartons and close the rest of the purchase order
  > Deciding how to settle the difference is the buyer's job once the exception is raised. The match itself only stops the invoice.
- [o] Hold it as an exception and send it back to the buyer
  > The invoice bills 50 more cartons than Receiving recorded, a 10% difference, so the match fails and the invoice goes to the buyer to resolve before payment.

The three-way match compares the invoice with the purchase order (what Polar ordered, at what price) and with the receiving record (what actually arrived), so that Polar pays only for goods it ordered and received, at the agreed price. Here the price and the ordered quantity agree, but the invoice bills 500 cartons against 450 received: 50 cartons, or \$200, 10% of the \$2,000 invoice. The invoice fails the match and goes to the buyer, who may find a short shipment, a receipt not yet recorded, or a billing error.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00283">

Polar Inc.'s ERP system performs a three-way match on every vendor invoice before the invoice can be paid. Which of the following errors is the three-way match designed to catch?

- A buyer orders goods that Polar does not actually need
  > The match compares the invoice with the purchase order, so an unneeded order that is billed as ordered passes. Approval of the purchase order is the control for that.
- [o] A vendor bills Polar for goods that never arrived
  > Comparing the invoice with the receiving record shows whether the goods billed were actually received. Goods that never arrived have no receipt to match.
- A vendor's bank account is changed to a fraudster's account
  > Bank accounts sit in the vendor master file, which the match never reads. A redirected payment can pass a perfect match.
- An invoice is recorded in the wrong accounting period
  > The match compares quantities and prices across three documents, not dates against the period end. Cutoff needs its own review.

The three-way match compares the purchase order (what Polar ordered, and at what price), the receiving record (what actually arrived), and the vendor's invoice (what the vendor bills). Its job is to see that Polar pays only for goods it ordered and received, at the agreed price, so it catches billings for goods never received, quantities billed above those received, and prices above the order. It does not judge whether the order was needed, where the money goes, or which period an invoice belongs to. Purchase order approval, vendor master controls, and cutoff reviews cover those risks.

</MultipleChoice>

---

## Three Ways to Draw a Process {/* #three-ways-to-draw-a-process */}

<Picture name="budget-blueprint-desk" />

Each notation answers a different question, compared in a table at the end of this section. Mermaid, which draws this book's diagrams, has no BPMN and lacks a few flowchart symbols, so each key below says where a diagram approximates the standard.

### Flowcharts {/* #flowcharts */}

A **flowchart** shows a process as steps connected by arrows, with the documents, records, and decisions along the way. A **document flowchart** follows documents as they move among departments, usually drawn with one column per department. A **system flowchart** shows inputs, computer processing, files, and outputs. Most flowcharts in audit files mix the two, as this one does.

| Symbol | Meaning | Drawn here as |
|---|---|---|
| **Document** | An invoice, report, or other document | A shape with a wavy bottom |
| **Manual input** | Data keyed in by a person | A shape with a sloped top |
| **Process** | A step performed by a computer | Rectangle |
| **Manual operation** | A step performed by hand | Trapezoid, wide side up |
| **Decision** | A question that splits the flow | Diamond |
| **Database** | Data kept in a database or on disk | Cylinder |
| **Offline file** | Paper filed away, marked A, N, or D (alphabetical, numerical, or by date) | Inverted triangle (not used below) |
| **Terminal** | The start or end of the process | Rounded-end box (not used below) |
| **On-page connector** | The flow continues elsewhere on the page | Small circle with a letter |
| **Off-page connector** | The flow continues on another page | A pentagon shaped like home plate, which Mermaid lacks; here, the small circle |

```mermaid
%% FIG-ISC-00062
flowchart TB
    A@{ shape: doc, label: "Vendor<br/>invoice" } --> B@{ shape: sl-rect, label: "Clerk keys<br/>invoice" }
    B --> C["ERP compares<br/>invoice, PO,<br/>and receipt"]
    D[("PO and<br/>receipt data")] --> C
    C --> E{"Match?"}
    E -->|Yes| F[("Open<br/>payables")]
    E -->|No| G@{ shape: doc, label: "Exception<br/>report" }
    G --> H[\"Buyer<br/>resolves"/]
    H --> C
    F --> I(("A"))
    classDef plain fill:transparent
    class A,B,G plain
```

<Picture name="invoice-keying-clerk" />

The clerk keys each invoice (manual input), and the ERP system compares it with the PO and receipt data in its database (a process). Matched invoices go to the open payables file; mismatches print on an exception report, which the buyer resolves by hand before the invoice is matched again. Connector A continues on the cash disbursements flowchart. Every manual step is a chance for error and delay, and every arrow pointing back up the page is rework.

<MultipleChoice id="MCQ-ISC-00284">

A document flowchart of Panda Industries' payroll process shows the approved time cards flowing into an inverted triangle marked with the letter D. What does this symbol show?

- [o] The time cards are filed away by date
  > An inverted triangle is an offline file, where paper documents are kept, and the letter gives the filing order: A for alphabetical, N for numerical, and D for by date.
- The time cards are destroyed after processing
  > Flowcharts have no symbol for destruction marked D. The letter in an offline file shows how the documents are ordered.
- The time cards go to a decision point
  > A decision is drawn as a diamond that holds a question, not as an inverted triangle.
- The time cards are keyed into a database
  > Keying data is a manual input, drawn as a shape with a sloped top, and a database is drawn as a cylinder.

Each flowchart symbol has one meaning: a document has a wavy bottom, a manual input a sloped top, a computer process is a rectangle, a manual operation a trapezoid, a decision a diamond, a database a cylinder, and an offline file an inverted triangle marked A, N, or D for alphabetical, numerical, or date order. Panda's approved time cards are filed on paper in date order. For an auditor, the symbol says where the evidence is kept and how it is arranged, which is where a test of time card approval would select its sample.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00285">

Kodiak Corp.'s receiving clerk counts each delivery by hand and then types the quantities into the receiving screen of the ERP system, which updates the purchase order. In a flowchart of the receiving process, which of the following symbols should represent the clerk's typing of the quantities?

- A rectangle, for a process performed by the computer
  > A rectangle is a step the computer performs, such as the ERP updating the purchase order. Typing is done by a person.
- A trapezoid, for an operation performed by hand
  > A trapezoid is a manual operation with no data entry, such as counting the delivery. Keying the count into the system is a different step.
- A shape with a wavy bottom, for a document
  > The document symbol shows a document, such as a packing slip. The clerk is entering data, not producing a document.
- [o] A shape with a sloped top, for manual input
  > Manual input is data keyed in by a person, which is exactly what the clerk does at the receiving screen.

Each flowchart symbol has one meaning. The clerk's count is a manual operation (a trapezoid), typing the count into the ERP is a manual input (a shape with a sloped top), and the ERP's update of the purchase order is a computer process (a rectangle). The distinction matters to a reviewer: every manual input is a point where data can be keyed wrong, so it is the natural place to look for an input control, or for a way to capture the data electronically, such as scanning bar codes.

</MultipleChoice>

### Data Flow Diagrams {/* #data-flow-diagrams */}

A **data flow diagram (DFD)** shows how data moves, not the order in which things happen. It has only four elements:

| Element | What it is | Drawn here as |
|---|---|---|
| **External entity** | A person, organization, or system outside the process that sends or receives data | Rectangle |
| **Process** | Work that transforms data, numbered 1, 2, 3 | Rounded rectangle |
| **Data store** | Data at rest: a file, table, or database | Two parallel lines |
| **Data flow** | Data moving between the other elements | Arrow labeled with what moves |

<Picture name="context-diagram-hub" />

Drawing styles differ only in shapes (Gane and Sarson draw processes as rounded rectangles, Yourdon and DeMarco as circles). A **context diagram** shows the whole process as one process, numbered 0, with the external entities around it. It marks the system's boundary: what comes in and what goes out.

```mermaid
%% FIG-ISC-00063
flowchart LR
    V["Vendor"] -->|Invoice| P("0<br/>Approve vendor<br/>invoices")
    U["Purchasing"] -->|PO and receipt| P
    P -->|Exception| U
```

A **level 0** diagram opens that process into its main processes and adds the data stores. (Some texts call these two levels 0 and 1 instead.) Its inputs and outputs must match the context diagram's, a rule called **balancing**: the invoice still comes from the vendor, and the exception still goes to Purchasing.

```mermaid
%% FIG-ISC-00064
flowchart LR
    V["Vendor"] -->|Invoice| P1("1<br/>Record<br/>invoice")
    D1@{ shape: datastore, label: "D1 Vendor master" } -->|Vendor<br/>data| P1
    P1 -->|Invoice<br/>data| P2("2<br/>Match<br/>invoice")
    U["Purchasing"] -->|PO and<br/>receipt| P2
    P2 -->|Exception| U
    P2 -->|Approved<br/>invoice| D2@{ shape: datastore, label: "D2 Open payables" }
```

Every data flow starts or ends at a process, so data never moves directly between two entities, two data stores, or an entity and a data store. A process with inputs but no output is a **black hole**, and one with outputs but no inputs is a **miracle**; either is an error in the diagram or a sign of a pointless step. Because a DFD shows no sequence or decisions, it cannot show whether the match comes before payment or whether anyone approves anything. Use a flowchart or BPMN diagram for control questions, and a DFD to see what data each process uses and where it is kept.

<MultipleChoice id="MCQ-ISC-00286">

Grizzly Inc.'s context diagram for payroll shows a quarterly tax return going out to the IRS. Its level 0 diagram, with four processes and two data stores, shows no data flow to the IRS. Which of the following rules does the level 0 diagram break?

- Every process must produce at least one data flow as output
  > A process with inputs and no output is a black hole. The facts show a flow missing from the diagram as a whole, not a particular process without output.
- Every process must receive at least one data flow as input
  > A process with outputs and no inputs is a miracle. Nothing in the facts describes a process without inputs.
- [o] Lower levels must match the context diagram's flows
  > Balancing requires the level 0 diagram to keep the context diagram's inputs from and outputs to external entities. The tax return to the IRS has disappeared.
- Every data flow must start or end at a numbered process
  > This rule stops data moving directly between entities and data stores. The problem here is a flow that is missing, not one drawn between the wrong elements.

A context diagram shows the whole process as one process and marks the system boundary: what comes in from external entities and what goes out to them. Each lower level opens a process into smaller processes and data stores, but it must keep the same flows across that boundary, a rule called balancing. Grizzly's level 0 diagram has lost the tax return to the IRS, so either the diagram is incomplete or the process that prepares the return is missing. The reviewer should find out which before relying on the diagram.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00287">

A draft level 0 data flow diagram of Polar Inc.'s accounts payable process shows an arrow labeled "Invoice" running from the external entity Vendor straight into the data store D2 Open payables, with no process between them. What should the reviewer conclude?

- The diagram is correct, because a vendor may send data to a data store
  > Data never moves directly between an entity and a data store. Something must receive the invoice and write it to the store, and in a DFD that is a process.
- The level 0 diagram no longer balances with its context diagram
  > Balancing compares the flows that cross the boundary. The invoice still comes from the vendor, so the boundary flows can still match.
- [o] A process that records the invoice is missing between the two
  > Every data flow starts or ends at a process. The diagram needs a process, such as "1 Record invoice," that receives the invoice and writes it to D2.
- D2 is a black hole, because data flows in but none flows out
  > A black hole is a process with inputs and no output, not a data store. The problem here is the missing process.

In a DFD, every data flow starts or ends at a process, so data never moves directly between two entities, two data stores, or an entity and a data store. An arrow from the vendor into D2 skips the work that turns an invoice into payables data, such as checking the vendor and keying or capturing the invoice. The reviewer should add the missing process, which is also where the input controls over invoices belong.

</MultipleChoice>

#### Logical and Physical DFDs {/* #logical-and-physical-dfds */}

<Picture name="two-books" />

A DFD can describe a process at two levels. A **logical DFD** shows what the process does: each process is named for the business activity it performs ("Record invoice," "Match invoice"), and each data store for the data it holds ("Open payables"), with nothing about who does the work or with what technology. The level 0 diagram above is logical. A **physical DFD** shows how the process is carried out today: its processes are named for the people, departments, or programs that perform them ("AP clerk," "ERP match program"), and its flows and stores name the actual documents, media, and files ("Invoice PDF by email," "Invoice spreadsheet").

Each has its use. A physical DFD records the current implementation, workarounds included, so it is the one to compare with what a walkthrough observes. A logical DFD states what must happen without assuming today's people, forms, or systems, so it is the one to start from when redesigning a process. Analysts often draw the current physical DFD, strip it down to the logical one, improve the logical design, and only then decide how each logical process will be performed, which gives the new physical DFD.

**Example:** a physical DFD of Polar Inc.'s invoice recording would show the AP clerk receiving each invoice as an emailed PDF and keying it into the ERP system, and, if the clerk also logged each invoice in a spreadsheet, as the case in [Reconciling and Improving Processes](./reconciling-and-improving-processes.md#the-walkthrough-notes) finds, that spreadsheet too. The logical DFD shows only "1 Record invoice" writing invoice data to "D2 Open payables." The spreadsheet has no place in the logical design, because it performs no business function of its own, which is a clue that it can go.

```drawing
id: FIG-ISC-00065
# The logical diagram has no place for the spreadsheet
text: Polar Inc.'s invoice recording, drawn twice. The physical diagram shows how it runs today: an invoice arrives as an emailed PDF, the AP clerk keys it, and it goes to the ERP system and to a side spreadsheet. The logical diagram shows only what must happen: invoice data goes to process 1, Record invoice, which writes to the data store D2, Open payables. The spreadsheet is not there, a clue that it can go.
svg h=622
<text x="0" y="136" font-weight="500">Physical</text><text class="ax" x="0" y="184">How it runs today</text>
<picture name="envelope" x="620" y="154" width="140" height="140" /><road y="122" from="730" to="930" /><picture name="clerk" x="1040" y="154" width="140" height="140" /><road y="122" from="1150" to="1290" /><picture name="database" x="1395" y="154" width="140" height="140" /><picture name="spreadsheet" x="1555" y="154" width="140" height="140" />
<text x="620" y="212" text-anchor="middle">Emailed PDF</text><text x="1040" y="212" text-anchor="middle">AP clerk keys it</text><text x="1475" y="212" text-anchor="middle"><tspan x="1475">ERP system and</tspan><tspan x="1475" dy="46" fill="var(--green-text)">a spreadsheet</tspan></text>
<text x="0" y="482" font-weight="500">Logical</text><text class="ax" x="0" y="530">What has to happen</text>
<picture name="invoice" x="620" y="500" width="140" height="140" /><road y="468" from="730" to="930" /><picture name="pen-change" x="1040" y="500" width="140" height="140" /><road y="468" from="1150" to="1330" /><picture name="database" x="1475" y="500" width="140" height="140" />
<text x="620" y="558" text-anchor="middle">Invoice data</text><text x="1040" y="558" text-anchor="middle">1 Record invoice</text><text x="1475" y="558" text-anchor="middle">D2 Open payables</text>
[phone]
svg h=706 w=760
<text x="0" y="36" font-weight="500">Physical: how it runs today</text>
<picture name="envelope" x="100" y="200" width="130" height="130" /><road y="134" from="180" to="276" /><picture name="clerk" x="350" y="200" width="130" height="130" /><road y="134" from="430" to="506" /><picture name="database" x="568" y="200" width="104" height="104" /><picture name="spreadsheet" x="692" y="200" width="116" height="116" />
<text class="sm" x="100" y="246" text-anchor="middle"><tspan x="100">Emailed</tspan><tspan x="100" dy="42">PDF</tspan></text><text class="sm" x="350" y="246" text-anchor="middle"><tspan x="350">AP clerk</tspan><tspan x="350" dy="42">keys it</tspan></text><text class="sm" x="630" y="246" text-anchor="middle"><tspan x="630">ERP system and</tspan><tspan x="630" dy="42" fill="var(--green-text)">a spreadsheet</tspan></text>
<text x="0" y="440" font-weight="500">Logical: what has to happen</text>
<picture name="invoice" x="100" y="604" width="130" height="130" /><road y="538" from="180" to="276" /><picture name="pen-change" x="350" y="604" width="130" height="130" /><road y="538" from="430" to="540" /><picture name="database" x="630" y="604" width="120" height="120" />
<text class="sm" x="100" y="650" text-anchor="middle"><tspan x="100">Invoice</tspan><tspan x="100" dy="42">data</tspan></text><text class="sm" x="350" y="650" text-anchor="middle"><tspan x="350">1 Record</tspan><tspan x="350" dy="42">invoice</tspan></text><text class="sm" x="630" y="650" text-anchor="middle"><tspan x="630">D2 Open</tspan><tspan x="630" dy="42">payables</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00288">

Polar Inc.'s analyst is turning the current physical DFD of accounts payable into a logical DFD. On the physical DFD, one process is labeled "AP clerk keys invoice into ERP." How should that process be labeled on the logical DFD?

- [o] Record invoice
  > A logical process is named for the business activity it performs, with nothing about the person, department, or system that performs it.
- AP clerk
  > This names who performs the step, which belongs on a physical DFD. A logical DFD names the activity, not the performer.
- ERP invoice entry screen
  > This names the technology used, which is also physical. A logical DFD leaves out how the work is done.
- Keyed invoice data
  > This names data, which labels a data flow or a data store, not a process. A process is named for the work it does.

A logical DFD shows what a process does; a physical DFD shows how, and by whom, it is done today. Turning a physical DFD into a logical one strips out the people, departments, programs, documents, and media, and keeps the business activity: here, recording the invoice. The logical process "Record invoice" might later be performed by a clerk, by the ERP's invoice-capture module, or by an outside provider, which is why a redesign starts from the logical DFD.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00289">

Kodiak Corp. plans to replace its billing system. The project team wants a model of what billing must accomplish, free of the current clerks, paper forms, and software, so that the new design is not limited by today's way of working. Which of the following models should the team start from?

- A physical DFD of the current billing process
  > A physical DFD records today's people, forms, and programs, which is what the team wants to look past. It is the model to compare with a walkthrough.
- [o] A logical DFD of the billing process
  > A logical DFD shows the activities billing performs and the data they use without assuming who or what performs them, so the redesign can choose a new way to perform each one.
- A system flowchart of the current billing system
  > A system flowchart shows the current system's inputs, processing, files, and outputs, so it carries today's technology into the design.
- A document flowchart of billing in department columns
  > A document flowchart follows today's documents among today's departments, which ties the model to the current way of working.

A logical DFD states what a process must do, its activities and the data they use and produce, independent of the people, documents, and technology that carry it out today. That makes it the starting point for a redesign: the team improves the logical design, then decides how each process will be performed in the new system, which gives the new physical DFD. Physical DFDs and flowcharts of the current process describe today's implementation, which is what a walkthrough needs but what a redesign should look past.

</MultipleChoice>

### BPMN Diagrams {/* #bpmn-diagrams */}

**Business Process Model and Notation (BPMN)** is a standard maintained by the Object Management Group and also published as an ISO standard. Many process-mapping and workflow tools use it.

| Element | Meaning | Standard symbol |
|---|---|---|
| **Pool** | A participant, such as a company or a vendor | A large rectangle with the participant's name |
| **Lane** | A role or system within a pool | A band across the pool |
| **Event** | Something that happens, such as a start or an end | A circle: thin border to start, thick border to end |
| **Activity** | Work performed | A rounded rectangle |
| **Gateway** | A point where the flow splits or merges | A diamond, marked X for an either-or choice |
| **Sequence flow** | The order of activities within a pool | A solid arrow |
| **Message flow** | Communication between pools | A dashed arrow starting from a small circle |

```mermaid
%% FIG-ISC-00066
flowchart LR
    V["Vendor"]
    subgraph POLAR["Polar Inc."]
        subgraph CLERK["AP clerk"]
            S((" ")) --> T1("Enter<br/>invoice")
        end
        subgraph ERP["ERP system"]
            T2("Match to PO<br/>and receipt") --> G{"Match?"}
            G -->|Yes| T3("Post to<br/>payables") --> E((" "))
        end
        subgraph BUYER["Buyer"]
            T4("Resolve<br/>exception")
        end
    end
    V -.->|Invoice| S
    T1 --> T2
    G -->|No| T4
    T4 --> T2
    classDef endEvent stroke-width:3px
    class E endEvent
    style POLAR fill:transparent
    style CLERK fill:transparent
    style ERP fill:transparent
    style BUYER fill:transparent
```

<Picture name="swim-lanes" />

The vendor is its own pool, so its invoice arrives by a message flow that triggers the start event, and sequence flows carry the work between lanes to the end event. Lanes are what make BPMN useful to an auditor: each activity sits in the lane of the role that performs it, so who does what, and whether one role does too much, is visible at a glance. Because Mermaid has no BPMN, this diagram is an approximation: the pool and lanes are boxes Mermaid arranges as it likes rather than parallel bands, the message flow is dotted without its starting circle, and the gateway's question sits inside the diamond instead of beside an X.

<MultipleChoice id="MCQ-ISC-00290">

Bear Co. is drawing its order-to-cash process in BPMN. Bear Co. is one pool, with lanes for sales, the warehouse, and billing, and each customer is drawn as a separate pool. How should the diagram show a customer's purchase order arriving at Bear's sales lane?

- As a sequence flow, a solid arrow into the sales lane
  > Sequence flows show the order of activities within one pool. The customer is a separate participant, so its communication with Bear is not a sequence flow.
- As a gateway, a diamond marked X where the order enters
  > A gateway marks a point where the flow splits or merges, such as a decision. It does not show communication between participants.
- As a data flow, an arrow labeled with the document's name
  > Data flows belong to data flow diagrams. BPMN shows communication between participants in a different way.
- [o] As a message flow, a dashed arrow between the pools
  > Communication between pools is a message flow, drawn as a dashed arrow that starts from a small circle. It can trigger the start event in Bear's sales lane.

In BPMN, a pool is a participant and a lane is a role within it. Within a pool, sequence flows (solid arrows) carry the work from activity to activity; between pools, message flows (dashed arrows starting from a small circle) show communication. The customer's purchase order crosses from the customer's pool to Bear's, so it is a message flow, and it triggers the start event in the sales lane. Because message flows mark everything that crosses the boundary between Bear and outsiders, they show an auditor where data enters the process and needs input controls.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00291">

Cub Supply Inc.'s BPMN diagram of cash receipts has three lanes. The mailroom lane holds "Open mail." The accounts receivable clerk's lane holds "List checks received," "Post payments to customer accounts," and "Prepare and take the bank deposit." The controller's lane holds "Reconcile the bank account." Which change best addresses the risk the diagram reveals?

- [o] Move listing and depositing the checks out of the clerk's lane
  > The clerk now has custody of the checks and also records the payments, so the clerk could keep a check and hide it by posting later receipts to that customer's account. Giving custody to someone independent of the records separates the duties.
- Have the controller reconcile the bank account weekly, not monthly
  > A more frequent reconciliation finds bank errors sooner, but the bank would still agree with the deposits the clerk chose to make. The conflict in the clerk's lane remains.
- Add a gateway that sends payments over \$10,000 to the controller
  > Routing large payments for review does nothing about smaller ones, and the clerk would still handle both the checks and the records.
- Merge the mailroom lane into the clerk's lane so one role owns receipts
  > Merging the lanes concentrates even more duties in one role, which makes the conflict worse.

In BPMN, each activity sits in the lane of the role that performs it, so one lane holding custody of an asset and the records for it shows a segregation of duties conflict at a glance. Cub's clerk lists and deposits the checks (custody) and posts them to customer accounts (recording), the setup for lapping, where one customer's payment is stolen and covered with the next customer's. The fix is to have the mailroom, or a cashier independent of accounts receivable, list the checks and make the deposit, to have the clerk post from that list, and to have someone independent compare the list, the deposit, and the postings.

</MultipleChoice>

#### Gateway Types {/* #gateway-types */}

The X in a gateway's diamond marks only one kind of gateway. BPMN uses the marker to say how the flow splits, and how it merges again:

| Gateway | Marker | When the flow splits | When flows merge |
|---|---|---|---|
| **Exclusive** | X (or none) | Exactly one path is taken, chosen by its condition | Each arriving flow passes straight through |
| **Parallel** | + | Every path is taken, with no conditions | The flow waits until every incoming path arrives |
| **Inclusive** | O | Every path whose condition is true is taken, one or more | The flow waits for every path that was started |

The difference matters when reading a model. Activities after a parallel split run at the same time, so together they take as long as the longest path, not the sum of all of them. A parallel or inclusive merge means the next activity cannot start until the work on every path that was started is done. And mistaking one gateway for another misreads the controls: an X before two approvals means one approval or the other, while a + means both.

**Example:** after "Receive order," Bear Co.'s order process splits at a parallel gateway into "Check credit" (4 hours) and "Check inventory" (3 hours), and a second parallel gateway merges the two paths before "Release order." Every order gets both checks, it is released only after both are done, and the checks together take 4 hours rather than 7. Drawn with exclusive gateways, the same diagram would mean that each order gets one check or the other.

```drawing
id: FIG-ISC-00067
# Two checks at once take 4 hours, not 7
text: Bear Co.'s two order checks on a time line in hours. After a parallel gateway, the credit check, 4 hours, and the inventory check, 3 hours, start together, and the order is released at hour 4, when the longer one is done. One after the other, the two checks would take 7 hours.
timeline 0..7 pad=0
- span row=2 green 0..4 Check credit, 4 hours
- span row=1 gray 0..3 Check inventory, 3 hours
- 4 Hour 4 ;; Release the order
- 7 Hour 7 ;; One after the other
```

<MultipleChoice id="MCQ-ISC-00292">

In Panda Industries' BPMN diagram, a gateway marked O has three outgoing paths: "Foreign vendor" to "Review tax forms," "Bank account supplied" to "Call back to verify bank account," and "Expected annual spend over \$100,000" to "Obtain credit report." A second gateway marked O merges them before "Activate vendor." For a domestic vendor that supplies its bank account and expects annual spend of \$250,000, which activities occur, and when is the vendor activated?

- All three activities, activating after all three are done
  > This reads the O as a parallel gateway, which takes every path whatever its condition. The vendor is domestic, so the tax forms review is never started.
- [o] The callback and credit report, activating after both are done
  > Two of the three conditions are true, so an inclusive gateway takes both of those paths, and the inclusive merge waits for both before the vendor is activated.
- The callback and credit report, activating after either is done
  > The split is read correctly, but an inclusive merge does not pass the first arrival straight through. It waits for every path that was started.
- Only the callback to verify the bank account
  > This reads the O as an exclusive gateway, which takes a single path. An inclusive gateway takes every path whose condition is true.

An inclusive gateway, marked O, takes every outgoing path whose condition is true, one or more, and the matching inclusive merge waits until every path that was started has arrived. For this vendor, "Foreign vendor" is false, while "Bank account supplied" and "Expected annual spend over \$100,000" are true. Panda therefore calls back to verify the bank account and obtains a credit report, and it activates the vendor only when both are done. An exclusive gateway would take one path, and a parallel gateway would take all three.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00293">

In Grizzly Inc.'s BPMN diagram, "Enter order" (1 hour) leads to a parallel gateway that splits into "Check credit" (5 hours) and "Check inventory" (2 hours). A second parallel gateway merges the paths before "Pick and release order" (3 hours). Ignoring any other waits, how long does one order take?

- 5 hours
  > This is only the longer of the two checks. The order also spends 1 hour being entered and 3 hours being picked and released.
- 6 hours
  > This follows the shorter path, as if the order moved on once the inventory check finished. A parallel merge waits for both paths, so the 5-hour credit check sets the pace.
- [o] 9 hours
  > The two checks run at the same time, so together they take as long as the longer one, 5 hours: 1 + 5 + 3 = 9 hours.
- 11 hours
  > This adds both checks as if they ran one after the other. A parallel gateway starts them at the same time.

A parallel gateway starts every outgoing path at once, and the matching parallel merge waits until all of them arrive. So the time between the two gateways is that of the longest path, the 5-hour credit check, not the sum of both checks: 1 hour + 5 hours + 3 hours = 9 hours. Drawn in sequence, the same activities would take 11 hours, which is why running independent checks in parallel is a common way to shorten a process.

</MultipleChoice>

#### Intermediate and Boundary Events {/* #intermediate-and-boundary-events */}

<Picture name="kitchen-timer-event" />

Events can also happen in the middle of a process. An **intermediate event** is a circle with a double thin border, drawn on the sequence flow between two activities, and the symbol inside says what kind it is: a clock for a **timer** event, which waits for a period or until a date, and an envelope for a **message** event, which waits for, or sends, a message to or from another pool. A timer reading "30 days" between "Send payment reminder" and "Refer to collections" shows a wait built into the process.

An event can also sit on the edge of an activity. A **boundary timer event** fires if the activity is still under way when the time runs out, and the flow leaving it shows what happens then, usually an escalation. A solid double border means the event **interrupts** the activity, which stops and gives way to the new path. A dashed double border means it is **non-interrupting**: the activity carries on, and the new path runs alongside it.

<Picture name="filing-pile" />

For a reviewer, timer events are where waiting shows on a BPMN diagram, and boundary timers show how a process deals with work that stalls. **Example:** Polar Inc. could attach a non-interrupting timer reading "3 days" to the AP manager's "Approve invoice" activity, with a flow to "Notify controller." An approval still pending after three days would then be reported to the controller, while the manager could still approve it, an answer to the approvals that stall while the manager travels in the case in [Reconciling and Improving Processes](./reconciling-and-improving-processes.md#the-walkthrough-notes).

<MultipleChoice id="MCQ-ISC-00294">

Bear Co.'s BPMN diagram of purchase requisitions shows a circle with a clock inside and a dashed double border, labeled "2 days," on the edge of the activity "Department head approves requisition." A sequence flow leads from it to "Notify purchasing manager." What does this show?

- Every requisition waits 2 days before the department head may review it
  > A built-in wait would be an intermediate timer drawn on the sequence flow before the activity. A timer on the activity's edge fires only if the activity runs too long.
- The department head must approve within 2 days, or the requisition is rejected outright
  > Nothing in the diagram rejects the requisition. The flow from the timer leads to a notification, not to a rejection or an end event.
- After 2 days without approval, the approval is canceled and the manager decides
  > That is how an interrupting boundary timer works, drawn with a solid double border. A dashed border leaves the approval activity running.
- [o] After 2 days without approval, the manager is notified while approval continues
  > The timer on the activity's edge fires after 2 days if approval is still pending, and its dashed border makes it non-interrupting, so the department head can still approve.

A boundary event sits on the edge of an activity and fires while the activity is under way. A timer fires when its time runs out, here 2 days without approval, and the flow leaving it shows what happens next. The dashed double border makes it non-interrupting: the purchasing manager is notified, and the department head's approval activity continues, so the requisition can still be approved in the normal way. A solid double border would interrupt the activity and send the requisition down the escalation path instead. An escalation like this keeps stalled approvals from pushing work outside the system.

</MultipleChoice>

### Which Notation Answers Which Question {/* #which-notation-answers-which-question */}

| Question | Best notation |
|---|---|
| In what order do the steps happen, and where are the decisions? | Flowchart or BPMN |
| Who performs each step, and are incompatible duties separated? | BPMN lanes, or a flowchart in department columns |
| Which documents are created, and where do they go? | Document flowchart |
| What data does each process read and write, and where is it kept? | DFD |
| What crosses the boundary between the company and outsiders? | DFD context diagram, or BPMN message flows |

A review often uses more than one model, each for the question it answers best. A DFD at level 0 or below shows every data store each process reads and writes, which makes it the starting point for planning tests of who can reach the data; the context diagram above it, with the whole process as one process, is too coarse to show any stores. A document flowchart traces each copy of a form from the department that prepares it to every department that receives it, down to the file where it ends. A flowchart or BPMN diagram then shows where the approvals and checks fall in the sequence, and a narrative fills in what no diagram shows, such as how an exception is resolved.

```drawing
id: FIG-ISC-00068
# Each notation answers a different question
text: A small sketch of each notation, with the part it is best at in green. A flowchart shows the order of the steps and, with diamonds, where they branch. A data flow diagram shows the data each process reads and writes, with data stores drawn as two parallel lines. A BPMN diagram shows who does each step, with a lane for each role.
svg h=340
<g transform="translate(0 0)"><path d="M0 45H120V125H0ZM350 45H460V125H350Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M170 85L235 25L300 85L235 145Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><path d="M126 85H162M306 85H342M152 77L162 85L152 93M332 77L342 85L332 93" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="0" y="240" font-weight="500">Flowchart</text><text class="ax" x="0" y="288"><tspan x="0">The order of the steps,</tspan><tspan x="0" dy="46">and where they branch</tspan></text>
<g transform="translate(600 0)"><path d="M0 45H110V125H0ZM184 45H276A14 14 0 0 1 290 59V111A14 14 0 0 1 276 125H184A14 14 0 0 1 170 111V59A14 14 0 0 1 184 45Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M350 47H470V123H350Z" fill="var(--tint)" /><path d="M350 47H470M350 123H470" stroke="var(--text)" stroke-width="4" /><path d="M116 85H162M296 85H342M152 77L162 85L152 93M332 77L342 85L332 93" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="600" y="240" font-weight="500">Data flow diagram</text><text class="ax" x="600" y="288"><tspan x="600">The data each process</tspan><tspan x="600" dy="46">reads and writes</tspan></text>
<g transform="translate(1200 0)"><path d="M34 85H470V168H34Z" fill="var(--tint)" /><path d="M2 2H470V168H2ZM34 2V168M2 85H470" fill="none" stroke="var(--text)" stroke-width="4" /><circle cx="78" cy="43" r="15" fill="none" stroke="var(--text)" stroke-width="4" /><circle cx="425" cy="127" r="14" fill="none" stroke="var(--text)" stroke-width="8" /><path d="M142 18H238A12 12 0 0 1 250 30V56A12 12 0 0 1 238 68H142A12 12 0 0 1 130 56V30A12 12 0 0 1 142 18ZM262 102H358A12 12 0 0 1 370 114V140A12 12 0 0 1 358 152H262A12 12 0 0 1 250 140V114A12 12 0 0 1 262 102Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" /><path d="M97 43H122M254 43H310V94M374 127H402M114 36L122 43L114 50M303 86L310 94L317 86M394 120L402 127L394 134" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="1200" y="240" font-weight="500">BPMN diagram</text><text class="ax" x="1200" y="288"><tspan x="1200">Who does each step,</tspan><tspan x="1200" dy="46">lane by lane</tspan></text>
[phone]
svg h=640 w=760
<g transform="translate(0 24) scale(0.62)"><path d="M0 45H120V125H0ZM350 45H460V125H350Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M170 85L235 25L300 85L235 145Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" /><path d="M126 85H162M306 85H342M152 77L162 85L152 93M332 77L342 85L332 93" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="340" y="38" font-weight="500">Flowchart</text><text class="ax" x="340" y="86"><tspan x="340">The order of the steps,</tspan><tspan x="340" dy="46">and where they branch</tspan></text>
<g transform="translate(0 249) scale(0.62)"><path d="M0 45H110V125H0ZM184 45H276A14 14 0 0 1 290 59V111A14 14 0 0 1 276 125H184A14 14 0 0 1 170 111V59A14 14 0 0 1 184 45Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M350 47H470V123H350Z" fill="var(--tint)" /><path d="M350 47H470M350 123H470" stroke="var(--text)" stroke-width="4" /><path d="M116 85H162M296 85H342M152 77L162 85L152 93M332 77L342 85L332 93" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="340" y="263" font-weight="500">Data flow diagram</text><text class="ax" x="340" y="311"><tspan x="340">The data each process</tspan><tspan x="340" dy="46">reads and writes</tspan></text>
<g transform="translate(0 474) scale(0.62)"><path d="M34 85H470V168H34Z" fill="var(--tint)" /><path d="M2 2H470V168H2ZM34 2V168M2 85H470" fill="none" stroke="var(--text)" stroke-width="4" /><circle cx="78" cy="43" r="15" fill="none" stroke="var(--text)" stroke-width="4" /><circle cx="425" cy="127" r="14" fill="none" stroke="var(--text)" stroke-width="8" /><path d="M142 18H238A12 12 0 0 1 250 30V56A12 12 0 0 1 238 68H142A12 12 0 0 1 130 56V30A12 12 0 0 1 142 18ZM262 102H358A12 12 0 0 1 370 114V140A12 12 0 0 1 358 152H262A12 12 0 0 1 250 140V114A12 12 0 0 1 262 102Z" fill="var(--page)" stroke="var(--text)" stroke-width="4" /><path d="M97 43H122M254 43H310V94M374 127H402M114 36L122 43L114 50M303 86L310 94L317 86M394 120L402 127L394 134" fill="none" stroke="var(--text)" stroke-width="4" /></g>
<text x="340" y="488" font-weight="500">BPMN diagram</text><text class="ax" x="340" y="536"><tspan x="340">Who does each step,</tspan><tspan x="340" dy="46">lane by lane</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00295">

Polar Inc.'s IT auditor is planning tests of who can read and change payroll data. She first needs a model that shows each payroll process, the data stores it reads from and writes to, and the external entities that send or receive data. Which model should she start from?

- A context diagram of payroll
  > A context diagram shows payroll as a single process with the entities around it. It marks the boundary but shows no data stores.
- [o] A level 0 data flow diagram of payroll
  > A level 0 DFD opens payroll into its main processes and shows each data store they read and write, along with the external entities.
- A document flowchart of payroll
  > A document flowchart follows documents between departments. It does not map each process to the data stores it uses.
- A BPMN diagram with a lane for each payroll role
  > BPMN lanes show who performs each activity and in what order. That helps with segregation of duties, but the auditor's first need is the data each process uses.

A data flow diagram shows what data each process reads and writes and where that data is kept, which is what the auditor needs to decide which data stores, and which programs and users that reach them, to test. The context diagram is the top level of the same notation, but it shows payroll as one process with no stores. Flowcharts and BPMN diagrams show sequence and roles, which the auditor will need later to see where the controls fall.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00296">

Bear Co.'s auditor wants to see what happens to each copy of the three-part receiving report: who prepares it, which departments receive a copy, and where each copy is filed and in what order. Which of the following models shows this best?

- A system flowchart of the receiving system
  > A system flowchart shows inputs, computer processing, files, and outputs. It follows data through the computer, not copies of a form between departments.
- A level 0 data flow diagram of purchasing
  > A DFD shows data moving between processes and data stores, with no departments and no filing. It cannot show where each copy goes.
- A BPMN diagram with message flows between pools
  > Message flows show communication between participants, such as Bear and a vendor. The receiving report moves among departments inside Bear.
- [o] A document flowchart in department columns
  > A document flowchart follows documents among departments, usually one column each, and its offline file symbols, marked A, N, or D, show where and in what order each copy is filed.

A document flowchart is built for this job. It traces each document, and each copy of a multipart form, from the department that prepares it to every department that receives it, ending in an offline file marked for alphabetical, numerical, or date order. The auditor sees at once which department holds each copy as evidence, and whether any copy goes to a department that never uses it, a candidate for elimination.

</MultipleChoice>

---

## Reading a Model for Improvements {/* #reading-a-model-for-improvements */}

<Picture name="cheaper-faster-safer" />

To investigate a model, ask of each step whether it adds value, whether it is controlled, and whether it could be done faster, cheaper, or with less risk. The middle column of this checklist says how each problem shows on the page, because on the exam the diagram may be all you have.

| Look for | How it shows on the diagram | Typical improvement |
|---|---|---|
| **Bottlenecks and waiting** | Many flows converge on one step or person; a queue or batch step | Add capacity, automate, or route work by rules |
| **Manual re-keying** | Manual input of data that already exists electronically | Capture the data once |
| **Duplicate data entry** | The same data keyed into two places | Eliminate the second entry |
| **Loops and rework** | Arrows back to an earlier step | Fix the cause upstream; measure the loop |
| **Missing controls** | No approval before a commitment or payment, no reconciliation between systems, no input check | Add the control |
| **Segregation of duties** | One lane holds authorization, recording, and custody for the same asset | Move a duty; restrict system access to match |
| **Single points of failure** | One person or system on the only path | Cross-train, document, add a backup |
| **Documents never used** | A document or report with no arrow leaving it | Stop producing it |
| **Steps with no output** | A process with no arrow out | Remove it, or connect it to its user |
| **Data stores with no owner** | A file several roles use, with no one responsible | Assign a [data owner](./data-management.md#the-data-life-cycle), or move the data into the system |

The checklist already raises two questions about the diagrams above. The flowchart's loop from the buyer back to the match is rework: if 225 of the 1,500 invoices a month (15%) fail the first match, someone should ask why (out-of-date PO prices? partial shipments?) instead of simply staffing the exception queue. And the DFD shows that recording an invoice reads the vendor master file, so whoever can change that file can change whom Polar pays. No diagram shows who that is. The walkthrough must find out, judged against [segregation of duties](../../aud/internal-control/coso-framework.md#segregation-of-duties): authorization, recording, and custody kept apart.

```drawing
id: FIG-ISC-00069
# 15 of every 100 invoices go around again
text: One hundred invoice icons, 15 of them green. Of Polar Inc.'s 1,500 invoices a month, 225, or 15%, fail the first match and loop back through the buyer. The other 1,275 pass the first time.
svg h=430
<many name="file-text" count="100" across="25" x="0" y="0" size="46" step="68" green="15" />
<rect x="0" y="316" width="34" height="34" fill="var(--green)" /><text x="54" y="346" font-weight="500">225 fail the first match</text><text class="ax" x="54" y="394">Back through the buyer</text>
<rect x="840" y="316" width="34" height="34" fill="var(--road)" /><text x="894" y="346" font-weight="500">1,275 pass at once</text><text class="ax" x="894" y="394">On to open payables</text>
[phone]
svg h=660 w=760
<many name="file-text" count="100" across="14" x="0" y="0" size="40" step="55" green="15" />
<text x="0" y="520" font-weight="500" fill="var(--green-text)">225 fail the first match</text><text x="0" y="590" font-weight="500">1,275 pass at once</text>
```

<MultipleChoice id="MCQ-ISC-00297">

In Kodiak Corp.'s billing flowchart, a clerk keys packing slips printed by the warehouse system into the ERP system to create invoices, and a supervisor reviews a sample of the invoices for keying errors. Which of the following changes addresses the root cause of the errors?

- Have the supervisor review every invoice instead of a sample
  > A full review would catch more errors, but it adds cost and leaves the cause in place: data that already exists electronically is still keyed by hand.
- [o] Send shipment data from the warehouse system to the ERP electronically
  > The flowchart shows manual input of data that already exists in the warehouse system. Capturing it once and passing it to the ERP removes the keying, and with it the keying errors.
- Add a second billing clerk so that invoices are keyed faster
  > More staff relieves a bottleneck, but a second clerk would make the same kind of keying errors.
- Stop printing packing slips and have the clerk key from the warehouse screen
  > Changing the source the clerk reads from does not change how invoice data reaches the ERP. The data would still be keyed by hand.

On a flowchart, manual re-keying shows as a manual input of data that already exists electronically, and the typical improvement is to capture the data once. An interface from the warehouse system to the ERP, with record counts reconciled between the two systems, removes the keying cost and the errors it causes, and lets the supervisor's review move to the interface's exceptions. Reviewing more invoices, adding staff, or changing the document the clerk reads from treats the symptom and leaves the root cause in place.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00298">

In Grizzly Inc.'s flowchart, every approved vendor invoice goes to one treasury analyst, who builds the payment file and uploads it to the bank portal for the treasurer's approval. When the analyst was out for a week, vendors were paid late and discounts were lost. Which improvement does the model point to?

- Add an approval of each invoice before it reaches the analyst
  > The invoices are already approved, and the treasurer approves the batch. The problem is not a missing control but a path that depends on one person.
- [o] Train a backup and document how to build and upload the file
  > One person on the only path is a single point of failure. A trained backup and a documented procedure keep payments moving when the analyst is away.
- Route the invoices to the analyst by amount, largest first
  > Routing work by rules relieves a bottleneck, where too much work reaches one step. Here the work stops entirely when the one person is absent.
- Eliminate the payment file and pay every vendor by check
  > Eliminating a step makes sense only when it adds nothing. Payments are essential, and checks would still need someone to prepare them.

Reading a model means asking of each step whether it adds value, whether it is controlled, and whether it could be done with less risk. One person on the only path, with no backup anywhere on the diagram, is a single point of failure, and the late payments and lost discounts show its cost. The usual improvements are to cross-train a backup and document the procedure, while keeping the treasurer's approval so that whoever builds the file still cannot approve the batch.

</MultipleChoice>

### Value-Added Analysis {/* #value-added-analysis */}

<Picture name="sorting" />

A second way to read a model is to sort its steps by whom they serve. A **value-adding** step does work the customer of the process would pay for: in purchase to pay, buying what was needed and paying the right vendor the right amount on time. A **business value-adding** step adds nothing the customer would notice but is needed to run or control the business, such as an approval, a three-way match, a reconciliation, or a step a law requires. A **non-value-adding** step is neither: waiting, moving documents from desk to desk, keying data that already exists electronically, rework, and copies no one uses.

Each class calls for a different response. Non-value-adding steps are the ones to eliminate. Business value-adding steps stay, because dropping a control to save a few minutes trades a small cost for a large risk, but they can often be made cheaper, usually by automating them. Value-adding steps are kept and made faster.

**Example:** in Polar Inc.'s documented process, typing invoice data that already exists in the vendor's PDF is non-value-adding (the invoice must be recorded, but not typed again); the three-way match, the manager's approval, and the monthly reconciliation are business value-adding; and paying the vendor is value-adding. That sorting points to the improved process in [Reconciling and Improving Processes](./reconciling-and-improving-processes.md#the-improved-process): capture the invoice data instead of typing it, automate the match, and keep the approval in the system.

<MultipleChoice id="MCQ-ISC-00299">

Panda Industries' flowchart of its employee expense reimbursement process includes the four steps below. Which step is business value-adding?

- Reports wait in a tray until the weekly batch is keyed in
  > Waiting adds time and nothing else, so it is non-value-adding and a candidate for elimination.
- An assistant photocopies every receipt before filing the original in a binder
  > A copy that no one uses is a duplicate record, which is non-value-adding.
- The employee receives the reimbursement by direct deposit
  > Paying the employee is the outcome the process exists to deliver, so it is value-adding rather than business value-adding.
- [o] The manager approves each report against the travel policy
  > The approval adds nothing the employee would pay for, but it controls the business's spending, so it is business value-adding: keep it, and make it cheaper if possible.

Value-added analysis sorts every step by whom it serves. Value-adding steps deliver what the process's customer wants, here the employee's reimbursement. Business value-adding steps serve the business rather than the customer, chiefly controls such as the manager's approval, and they stay in the process, though they can often be automated. Non-value-adding steps, such as waiting for a batch and copying receipts no one uses, are candidates for elimination. Only the manager's approval is business value-adding.

</MultipleChoice>

### Cycle Time and Capacity {/* #cycle-time-and-capacity */}

<Picture name="waiting-bill" />

Two measures put numbers on the waiting and the bottlenecks a diagram shows. **Cycle time** is the elapsed time from the start of a process to its end for one item, such as an invoice from receipt to approval for payment. **Touch time** is the time someone, or some system, actually works on the item. Touch time divided by cycle time, often called **cycle time efficiency**, shows how much of the cycle is spent working rather than waiting, and in administrative processes it is usually tiny. An invoice that takes 5 working days of 8 hours (2,400 minutes) to approve but only 12 minutes of work has an efficiency of 12 ÷ 2,400 = 0.5%. Working faster would hardly change the cycle time; removing the waits would.

```drawing
id: FIG-ISC-00070
# 12 minutes of work in a five-day cycle
text: One bar for the 2,400 minutes, or five working days of 8 hours, that an invoice takes to be approved. For 2,388 of them the invoice waits. For 12 minutes, or 0.5%, someone works on it.
stack max=2440
- gray 2388 2,388 minutes ;; Waiting
- green 12 12 minutes ;; Work
```

**Capacity** is how many items a step can handle in a period. The step with the lowest capacity is the **bottleneck**, and the process as a whole can handle no more than its bottleneck. If invoices are captured at 120 an hour, matched at 90 an hour, and approved at 60 an hour, the process can handle 60 an hour, however fast the other steps run. Adding staff anywhere else adds nothing to the output; it only lengthens the queue in front of the bottleneck. And once the bottleneck is relieved, the next slowest step becomes the limit: an extra approver who raises approval to 90 an hour raises the process to 90, not beyond, because matching, also at 90, now limits it.

```drawing
id: FIG-ISC-00071
# The narrowest step sets the pace
text: Two pipes with three sections each, as wide as the invoices each step can handle in an hour. With one approver, capture handles 120, matching 90, and approval 60, so the process handles 60. With one more approver, approval rises to 90, so the process handles 90, and matching now limits it too.
svg h=390
<text x="0" y="36" font-weight="500">One approver: 60 invoices an hour</text><text x="900" y="36" font-weight="500">One more: 90 an hour</text>
<rect x="0" y="82" width="254" height="240" fill="var(--track)" /><text x="127" y="217" text-anchor="middle" font-weight="500">120</text><text class="ax" x="127" y="376" text-anchor="middle">Capture</text><rect x="260" y="112" width="254" height="180" fill="var(--track)" /><text x="387" y="217" text-anchor="middle" font-weight="500">90</text><text class="ax" x="387" y="376" text-anchor="middle">Match</text><rect x="520" y="142" width="254" height="120" fill="var(--tint)" /><text x="647" y="217" text-anchor="middle" font-weight="500">60</text><text class="ax" x="647" y="376" text-anchor="middle">Approve</text>
<rect x="900" y="82" width="254" height="240" fill="var(--track)" /><text x="1027" y="217" text-anchor="middle" font-weight="500">120</text><text class="ax" x="1027" y="376" text-anchor="middle">Capture</text><rect x="1160" y="112" width="254" height="180" fill="var(--tint)" /><text x="1287" y="217" text-anchor="middle" font-weight="500">90</text><text class="ax" x="1287" y="376" text-anchor="middle">Match</text><rect x="1420" y="112" width="254" height="180" fill="var(--tint)" /><text x="1547" y="217" text-anchor="middle" font-weight="500">90</text><text class="ax" x="1547" y="376" text-anchor="middle">Approve</text>
[phone]
svg h=800 w=760
<text x="0" y="36" font-weight="500">One approver: 60 invoices an hour</text>
<rect x="0" y="74" width="248" height="240" fill="var(--track)" /><text x="124" y="209" text-anchor="middle" font-weight="500">120</text><text class="ax" x="124" y="368" text-anchor="middle">Capture</text><rect x="254" y="104" width="248" height="180" fill="var(--track)" /><text x="378" y="209" text-anchor="middle" font-weight="500">90</text><text class="ax" x="378" y="368" text-anchor="middle">Match</text><rect x="508" y="134" width="248" height="120" fill="var(--tint)" /><text x="632" y="209" text-anchor="middle" font-weight="500">60</text><text class="ax" x="632" y="368" text-anchor="middle">Approve</text>
<text x="0" y="456" font-weight="500">One more: 90 an hour</text>
<rect x="0" y="494" width="248" height="240" fill="var(--track)" /><text x="124" y="629" text-anchor="middle" font-weight="500">120</text><text class="ax" x="124" y="788" text-anchor="middle">Capture</text><rect x="254" y="524" width="248" height="180" fill="var(--tint)" /><text x="378" y="629" text-anchor="middle" font-weight="500">90</text><text class="ax" x="378" y="788" text-anchor="middle">Match</text><rect x="508" y="524" width="248" height="180" fill="var(--tint)" /><text x="632" y="629" text-anchor="middle" font-weight="500">90</text><text class="ax" x="632" y="788" text-anchor="middle">Approve</text>
```

<MultipleChoice id="MCQ-ISC-00300">

Grizzly Inc. timed a sample of vendor invoices through its approval process. On average, an invoice took 5 working days of 8 hours (40 working hours) from receipt to approval for payment. A clerk spent 18 minutes keying and matching it, and the approver spent 6 minutes reviewing it. Grizzly's clerks are paid \$40 an hour. What is the process's cycle time efficiency?

- 0.75%
  > This counts only the clerk's 18 minutes. The approver's 6 minutes of review are touch time too.
- [o] 1.00%
  > Touch time is 18 + 6 = 24 minutes, and cycle time is 40 hours, or 2,400 minutes, so the efficiency is 24 ÷ 2,400 = 1%.
- 60.00%
  > This divides 24 minutes by 40 hours without converting the hours to minutes. Both times must be in the same unit.
- 99.00%
  > This is the share of the cycle spent waiting (2,376 of 2,400 minutes), not the share spent working.

Cycle time efficiency is touch time divided by cycle time. Touch time is the work actually done on the invoice: 18 minutes by the clerk and 6 by the approver, or 24 minutes. Cycle time is 40 working hours, or 2,400 minutes. 24 ÷ 2,400 = 1%, so the invoice spends 99% of its cycle waiting. The clerks' pay rate does not enter the calculation. The improvement to look for is removing the waits, for example by routing approvals through workflow, rather than speeding up the 24 minutes of work.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00301">

Kodiak Corp.'s invoice process has three steps in sequence, each staffed by its own team. Capture has 4 clerks, each handling 30 invoices an hour; matching has 3 clerks, each handling 25 an hour; and approval has 2 approvers, each handling 45 an hour. In peak season, 85 invoices arrive an hour. Kodiak adds one clerk to matching. After the change, how many invoices an hour can the process handle?

- 85
  > This is the number of invoices arriving each hour, the demand on the process, not its capacity.
- [o] 90
  > Matching rises to 100 an hour, which makes approval, at 90 an hour, the new bottleneck. The process can handle no more than its slowest step.
- 100
  > This is matching's new capacity. Once matching rises above approval's 90 an hour, approval becomes the bottleneck.
- 120
  > This is capture's capacity. Invoices can be captured that fast, but they then queue in front of the slower steps.

A process can handle no more than its bottleneck, the step with the lowest capacity. Before the change, capture handles 4 × 30 = 120 invoices an hour, matching 3 × 25 = 75, and approval 2 × 45 = 90, so matching is the bottleneck at 75. A fourth matching clerk raises matching to 100, and approval, at 90, becomes the bottleneck. The process can now handle 90 invoices an hour, enough for the peak of 85. More matching clerks would add nothing until approval's capacity rises too.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Point |
|---|---|
| Business process model | A diagram of steps, decisions, documents, data, and roles; investigate it for improvements |
| Flowcharts | Sequence and control: documents, manual and computer steps, decisions, databases, connectors |
| Data flow diagrams | Data, not sequence: entities, processes, data stores, flows; context and level 0 must balance |
| BPMN | Pools, lanes, events, activities, gateways; sequence flow within a pool, message flow between pools |
| Reading for improvements | Bottlenecks, re-keying, duplicate entry, rework, missing controls, conflicting duties in a lane, single points of failure, unused documents, steps with no output, unowned data stores |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00032 */} **Bear Co.**'s level 0 payroll DFD shows "2 Calculate pay" reading from "D1 Employee master" and "D2 Approved timesheets" and writing to "D3 Payroll register." Can it show whether supervisors approve timesheets before pay is calculated?

2. {/* #PRB-ISC-00033 */} **Grizzly Inc.**'s level 0 sales DFD shows a process "4 Prepare commission report" that reads two data stores but has no outgoing flow. What is wrong, and what might it mean for the process?

3. {/* #PRB-ISC-00034 */} **Panda Industries**' BPMN diagram for payroll has one lane, for the payroll clerk, holding "Add new employee," "Enter hours," "Calculate pay," and "Release direct deposits." What does it reveal, and what should change?

:::tip[Answers]

1. **No.** A DFD shows data flows and stores, not sequence or control. A store named "Approved timesheets" says what the data should be, not who approved it or when. A flowchart or BPMN diagram with the supervisor's approval, in its own lane, before the calculation would show it, and a walkthrough would confirm it.

2. It is a **black hole**, a process with inputs and no output. Either the diagram leaves out the output (the report sent to sales managers), or the step produces nothing anyone uses and can be eliminated.

3. A **segregation of duties** conflict: the clerk authorizes (adds employees), records (enters hours and calculates pay), and controls the payment (releases deposits), so could add and pay a fictitious employee. Move adding employees to HR, have someone else approve and release each payroll, enforce the split with system roles, and have someone independent review employee master changes.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00302">

Bear Co.'s flowchart of sales order processing ends at the bottom of the page with a symbol shaped like home plate, marked B. The billing flowchart, filed behind it, begins with the same symbol, also marked B. What does the symbol show?

- [o] The flow continues on another page
  > The pentagon shaped like home plate is an off-page connector. The matching letter B shows where the sales order flow picks up on the billing flowchart.
- The flow continues elsewhere on this page
  > A flow that continues on the same page uses an on-page connector, a small circle with a letter.
- The process ends at this point
  > The start or end of a process is a terminal symbol, a box with rounded ends. A connector means the flow goes on.
- A document is sent to the billing department
  > A document is drawn with a wavy bottom. A connector carries the flow itself onward, whatever moves along it.

Connectors keep a flowchart readable without long lines across it. An on-page connector, a small circle with a letter, joins two points on the same page; an off-page connector, shaped like home plate, continues the flow on another page, where a symbol with the same letter picks it up. Bear's sales order flowchart therefore hands off to its billing flowchart at connector B.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00303">

Polar Inc.'s flowchart of invoice processing shows a cylinder labeled "Vendor master" feeding the step where the clerk keys each invoice. An analyst is now drawing a level 0 data flow diagram of the same process. How should the vendor master appear on the DFD?

- As an external entity, drawn as a rectangle, that sends vendor data
  > External entities are people, organizations, or systems outside the process. The vendor master is data kept inside it.
- As a process, drawn as a rounded rectangle, that supplies vendor data
  > A process does work that transforms data. The vendor master holds data at rest and does no work.
- [o] As a data store, drawn as two parallel lines, read by a process
  > A database on a flowchart is data at rest, which a DFD draws as a data store. The process that records invoices reads vendor data from it.
- As a data flow, drawn as an arrow labeled with vendor data
  > The arrow from the store to the process is a data flow, but the vendor master itself is where the data is kept.

The two notations draw the same thing differently. A flowchart shows a database as a cylinder; a DFD shows data at rest as a data store, drawn as two parallel lines, and connects it to a process with a labeled data flow. On Polar's level 0 diagram, a store such as "D1 Vendor master" would send vendor data to a process such as "1 Record invoice." Because every data flow starts or ends at a process, the store connects to the recording process, never directly to the vendor or to another store.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00304">

Kodiak Corp.'s level 0 data flow diagram of cash disbursements shows the process "3 Print payment register" sending a payment register to the treasurer, an external entity. No data flow enters process 3 from any process, data store, or entity. What is wrong with the diagram?

- Process 3 is a black hole, a process with no output
  > A black hole has inputs and no output. Process 3 has an output, the register, and no inputs.
- [o] Process 3 is a miracle, a process with no inputs
  > A process that produces output from nothing is a miracle. Either the diagram leaves out its input, such as payment data from a data store, or the process cannot work as drawn.
- The diagram does not balance with its context diagram
  > Balancing compares the flows that cross the boundary with those on the context diagram. Nothing suggests a boundary flow is missing; one process lacks an input.
- A process cannot send data to an external entity
  > Every data flow must start or end at a process, and this one starts at process 3, so a flow to an external entity is allowed.

A DFD process transforms inputs into outputs, so it needs both. A process with inputs but no output is a black hole; one with outputs but no inputs, like process 3, is a miracle. A payment register must be built from payment data, so the diagram probably leaves out a flow into process 3 from a data store of payments made. The reviewer should correct the diagram before relying on it, and confirm where the register's data actually comes from.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00305">

Grizzly Inc. is drawing its order-to-cash process in BPMN. Grizzly's ERP system performs the credit check on each order automatically, and Grizzly's customers and its bank also take part in the process. How should the diagram show the ERP system?

- As a separate pool that exchanges messages with Grizzly
  > A pool is a participant, such as Grizzly, a customer, or the bank. The ERP system is part of Grizzly, not a separate participant.
- As a gateway that routes each order down one path
  > A gateway splits or merges the flow. The ERP system performs work, and work belongs to a lane.
- As an event that starts each credit check
  > An event is something that happens, such as an order arriving. The ERP system is what performs the check.
- [o] As a lane in Grizzly's pool holding its activities
  > A lane is a role or system within a participant. Putting the credit check in the ERP system's lane shows that the system performs it.

In BPMN, a pool is a participant and a lane is a role or system within it. Grizzly, its customers, and its bank are separate participants, each with its own pool, and communication among them is drawn as message flows. The ERP system belongs to Grizzly, so it is a lane in Grizzly's pool beside the lanes for people, and the activities it performs, such as the automated credit check, sit in that lane.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00306">

Bear Co.'s auditor wants a one-page model that shows every flow of data between Bear's payroll process and the parties outside it (employees, Bear's bank, and the tax authorities), without any of the internal steps. Which of the following models fits best?

- [o] A context diagram of payroll
  > A context diagram shows the whole process as one process with every external entity around it, so it shows what crosses the boundary and nothing else.
- A level 0 data flow diagram of payroll
  > A level 0 DFD keeps the same boundary flows but opens payroll into its internal processes and data stores, which the auditor wants to leave out.
- A document flowchart of payroll
  > A document flowchart follows documents among departments step by step. It shows the internal flow, not a one-page summary of the boundary.
- A BPMN diagram with a lane for each payroll role
  > Message flows to other pools would show what crosses the boundary, but the lanes would show every internal activity as well.

Each model answers its own question. What crosses the boundary between a process and the parties outside it is shown by a DFD context diagram, or by BPMN message flows, but only the context diagram shows nothing else: payroll as a single process, numbered 0, with time data coming in from employees and pay, payments, and returns going out to employees, the bank, and the tax authorities. Lower-level DFDs, flowcharts, and BPMN diagrams add the internal steps the auditor does not want here.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00307">

Kodiak Corp.'s flowchart of accounts payable shows an arrow from "Buyer resolves exception" back up to "ERP matches invoice." Of the 2,000 invoices Kodiak receives each month, 20% fail the first match, nearly all because purchase order prices are out of date. Each failure takes 15 minutes of a buyer's time and 6 minutes of a clerk's time, and both cost \$40 an hour. What does the loop cost Kodiak a year?

- \$5,600
  > This is one month's cost, 140 hours at \$40. The question asks for a year.
- \$48,000
  > This counts only the buyers' 15 minutes a failure. The clerks' 6 minutes are part of the rework too.
- [o] \$67,200
  > 400 failures a month at 21 minutes each is 140 hours a month, or 1,680 hours a year, which at \$40 an hour is \$67,200.
- \$336,000
  > This applies the 21 minutes to all 2,000 invoices. Only the 20% that fail the first match go around the loop.

An arrow back to an earlier step is rework. 20% of 2,000 is 400 failed matches a month, each taking 15 + 6 = 21 minutes: 8,400 minutes, or 140 hours, a month. Over a year that is 1,680 hours, or \$67,200 at \$40 an hour. The improvement is to fix the cause upstream, by keeping purchase order prices current so that invoices pass the first match, rather than to staff the exception queue the loop feeds.

</MultipleChoice>
