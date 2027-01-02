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

```drawing
id: FIG-ISC-00354
# The invoice bills for 50 more than Receiving recorded
text: Bars to compare. Purchase order: 500 cartons. Receiving record: 450 cartons and 50. Invoice: 500 cartons. The gap is 10% of the invoice, and the limit is 2%.
stack max=500 Purchase order
- gray 500 500 cartons
stack max=500 Receiving record
- gray 450 450 cartons
- (hatch) 50 __50__
stack max=500 Invoice
- dark 500 500 cartons
small The gap is 10% of the invoice, and the limit is 2%.
```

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

```drawing
id: FIG-ISC-00355
# The letter in the triangle gives the order of the file
text: Three flowchart symbols, each an inverted triangle with a letter in it. A is a file in alphabetical order, N a file in numerical order, and D a file in date order, which is how the time cards are kept.
svg h=182 w=1460
<path d="M105 2H235L170 114Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="170" y="55" text-anchor="middle" font-weight="500">A</text>
<text x="170" y="170" text-anchor="middle">Alphabetical order</text>
<path d="M625 2H755L690 114Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="690" y="55" text-anchor="middle" font-weight="500">N</text>
<text x="690" y="170" text-anchor="middle">Numerical order</text>
<path d="M1175 2H1305L1240 114Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="1240" y="55" text-anchor="middle" font-weight="500">D</text>
<text x="1240" y="170" text-anchor="middle" font-weight="500">Date order: the time cards</text>
[phone]
svg h=222 w=760
<path d="M45 2H175L110 114Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="110" y="55" text-anchor="middle" font-weight="500">A</text>
<text x="110" y="170" class="sm" text-anchor="middle"><tspan x="110">Alphabetical</tspan><tspan x="110" dy="40">order</tspan></text>
<path d="M315 2H445L380 114Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="380" y="55" text-anchor="middle" font-weight="500">N</text>
<text x="380" y="170" class="sm" text-anchor="middle"><tspan x="380">Numerical</tspan><tspan x="380" dy="40">order</tspan></text>
<path d="M585 2H715L650 114Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="650" y="55" text-anchor="middle" font-weight="500">D</text>
<text x="650" y="170" class="sm" text-anchor="middle" font-weight="500"><tspan x="650">Date order:</tspan><tspan x="650" dy="40">the time cards</tspan></text>
```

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

```drawing
id: FIG-ISC-00356
# Three steps, and a shape for each
text: Three steps joined by arrows. The clerk counts the delivery, a manual operation, drawn as a trapezoid. The clerk types the quantities, a manual input, drawn as a shape with a sloped top. The ERP system updates the order, a computer process, drawn as a rectangle.
svg h=232 w=1480
<path d="M85 7H295L257.9 113H122.1Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="190" y="169" text-anchor="middle" font-weight="500">Counts the delivery</text>
<text x="190" y="215" class="ax" text-anchor="middle">Manual operation</text>
<path d="M645 38.8L855 7V113H645Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="750" y="169" text-anchor="middle" font-weight="500">Types the quantities</text>
<text x="750" y="215" class="ax" text-anchor="middle">Manual input</text>
<path d="M311 60L629 60" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M616.6 51.5L629 60L616.6 68.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1205 7H1415V113H1205Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1310" y="169" text-anchor="middle" font-weight="500">Updates the order</text>
<text x="1310" y="215" class="ax" text-anchor="middle">Computer process</text>
<path d="M871 60L1189 60" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1176.6 51.5L1189 60L1176.6 68.5" fill="none" stroke="var(--text)" stroke-width="4" />
[phone]
svg h=480 w=760
<path d="M4 4H184L150.4 100H37.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="230" y="44" font-weight="500">Counts the delivery</text>
<text x="230" y="88" class="ax">Manual operation</text>
<path d="M4 218.8L184 190V286H4Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="230" y="230" font-weight="500">Types the quantities</text>
<text x="230" y="274" class="ax">Manual input</text>
<path d="M94 110L94 180" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M102.5 167.6L94 180L85.5 167.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M4 376H184V472H4Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="230" y="416" font-weight="500">Updates the order</text>
<text x="230" y="460" class="ax">Computer process</text>
<path d="M94 296L94 366" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M102.5 353.6L94 366L85.5 353.6" fill="none" stroke="var(--text)" stroke-width="4" />
```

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

```drawing
id: FIG-ISC-00357
# The tax return got lost on the way down
text: Two diagrams of payroll. In the context diagram, a tax return flows from process 0, Payroll, to the IRS. In the level 0 diagram, which has four processes, no flow goes to the IRS.
svg h=206 w=1524
<text x="0" y="36" font-weight="500">Context diagram</text>
<path d="M18 88H202A16 16 0 0 1 218 104V176A16 16 0 0 1 202 192H18A16 16 0 0 1 2 176V104A16 16 0 0 1 18 88Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="110" y="153" text-anchor="middle">0 Payroll</text>
<path d="M232 140L496 140" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M483.6 131.5L496 140L483.6 148.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="364" y="118" class="ax" text-anchor="middle">Tax return</text>
<path d="M512 88H658V192H512Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="585" y="153" text-anchor="middle">IRS</text>
<text x="860" y="36" font-weight="500">Level 0 diagram</text>
<path d="M874 82H950A12 12 0 0 1 962 94V122A12 12 0 0 1 950 134H874A12 12 0 0 1 862 122V94A12 12 0 0 1 874 82Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="912" y="121" text-anchor="middle">1</text>
<path d="M990 82H1066A12 12 0 0 1 1078 94V122A12 12 0 0 1 1066 134H990A12 12 0 0 1 978 122V94A12 12 0 0 1 990 82Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1028" y="121" text-anchor="middle">2</text>
<path d="M874 148H950A12 12 0 0 1 962 160V188A12 12 0 0 1 950 200H874A12 12 0 0 1 862 188V160A12 12 0 0 1 874 148Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="912" y="187" text-anchor="middle">3</text>
<path d="M990 148H1066A12 12 0 0 1 1078 160V188A12 12 0 0 1 1066 200H990A12 12 0 0 1 978 188V160A12 12 0 0 1 990 148Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1028" y="187" text-anchor="middle">4</text>
<path d="M1100 140L1356 140" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M1343.6 131.5L1356 140L1343.6 148.5" fill="none" stroke="var(--road)" stroke-width="4" />
<text x="1228" y="118" text-anchor="middle" font-weight="500" fill="var(--green-text)">No flow</text>
<path d="M1372 88H1518V192H1372Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" />
<text x="1445" y="153" class="ax" text-anchor="middle">IRS</text>
[phone]
svg h=470 w=760
<text x="0" y="36" font-weight="500">Context diagram</text>
<path d="M18 88H202A16 16 0 0 1 218 104V176A16 16 0 0 1 202 192H18A16 16 0 0 1 2 176V104A16 16 0 0 1 18 88Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="110" y="153" text-anchor="middle">0 Payroll</text>
<path d="M232 140L476 140" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M463.6 131.5L476 140L463.6 148.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="354" y="118" class="ax" text-anchor="middle">Tax return</text>
<path d="M492 88H638V192H492Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="565" y="153" text-anchor="middle">IRS</text>
<text x="0" y="298" font-weight="500">Level 0 diagram</text>
<path d="M14 344H90A12 12 0 0 1 102 356V384A12 12 0 0 1 90 396H14A12 12 0 0 1 2 384V356A12 12 0 0 1 14 344Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="52" y="383" text-anchor="middle">1</text>
<path d="M130 344H206A12 12 0 0 1 218 356V384A12 12 0 0 1 206 396H130A12 12 0 0 1 118 384V356A12 12 0 0 1 130 344Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="168" y="383" text-anchor="middle">2</text>
<path d="M14 410H90A12 12 0 0 1 102 422V450A12 12 0 0 1 90 462H14A12 12 0 0 1 2 450V422A12 12 0 0 1 14 410Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="52" y="449" text-anchor="middle">3</text>
<path d="M130 410H206A12 12 0 0 1 218 422V450A12 12 0 0 1 206 462H130A12 12 0 0 1 118 450V422A12 12 0 0 1 130 410Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="168" y="449" text-anchor="middle">4</text>
<path d="M240 402L476 402" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M463.6 393.5L476 402L463.6 410.5" fill="none" stroke="var(--road)" stroke-width="4" />
<text x="358" y="380" text-anchor="middle" font-weight="500" fill="var(--green-text)">No flow</text>
<path d="M492 350H638V454H492Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" />
<text x="565" y="415" class="ax" text-anchor="middle">IRS</text>
```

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

```drawing
id: FIG-ISC-00358
# Data reaches a store only through a process
text: Two versions of a diagram. As drawn, the invoice goes from the vendor straight to the data store D2 Open payables, and nothing does the work. Corrected, it goes from the vendor to a process, Record the invoice, and from there to D2.
svg h=286 w=1400
<text x="0" y="70" font-weight="500">As drawn</text>
<text x="0" y="114" class="ax">Nothing does the work</text>
<text x="0" y="226" font-weight="500">Corrected</text>
<text x="0" y="270" class="ax">A process in between</text>
<path d="M480 22H670V122H480Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="575" y="85" text-anchor="middle">Vendor</text>
<path d="M682 72L1148 72" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M1135.6 63.5L1148 72L1135.6 80.5" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M1160 22H1390M1160 122H1390" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1275" y="64" text-anchor="middle"><tspan x="1275">D2 Open</tspan><tspan x="1275" dy="42">payables</tspan></text>
<path d="M480 180H670V280H480Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="575" y="243" text-anchor="middle">Vendor</text>
<path d="M682 230L778 230" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M765.6 221.5L778 230L765.6 238.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M806 180H1024A16 16 0 0 1 1040 196V264A16 16 0 0 1 1024 280H806A16 16 0 0 1 790 264V196A16 16 0 0 1 806 180Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="915" y="222" text-anchor="middle"><tspan x="915">Record</tspan><tspan x="915" dy="42">the invoice</tspan></text>
<path d="M1052 230L1148 230" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1135.6 221.5L1148 230L1135.6 238.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1160 180H1390M1160 280H1390" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1275" y="222" text-anchor="middle"><tspan x="1275">D2 Open</tspan><tspan x="1275" dy="42">payables</tspan></text>
[phone]
svg h=382 w=760
<text x="0" y="34" font-weight="500">As drawn</text>
<path d="M4 62H154V162H4Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="79" y="125" class="sm" text-anchor="middle">Vendor</text>
<path d="M166 112L538 112" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M525.6 103.5L538 112L525.6 120.5" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M550 62H736M550 162H736" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="643" y="104" class="sm" text-anchor="middle"><tspan x="643">D2 Open</tspan><tspan x="643" dy="42">payables</tspan></text>
<text x="0" y="236" font-weight="500">Corrected</text>
<path d="M4 264H154V364H4Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="79" y="327" class="sm" text-anchor="middle">Vendor</text>
<path d="M166 314L232 314" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M219.6 305.5L232 314L219.6 322.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M260 264H444A16 16 0 0 1 460 280V348A16 16 0 0 1 444 364H260A16 16 0 0 1 244 348V280A16 16 0 0 1 260 264Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="352" y="306" class="sm" text-anchor="middle"><tspan x="352">Record</tspan><tspan x="352" dy="42">the invoice</tspan></text>
<path d="M472 314L538 314" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M525.6 305.5L538 314L525.6 322.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M550 264H736M550 364H736" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="643" y="306" class="sm" text-anchor="middle"><tspan x="643">D2 Open</tspan><tspan x="643" dy="42">payables</tspan></text>
```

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

```drawing
id: FIG-ISC-00359
# From how it runs today to how it will run
text: A timeline. Current physical: How billing runs today. Logical: What billing must do. Improved logical: What it should do. New physical: How it will run.
timeline 0..3
- 0 w=340 Current physical ;; How billing runs today
- 1 w=340 __Logical__ ;; What billing must do
- 2 w=340 Improved logical ;; What it should do
- 3 w=340 New physical ;; How it will run
```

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
%%{init: {"flowchart": {"rankSpacing": 20, "padding": 10}}}%%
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

```drawing
id: FIG-ISC-00360
# Dashed between the pools, solid inside one
text: A sketch of a BPMN diagram. The customer is a pool of its own. Bear's pool has a lane each for sales, the warehouse, and billing. A dashed arrow, a message flow, brings the order from the customer's pool to Bear's sales lane. Solid arrows, the sequence flow, carry the work from lane to lane inside Bear's pool.
svg h=488 w=1206
<path d="M2 2H1202V98H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="63">Customer</text>
<path d="M2 196H1202V484H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="257">Sales</text>
<path d="M2 292H1202" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="353">Warehouse</text>
<path d="M2 388H1202" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="449">Billing</text>
<path d="M308 26H372A10 10 0 0 1 382 36V64A10 10 0 0 1 372 74H308A10 10 0 0 1 298 64V36A10 10 0 0 1 308 26Z" fill="none" stroke="var(--text)" stroke-width="4" />
<circle cx="340" cy="244" r="20" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M340 78L340 220" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 9" /><path d="M348.5 207.6L340 220L331.5 207.6" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M548 220H612A10 10 0 0 1 622 230V258A10 10 0 0 1 612 268H548A10 10 0 0 1 538 258V230A10 10 0 0 1 548 220Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M788 316H852A10 10 0 0 1 862 326V354A10 10 0 0 1 852 364H788A10 10 0 0 1 778 354V326A10 10 0 0 1 788 316Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1028 412H1092A10 10 0 0 1 1102 422V450A10 10 0 0 1 1092 460H1028A10 10 0 0 1 1018 450V422A10 10 0 0 1 1028 412Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M364 244L532 244" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M519.6 235.5L532 244L519.6 252.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M626 244L820 244L820 312" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M828.5 299.6L820 312L811.5 299.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M866 340L1060 340L1060 408" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1068.5 395.6L1060 408L1051.5 395.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="366" y="160" font-weight="500" fill="var(--green-text)">Message flow: the order arrives</text>
<text x="840" y="257" class="ax">Sequence flow</text>
[phone]
svg h=488 w=760
<path d="M2 2H754V98H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="63">Customer</text>
<path d="M2 196H754V484H2Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="257">Sales</text>
<path d="M2 292H754" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="353">Warehouse</text>
<path d="M2 388H754" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="20" y="449">Billing</text>
<path d="M238 26H302A10 10 0 0 1 312 36V64A10 10 0 0 1 302 74H238A10 10 0 0 1 228 64V36A10 10 0 0 1 238 26Z" fill="none" stroke="var(--text)" stroke-width="4" />
<circle cx="270" cy="244" r="20" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M270 78L270 220" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 9" /><path d="M278.5 207.6L270 220L261.5 207.6" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M378 220H442A10 10 0 0 1 452 230V258A10 10 0 0 1 442 268H378A10 10 0 0 1 368 258V230A10 10 0 0 1 378 220Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M518 316H582A10 10 0 0 1 592 326V354A10 10 0 0 1 582 364H518A10 10 0 0 1 508 354V326A10 10 0 0 1 518 316Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M658 412H722A10 10 0 0 1 732 422V450A10 10 0 0 1 722 460H658A10 10 0 0 1 648 450V422A10 10 0 0 1 658 412Z" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M294 244L362 244" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M349.6 235.5L362 244L349.6 252.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M456 244L550 244L550 312" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M558.5 299.6L550 312L541.5 299.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M596 340L690 340L690 408" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M698.5 395.6L690 408L681.5 395.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="296" y="160" font-weight="500" fill="var(--green-text)">Message flow</text>
<text x="488" y="353" class="ax" text-anchor="end">Sequence flow</text>
```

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

```drawing
id: FIG-ISC-00361
# The O takes every path whose condition is true
text: A gateway marked O with three paths. Foreign vendor is no, so the review of tax forms is skipped. Bank account supplied is yes, so Panda calls back to verify it. Over $100,000 is yes, so Panda obtains a credit report. A second gateway marked O waits for both, and then the vendor is activated.
svg h=364 w=1504
<path d="M14 186L60 140L106 186L60 232Z" fill="none" stroke="var(--text)" stroke-width="4" />
<circle cx="60" cy="186" r="17" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1104 186L1150 140L1196 186L1150 232Z" fill="none" stroke="var(--text)" stroke-width="4" />
<circle cx="1150" cy="186" r="17" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M60 138L60 56L556 56" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M543.6 47.5L556 56L543.6 64.5" fill="none" stroke="var(--road)" stroke-width="4" />
<path d="M956 56L1150 56L1150 134" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" /><path d="M1158.5 121.6L1150 134L1141.5 121.6" fill="none" stroke="var(--road)" stroke-width="4" />
<text x="140" y="38" class="ax">Foreign vendor? No</text>
<path d="M588 14H936A16 16 0 0 1 952 30V82A16 16 0 0 1 936 98H588A16 16 0 0 1 572 82V30A16 16 0 0 1 588 14Z" fill="none" stroke="var(--road)" stroke-width="4" stroke-dasharray="10 10" />
<text x="762" y="69" class="ax" text-anchor="middle">Review tax forms</text>
<path d="M110 186L556 186" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M543.6 177.5L556 186L543.6 194.5" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M956 186L1100 186" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1087.6 177.5L1100 186L1087.6 194.5" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="140" y="168">Bank account supplied? Yes</text>
<path d="M588 144H936A16 16 0 0 1 952 160V212A16 16 0 0 1 936 228H588A16 16 0 0 1 572 212V160A16 16 0 0 1 588 144Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="762" y="199" text-anchor="middle">Call back to verify it</text>
<path d="M60 234L60 316L556 316" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M543.6 307.5L556 316L543.6 324.5" fill="none" stroke="var(--green)" stroke-width="5" />
<path d="M956 316L1150 316L1150 238" fill="none" stroke="var(--green)" stroke-width="5" /><path d="M1141.5 250.4L1150 238L1158.5 250.4" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="140" y="298">Over $100,000? Yes</text>
<path d="M588 274H936A16 16 0 0 1 952 290V342A16 16 0 0 1 936 358H588A16 16 0 0 1 572 342V290A16 16 0 0 1 588 274Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="762" y="329" text-anchor="middle">Obtain a credit report</text>
<path d="M1200 186L1256 186" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1243.6 177.5L1256 186L1243.6 194.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1278 144H1482A16 16 0 0 1 1498 160V212A16 16 0 0 1 1482 228H1278A16 16 0 0 1 1262 212V160A16 16 0 0 1 1278 144Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1380" y="199" text-anchor="middle">Activate</text>
[phone]
table Path | This vendor | Activity
- Foreign | No | Skipped
- Gives a bank account | Yes | __Callback__
- Over $100,000 a year | Yes | __Credit report__
- (total) Activate | | After both
```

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

```drawing
id: FIG-ISC-00362
# The longer check sets the time, not the two together
text: A timeline. Start. Hour 1. Hour 6. Hour 9: Order released. A period: Enter. A period: Check credit, 5 hours. A period: Inventory, 2 hours. A period: Pick and release.
timeline 0..9
- 0 w=260 Start
- 1 w=260 Hour 1
- 6 w=260 Hour 6
- 9 w=260 __Hour 9__ ;; Order released
- span gray 0..1 Enter
- span green 1..6 Check credit, 5 hours
- span row=2 gray 1..3 Inventory, 2 hours
- span gray 6..9 Pick and release
```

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

```drawing
id: FIG-ISC-00363
# The alarm goes off, and the approval goes on
text: A timeline. Requisition arrives. 2 days: Purchasing manager notified. A period: The department head can still approve.
timeline 0..5
- 0 w=340 Requisition arrives
- 2 w=420 2 days ;; __Purchasing manager notified__
- span gray 0..5 The department head can still approve
```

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

```drawing
id: FIG-ISC-00364
# Every copy is followed until it is filed
text: A sketch of a document flowchart with a column for each department. The first prepares the receiving report and keeps copy 1. The second gets copy 2, and the third gets copy 3. Each copy ends in an inverted triangle, a paper file, marked for date, numerical, or alphabetical order.
svg h=376 w=1290
<text x="215" y="36" text-anchor="middle" font-weight="500">Prepares it</text>
<path d="M115 78H315V169.5C265 146.6 235 164.3 215 175.8C191 188.2 155 188.2 115 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="215" y="135" text-anchor="middle">Copy 1</text>
<path d="M215 192L215 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M223.5 239.6L215 252L206.5 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M157 266H273L215 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="215" y="313" text-anchor="middle" font-weight="500">D</text>
<text x="645" y="36" text-anchor="middle" font-weight="500">Gets a copy</text>
<path d="M545 78H745V169.5C695 146.6 665 164.3 645 175.8C621 188.2 585 188.2 545 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="645" y="135" text-anchor="middle">Copy 2</text>
<path d="M645 192L645 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M653.5 239.6L645 252L636.5 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M587 266H703L645 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="645" y="313" text-anchor="middle" font-weight="500">N</text>
<path d="M327 130L531 130" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M518.6 121.5L531 130L518.6 138.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M430 0V372" />
<text x="1075" y="36" text-anchor="middle" font-weight="500">Gets a copy</text>
<path d="M975 78H1175V169.5C1125 146.6 1095 164.3 1075 175.8C1051 188.2 1015 188.2 975 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1075" y="135" text-anchor="middle">Copy 3</text>
<path d="M1075 192L1075 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1083.5 239.6L1075 252L1066.5 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1017 266H1133L1075 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="1075" y="313" text-anchor="middle" font-weight="500">A</text>
<path d="M757 130L961 130" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M948.6 121.5L961 130L948.6 138.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M860 0V372" />
[phone]
svg h=376 w=760
<text x="126.5" y="36" class="sm" text-anchor="middle" font-weight="500">Prepares it</text>
<path d="M51.5 78H201.5V169.5C164 146.6 141.5 164.3 126.5 175.8C108.5 188.2 81.5 188.2 51.5 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="126.5" y="135" class="sm" text-anchor="middle">Copy 1</text>
<path d="M126.5 192L126.5 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M135 239.6L126.5 252L118 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M68.5 266H184.5L126.5 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="126.5" y="313" text-anchor="middle" font-weight="500">D</text>
<text x="379.5" y="36" class="sm" text-anchor="middle" font-weight="500">Gets a copy</text>
<path d="M304.5 78H454.5V169.5C417 146.6 394.5 164.3 379.5 175.8C361.5 188.2 334.5 188.2 304.5 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="379.5" y="135" class="sm" text-anchor="middle">Copy 2</text>
<path d="M379.5 192L379.5 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M388 239.6L379.5 252L371 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M321.5 266H437.5L379.5 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="379.5" y="313" text-anchor="middle" font-weight="500">N</text>
<path d="M213.5 130L290.5 130" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M278.1 121.5L290.5 130L278.1 138.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M253 0V372" />
<text x="632.5" y="36" class="sm" text-anchor="middle" font-weight="500">Gets a copy</text>
<path d="M557.5 78H707.5V169.5C670 146.6 647.5 164.3 632.5 175.8C614.5 188.2 587.5 188.2 557.5 171.6Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="632.5" y="135" class="sm" text-anchor="middle">Copy 3</text>
<path d="M632.5 192L632.5 252" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M641 239.6L632.5 252L624 239.6" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M574.5 266H690.5L632.5 366Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="632.5" y="313" text-anchor="middle" font-weight="500">A</text>
<path d="M466.5 130L543.5 130" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M531.1 121.5L543.5 130L531.1 138.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path class="gr" d="M506 0V372" />
```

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

```drawing
id: FIG-ISC-00365
# The system already had what the clerk types
text: Two rows of pictures. Now, shipment data goes from the warehouse system to a printed packing slip, then to a clerk who types it, and then to the ERP system. Better, it goes from the warehouse system straight to the ERP system.
svg h=516
<text x="0" y="90" font-weight="500">Now</text>
<text x="0" y="134" class="ax">Typed a second time</text>
<text x="0" y="368" font-weight="500">Better</text>
<text x="0" y="412" class="ax">Sent once</text>
<picture name="servers" x="520" y="140" width="136" height="136" />
<text x="520" y="190" text-anchor="middle"><tspan x="520">Warehouse</tspan><tspan x="520" dy="42">system</tspan></text>
<picture name="form" x="880" y="140" width="136" height="136" />
<road y="92" from="608" to="792" />
<text x="880" y="190" text-anchor="middle"><tspan x="880">Printed</tspan><tspan x="880" dy="42">packing slip</tspan></text>
<picture name="typing" x="1240" y="140" width="136" height="136" />
<road y="92" from="968" to="1152" />
<text x="1240" y="190" text-anchor="middle" fill="var(--green-text)"><tspan x="1240">Clerk</tspan><tspan x="1240" dy="42">types it</tspan></text>
<picture name="database" x="1600" y="140" width="136" height="136" />
<road y="92" from="1328" to="1512" />
<text x="1600" y="190" text-anchor="middle"><tspan x="1600">ERP</tspan><tspan x="1600" dy="42">system</tspan></text>
<picture name="servers" x="520" y="418" width="136" height="136" />
<text x="520" y="468" text-anchor="middle"><tspan x="520">Warehouse</tspan><tspan x="520" dy="42">system</tspan></text>
<picture name="database" x="1600" y="418" width="136" height="136" />
<road y="370" from="608" to="1512" />
<text x="1600" y="468" text-anchor="middle"><tspan x="1600">ERP</tspan><tspan x="1600" dy="42">system</tspan></text>
[phone]
svg h=580 w=760
<text x="0" y="36" font-weight="500">Now: typed a second time</text>
<picture name="servers" x="80" y="176" width="112" height="112" />
<text x="80" y="226" class="sm" text-anchor="middle"><tspan x="80">Warehouse</tspan><tspan x="80" dy="42">system</tspan></text>
<picture name="form" x="280" y="176" width="112" height="112" />
<road y="140" from="156" to="204" />
<text x="280" y="226" class="sm" text-anchor="middle"><tspan x="280">Printed</tspan><tspan x="280" dy="42">packing slip</tspan></text>
<picture name="typing" x="480" y="176" width="112" height="112" />
<road y="140" from="356" to="404" />
<text x="480" y="226" class="sm" text-anchor="middle" fill="var(--green-text)"><tspan x="480">Clerk</tspan><tspan x="480" dy="42">types it</tspan></text>
<picture name="database" x="680" y="176" width="112" height="112" />
<road y="140" from="556" to="604" />
<text x="680" y="226" class="sm" text-anchor="middle"><tspan x="680">ERP</tspan><tspan x="680" dy="42">system</tspan></text>
<text x="0" y="344" font-weight="500">Better: sent once</text>
<picture name="servers" x="80" y="484" width="112" height="112" />
<text x="80" y="534" class="sm" text-anchor="middle"><tspan x="80">Warehouse</tspan><tspan x="80" dy="42">system</tspan></text>
<picture name="database" x="680" y="484" width="112" height="112" />
<road y="448" from="156" to="604" />
<text x="680" y="534" class="sm" text-anchor="middle"><tspan x="680">ERP</tspan><tspan x="680" dy="42">system</tspan></text>
```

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

```drawing
id: FIG-ISC-00366
# One minute of work in every hundred
text: Bars to compare. Five working days: 2,400 minutes: 2,376 minutes (waiting) and 24 (work). The 24 minutes of work: 18 minutes (clerk) and 6 minutes (approver).
stack max=2440 Five working days: 2,400 minutes
- gray 2376 2,376 minutes ;; Waiting
- green 24 24 ;; Work
stack max=24 The 24 minutes of work
- green 18 18 minutes ;; Clerk
- green 6 6 minutes ;; Approver
```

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

```drawing
id: FIG-ISC-00367
# Widen one narrow step, and the next one sets the pace
text: Columns. Capture: 120 (Invoices an hour before), 120 (After one more clerk). Matching: 75 (Invoices an hour before), 100 (After one more clerk). Approval: 90 (Invoices an hour before), 90 (After one more clerk).
columns h=340
- (legend) gray Invoices an hour before
- (legend) green After one more clerk
- Capture | 120 | 120
- Matching | 75 | 100
- __Approval__ | 90 | 90
```

</MultipleChoice>

#### Where Help Counts {/* #where-help-counts */}

The two measures point to different fixes. Capacity says where more people would raise the output, and cycle time says what makes one invoice slow.

**Example:** Eight people at **Grizzly Inc.** enter invoices, six match them, and four approve them, and each person can do 15 an hour. So the steps can handle 120, 90, and 60 an hour. Grizzly hires two people and, because matching looks the busiest, puts both of them there. Follow one four-hour morning:

- **Before:** Matching finishes 90 × 4 = 360 invoices. Approval gets through 60 × 4 = 240 of them, and 120 are waiting at noon.
- **After:** Matching finishes 120 × 4 = 480. Approval still gets through 240, and **240** are waiting.

The same two people at approval would have raised the whole process from 60 invoices an hour to 90.

```drawing
id: FIG-ISC-00798
# Help in the wrong place only makes the pile bigger
text: Invoices in a four-hour morning. Before, matching finishes 360, approval gets through 240, and 120 wait. With two more people at matching, it finishes 480, approval still gets through 240, and 240 wait.
stack max=480 Before: 360 matched
- green 240 240 ;; Approved
- gray 120 120 ;; Waiting
stack max=480 Two more people at matching: 480 matched
- green 240 240 ;; Approved
- gray 240 __240__ ;; Waiting
```

Hiring is not the only way to relieve a bottleneck. Grizzly could take work away from it, with a rule in the ERP system that approves small invoices that match, or let approvers work on a phone rather than wait until they are back at a desk.

That second change also shortens the wait, which is what the cycle time is made of. Take the invoice with 12 minutes of work in a 2,400-minute cycle. If everyone worked twice as fast, the cycle would be 2,394 minutes, which no one would notice. If two days of waiting went away, it would be 2,400 - 960 = 1,440 minutes, or three days instead of five.

```drawing
id: FIG-ISC-00799
# Cut the waiting, not the work
text: Two bars for the 2,400-minute cycle of one invoice. Working twice as fast leaves 2,394 minutes. Taking out two days of waiting leaves 1,440.
stack max=2400 Everyone works twice as fast
- gray 2394 2,394 minutes ;; Nearly five days
stack max=2400 Two days of waiting go away
- green 1440 1,440 minutes ;; Three days
```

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

```drawing
id: FIG-ISC-00368
# The same letter picks up the flow on another page
text: Two pages. The sales order flowchart ends at the bottom of its page with a symbol shaped like home plate, marked B. A dashed line leads to the same symbol, marked B, at the top of the billing flowchart's page.
svg h=364 w=1080
<path d="M40.0 2H380.0V300H40.0Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<path d="M74.0 40H346.0" stroke="var(--line)" stroke-width="10" />
<path d="M74.0 90H286.0" stroke="var(--line)" stroke-width="10" />
<path d="M74.0 140H346.0" stroke="var(--line)" stroke-width="10" />
<path d="M74.0 190H286.0" stroke="var(--line)" stroke-width="10" />
<path d="M172 218H248V262.6L210 290L172 262.6Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="210" y="259" text-anchor="middle" font-weight="500">B</text>
<path d="M690.0 2H1030.0V300H690.0Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<path d="M724.0 110H996.0" stroke="var(--line)" stroke-width="10" />
<path d="M724.0 160H936.0" stroke="var(--line)" stroke-width="10" />
<path d="M724.0 210H996.0" stroke="var(--line)" stroke-width="10" />
<path d="M724.0 260H936.0" stroke="var(--line)" stroke-width="10" />
<path d="M822 14H898V58.6L860 86L822 58.6Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="860" y="55" text-anchor="middle" font-weight="500">B</text>
<path d="M262 254L535 254L535 50L808 50" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 9" /><path d="M795.6 41.5L808 50L795.6 58.5" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="210" y="354" text-anchor="middle" font-weight="500">Sales order processing</text>
<text x="860" y="354" text-anchor="middle" font-weight="500">Billing</text>
[phone]
svg h=364 w=760
<path d="M45.0 2H335.0V300H45.0Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<path d="M79.0 40H301.0" stroke="var(--line)" stroke-width="10" />
<path d="M79.0 90H241.0" stroke="var(--line)" stroke-width="10" />
<path d="M79.0 140H301.0" stroke="var(--line)" stroke-width="10" />
<path d="M79.0 190H241.0" stroke="var(--line)" stroke-width="10" />
<path d="M152 218H228V262.6L190 290L152 262.6Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="190" y="259" text-anchor="middle" font-weight="500">B</text>
<path d="M455.0 2H745.0V300H455.0Z" fill="none" stroke="var(--text)" stroke-width="4" style="stroke:var(--road)" />
<path d="M489.0 110H711.0" stroke="var(--line)" stroke-width="10" />
<path d="M489.0 160H651.0" stroke="var(--line)" stroke-width="10" />
<path d="M489.0 210H711.0" stroke="var(--line)" stroke-width="10" />
<path d="M489.0 260H651.0" stroke="var(--line)" stroke-width="10" />
<path d="M562 14H638V58.6L600 86L562 58.6Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="600" y="55" text-anchor="middle" font-weight="500">B</text>
<path d="M242 254L395 254L395 50L548 50" fill="none" stroke="var(--green)" stroke-width="5" stroke-dasharray="12 9" /><path d="M535.6 41.5L548 50L535.6 58.5" fill="none" stroke="var(--green)" stroke-width="5" />
<text x="190" y="354" class="sm" text-anchor="middle" font-weight="500">Sales order processing</text>
<text x="600" y="354" class="sm" text-anchor="middle" font-weight="500">Billing</text>
```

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

```drawing
id: FIG-ISC-00369
# The same file, drawn two ways
text: The vendor master in two notations. On the flowchart, it is a cylinder. On the data flow diagram, it is a data store, two parallel lines labeled D1 Vendor master, with an arrow to the process 1 Record invoice.
svg h=226 w=1250
<text x="0" y="36" font-weight="500">On the flowchart</text>
<path d="M5 91A105 16 0 0 1 215 91V201A105 16 0 0 1 5 201Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M5 91A105 16 0 0 0 215 91" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="110" y="148" text-anchor="middle"><tspan x="110">Vendor</tspan><tspan x="110" dy="42">master</tspan></text>
<text x="620" y="36" font-weight="500">On the data flow diagram</text>
<path d="M622 100H898V192H622Z" fill="var(--tint)" /><path d="M622 100H898M622 192H898" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="760" y="138" text-anchor="middle"><tspan x="760">D1 Vendor</tspan><tspan x="760" dy="42">master</tspan></text>
<path d="M910 146L1020 146" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1007.6 137.5L1020 146L1007.6 154.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1046 94H1226A16 16 0 0 1 1242 110V182A16 16 0 0 1 1226 198H1046A16 16 0 0 1 1030 182V110A16 16 0 0 1 1046 94Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1136" y="138" text-anchor="middle"><tspan x="1136">1 Record</tspan><tspan x="1136" dy="42">invoice</tspan></text>
[phone]
svg h=480 w=760
<text x="0" y="36" font-weight="500">On the flowchart</text>
<path d="M5 91A105 16 0 0 1 215 91V201A105 16 0 0 1 5 201Z" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M5 91A105 16 0 0 0 215 91" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="110" y="148" text-anchor="middle"><tspan x="110">Vendor</tspan><tspan x="110" dy="42">master</tspan></text>
<text x="0" y="298" font-weight="500">On the data flow diagram</text>
<path d="M2 362H278V454H2Z" fill="var(--tint)" /><path d="M2 362H278M2 454H278" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="140" y="400" text-anchor="middle"><tspan x="140">D1 Vendor</tspan><tspan x="140" dy="42">master</tspan></text>
<path d="M290 408L400 408" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M387.6 399.5L400 408L387.6 416.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M426 356H606A16 16 0 0 1 622 372V444A16 16 0 0 1 606 460H426A16 16 0 0 1 410 444V372A16 16 0 0 1 426 356Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="516" y="400" text-anchor="middle"><tspan x="516">1 Record</tspan><tspan x="516" dy="42">invoice</tspan></text>
```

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

```drawing
id: FIG-ISC-00370
# A process cannot make something out of nothing
text: Three processes. A black hole has data coming in and nothing going out. A miracle, like process 3, has data going out and nothing coming in. A sound process has data in and data out.
svg h=216 w=1420
<circle cx="190" cy="56" r="50" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="190" y="69" text-anchor="middle" font-weight="500"></text>
<path d="M40 56L130 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M117.6 47.5L130 56L117.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="190" y="160" text-anchor="middle" font-weight="500">Black hole</text>
<text x="190" y="206" class="ax" text-anchor="middle">Data in, nothing out</text>
<circle cx="710" cy="56" r="50" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="710" y="69" text-anchor="middle" font-weight="500">3</text>
<path d="M770 56L860 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M847.6 47.5L860 56L847.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="710" y="160" text-anchor="middle" font-weight="500">Miracle</text>
<text x="710" y="206" class="ax" text-anchor="middle">Data out, nothing in</text>
<circle cx="1230" cy="56" r="50" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1230" y="69" text-anchor="middle" font-weight="500"></text>
<path d="M1080 56L1170 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1157.6 47.5L1170 56L1157.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M1290 56L1380 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1367.6 47.5L1380 56L1367.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1230" y="160" text-anchor="middle" font-weight="500">Sound process</text>
<text x="1230" y="206" class="ax" text-anchor="middle">Data in and data out</text>
[phone]
svg h=416 w=760
<circle cx="155" cy="56" r="50" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="155" y="69" text-anchor="middle" font-weight="500"></text>
<path d="M5 56L95 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M82.6 47.5L95 56L82.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="350" y="48" font-weight="500">Black hole</text>
<text x="350" y="92" class="ax">Data in, nothing out</text>
<circle cx="155" cy="206" r="50" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="155" y="219" text-anchor="middle" font-weight="500">3</text>
<path d="M215 206L305 206" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M292.6 197.5L305 206L292.6 214.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="350" y="198" font-weight="500">Miracle</text>
<text x="350" y="242" class="ax">Data out, nothing in</text>
<circle cx="155" cy="356" r="50" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="155" y="369" text-anchor="middle" font-weight="500"></text>
<path d="M5 356L95 356" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M82.6 347.5L95 356L82.6 364.5" fill="none" stroke="var(--text)" stroke-width="4" />
<path d="M215 356L305 356" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M292.6 347.5L305 356L292.6 364.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="350" y="348" font-weight="500">Sound process</text>
<text x="350" y="392" class="ax">Data in and data out</text>
```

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

```drawing
id: FIG-ISC-00371
# The ERP system works inside Grizzly's pool
text: Order to cash: Customers: A pool; Grizzly: A pool; Employees: Lanes; ERP system: A lane, too; Bank: A pool.
tree
- Order to cash
  - Customers ;; A pool
  - Grizzly ;; A pool
    - Employees ;; Lanes
    - __ERP system__ ;; A lane, too
  - Bank ;; A pool
[phone]
table Order to cash | Drawn as
- Customers | A pool
- Bank | A pool
- Grizzly | A pool
- Its employees | Lanes in it
- __Its ERP system__ | A lane in it
```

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

```drawing
id: FIG-ISC-00372
# One process, and everything that crosses its edge
text: A context diagram. In the middle is one process, 0 Payroll. Time data comes in from the employees, and pay goes out to them. Payments go out to the bank, and returns to the tax authorities.
svg h=304 w=1444
<path d="M591 92H809A16 16 0 0 1 825 108V192A16 16 0 0 1 809 208H591A16 16 0 0 1 575 192V108A16 16 0 0 1 591 92Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="700" y="163" text-anchor="middle" font-weight="500">0 Payroll</text>
<path d="M10 100H250V200H10Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="130" y="163" text-anchor="middle">Employees</text>
<path d="M1140 10H1440V102H1140Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1290" y="69" text-anchor="middle">Bank</text>
<path d="M1140 198H1440V290H1140Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1290" y="257" text-anchor="middle">Tax authorities</text>
<path d="M266 128L558 128" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M545.6 119.5L558 128L545.6 136.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="412" y="108" class="ax" text-anchor="middle">Time data</text>
<path d="M558 176L266 176" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M278.4 184.5L266 176L278.4 167.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="412" y="222" class="ax" text-anchor="middle">Pay</text>
<path d="M840 128L900 56L1124 56" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1111.6 47.5L1124 56L1111.6 64.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1010" y="36" class="ax" text-anchor="middle">Payments</text>
<path d="M840 172L900 244L1124 244" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M1111.6 235.5L1124 244L1111.6 252.5" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="1010" y="288" class="ax" text-anchor="middle">Returns</text>
[phone]
svg h=492 w=760
<path d="M260 4H500V92H260Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="380" y="61" text-anchor="middle">Employees</text>
<path d="M271 196H489A16 16 0 0 1 505 212V280A16 16 0 0 1 489 296H271A16 16 0 0 1 255 280V212A16 16 0 0 1 271 196Z" fill="var(--tint)" stroke="var(--text)" stroke-width="4" />
<text x="380" y="259" text-anchor="middle" font-weight="500">0 Payroll</text>
<path d="M5 400H295V488H5Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="150" y="457" text-anchor="middle">Bank</text>
<path d="M455 400H745V488H455Z" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="600" y="457" text-anchor="middle">Tax authorities</text>
<path d="M350 100L350 184" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M358.5 171.6L350 184L341.5 171.6" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="330" y="156" class="ax" text-anchor="end">Time data</text>
<path d="M410 188L410 104" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M401.5 116.4L410 104L418.5 116.4" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="430" y="156" class="ax">Pay</text>
<path d="M300 304L170 390" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M185 390.2L170 390L175.7 376.1" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="200" y="338" class="ax" text-anchor="end">Payments</text>
<path d="M460 304L590 390" fill="none" stroke="var(--text)" stroke-width="4" /><path d="M584.3 376.1L590 390L575 390.2" fill="none" stroke="var(--text)" stroke-width="4" />
<text x="560" y="338" class="ax">Returns</text>
```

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
