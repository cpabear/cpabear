---
chapter: isc-business-process-models
---

## document-vs-system-flowchart
title: Document vs. system flowchart
section: flowcharts

What does a document flowchart show, and what does a system flowchart show?

???

- **Document flowchart:** documents as they move among departments, usually with one column per department.
- **System flowchart:** inputs, computer processing, files, and outputs.

Most flowcharts in audit files mix the two.

## flowchart-work-symbols
title: Flowchart symbols for work
section: flowcharts

In a flowchart, what shape stands for each: a step performed by a computer, a step performed by hand, data keyed in by a person, a question that splits the flow?

???

- **Process** (computer step): rectangle.
- **Manual operation** (step by hand): trapezoid.
- **Manual input** (keyed data): a shape with a sloped top.
- **Decision:** diamond.

## dfd-elements
title: Elements of a data flow diagram
section: data-flow-diagrams

What are the four elements of a data flow diagram (DFD)?

???

1. **External entity:** a person, organization, or system outside the process that sends or receives data.
2. **Process:** work that transforms data.
3. **Data store:** data at rest, such as a file or table.
4. **Data flow:** data moving between the others.

## dfd-limits
title: What a data flow diagram can answer
section: data-flow-diagrams

An auditor wants to know whether an invoice is approved before it is paid. Can a data flow diagram answer that?

???

**No.** A DFD shows how data moves, not sequence or decisions. Use a **flowchart or a BPMN diagram** for control questions, and a DFD to see what data each process uses and where it is kept.

## context-diagram
title: Context diagram
section: data-flow-diagrams

What does the context diagram in a set of data flow diagrams show?

???

The **whole process as one process**, numbered 0, with the external entities around it. It marks the system's boundary: what comes in and what goes out. It shows no data stores.

## dfd-balancing
title: Balancing data flow diagrams
section: data-flow-diagrams

What does the balancing rule require between a context diagram and the level 0 diagram?

???

The level 0 diagram's **inputs and outputs must match the context diagram's**. Opening the process into its main processes adds detail and data stores, but the same data still enters from and leaves to the same external entities.

## invalid-data-flow
title: Arrow from an entity to a data store
section: data-flow-diagrams

A DFD draws an arrow straight from the external entity "Customer" to the data store "D1 Orders". What is wrong?

???

**Every data flow must start or end at a process.** Data never moves directly between two entities, two data stores, or an entity and a data store. A process, such as "1 Record order", belongs between them.

## black-hole-vs-miracle
title: Black hole vs. miracle
section: data-flow-diagrams

In a data flow diagram, what is a black hole, and what is a miracle?

???

- **Black hole:** a process with inputs but no output.
- **Miracle:** a process with outputs but no inputs.

Either is an error in the diagram or a sign of a pointless step.

## logical-vs-physical-dfd
title: Logical vs. physical DFD
section: logical-and-physical-dfds

How does a logical data flow diagram differ from a physical one?

???

- **Logical:** what the process does, named by business activity ("Record invoice"), with nothing about who does it or with what technology.
- **Physical:** how it is carried out today, naming the people, programs, documents, and files ("AP clerk", "Invoice PDF by email").

## choosing-logical-or-physical
title: Choosing a logical or physical DFD
section: logical-and-physical-dfds

Which data flow diagram, logical or physical, do you compare with what a walkthrough observes, and which do you start from when redesigning a process?

???

**Physical** for the walkthrough, since it records the current implementation, workarounds included. **Logical** for the redesign, since it states what must happen without assuming today's people, forms, or systems.

## pool-vs-lane
title: Pool vs. lane
section: bpmn-diagrams

In a BPMN diagram, what is the difference between a pool and a lane?

???

A **pool** is a participant, such as a company or a vendor. A **lane** is a role or system within a pool.

Each activity sits in the lane of the role that performs it, so an auditor can see whether one role does too much.

## sequence-vs-message-flow
title: Sequence flow vs. message flow
section: bpmn-diagrams

In BPMN, a vendor and Polar Inc. are separate pools. Which kind of flow carries the vendor's invoice to Polar, and which kind connects Polar's own activities?

???

A **message flow** (dashed arrow) carries communication between pools. A **sequence flow** (solid arrow) shows the order of activities within a pool, including from one lane to another.

## gateway-types
title: Gateway types
section: gateway-types

In BPMN, what do gateways marked X, +, and O mean when the flow splits?

???

- **X, exclusive:** exactly one path is taken.
- **+, parallel:** every path is taken, with no conditions.
- **O, inclusive:** every path whose condition is true is taken, one or more.

## two-approvals-gateway
title: Gateway before two approvals
section: gateway-types

A BPMN diagram splits at a gateway into "Controller approves" and "Treasurer approves", and merges before "Release payment". What does the control require if the gateways are marked X, and if they are marked +?

???

- **X:** one approval **or** the other.
- **+:** **both** approvals, and the payment waits until both are done.

## parallel-path-time
title: Time through a parallel split
section: gateway-types

After a parallel gateway, "Verify references" takes 5 hours and "Check insurance" takes 2 hours. A second parallel gateway merges them. How long do the two take together?

???

**5 hours**, the longest path, not the 7-hour sum. The activities run at the same time, and the merge waits for both.

## bpmn-event-circles
title: Event circles in BPMN
section: intermediate-and-boundary-events

In BPMN, how do the circles for a start event, an intermediate event, and an end event differ?

???

- **Start:** one thin border.
- **Intermediate:** a double thin border.
- **End:** one thick border.

A symbol inside gives the kind, such as a clock for a timer or an envelope for a message.

## boundary-timer-events
title: Boundary timer events
section: intermediate-and-boundary-events

A boundary timer event reading "2 days" sits on the activity "Approve credit". What happens when the time runs out if its border is solid, and if it is dashed?

???

- **Solid (interrupting):** the activity stops and gives way to the new path.
- **Dashed (non-interrupting):** the activity carries on, and the new path, such as notifying a manager, runs alongside it.

## matching-notation-to-question
title: Matching the notation to the question
section: which-notation-answers-which-question

Which model best answers each question?

1. Which files does each process read and write?
2. Does one role hold incompatible duties?
3. Where does each copy of a form go?

???

1. **A data flow diagram**, at level 0 or below.
2. **A BPMN diagram with lanes**, or a flowchart in department columns.
3. **A document flowchart.**

## store-named-approved
title: Data store named "Approved timesheets"
section: data-flow-diagrams

A payroll DFD shows the process "Calculate pay" reading a data store named "Approved timesheets". Does this show that supervisors approve timesheets before pay is calculated?

???

**No.** The name says what the data should be, not who approved it or when. A flowchart or BPMN diagram with the approval in its own lane would show it, and a walkthrough would confirm it.

## report-with-no-outgoing-flow
title: Report process with no output
section: data-flow-diagrams

A sales DFD shows the process "Prepare commission report" reading two data stores, with no flow leaving it. What is this called, and what are the two possible explanations?

???

A **black hole**. Either the diagram leaves out the output, such as the report going to sales managers, or the step produces nothing anyone uses and can be eliminated.

## problems-on-the-page
title: Process problems on a diagram
section: reading-a-model-for-improvements

What problem does each of these suggest?

1. Many flows converge on one person.
2. An arrow runs back to an earlier step.
3. A report has no arrow leaving it.
4. The same data is keyed into two places.

???

1. **A bottleneck**
2. **A loop, or rework:** fix the cause upstream.
3. **A document never used:** stop producing it.
4. **Duplicate data entry:** eliminate the second entry.

## duties-in-one-lane
title: Conflicting duties in one lane
section: reading-a-model-for-improvements

Which three duties for the same asset should not all sit in one lane, and what is the fix when they do?

???

**Authorization, recording, and custody.** Move one of the duties to another role, and restrict system access to match, or the diagram changes while the access does not.

## value-added-classes
title: Three classes of process steps
section: value-added-analysis

In value-added analysis, what are the three classes of steps, and what is the response to each?

???

- **Value-adding:** work the customer of the process would pay for. Keep it and make it faster.
- **Business value-adding:** needed to run or control the business. Keep it, but make it cheaper, usually by automating.
- **Non-value-adding:** neither. Eliminate it.

## classify-process-steps
title: Classifying steps by value added
section: value-added-analysis

Classify these purchase-to-pay steps by value added: the three-way match, retyping data from a vendor's electronic invoice, paying the vendor on time, waiting for a signature.

???

- **Value-adding:** paying the vendor on time.
- **Business value-adding:** the three-way match, a control.
- **Non-value-adding:** the retyping and the waiting.

## cycle-time-efficiency
title: Cycle time efficiency
section: cycle-time-and-capacity

An expense report takes 4 working days of 8 hours to approve, but only 48 minutes of actual work. What is its cycle time efficiency, and what would shorten the cycle most?

???

**2.5%.** Touch time ÷ cycle time = 48 ÷ 1,920 minutes.

**Removing the waits** would shorten it most. Working faster would hardly change the cycle time.

## process-bottleneck
title: Capacity and the bottleneck
section: cycle-time-and-capacity

Orders are entered at 100 an hour, checked at 70, and approved at 40. How many can the process handle in an hour? What if more approvers raise approval to 85?

???

**40 now, and 70 after.** A process can handle no more than its slowest step. Once approval is relieved, checking becomes the bottleneck at 70.

Adding staff anywhere but the bottleneck only lengthens the queue in front of it.

## payroll-in-one-lane
title: Payroll process in one lane
section: reading-a-model-for-improvements

One payroll clerk's lane holds "Add new employee", "Enter hours", "Calculate pay", and "Release direct deposits". What fraud could the clerk commit, and why?

???

**Adding and paying a fictitious employee.** The clerk authorizes (adds employees), records (enters hours and calculates pay), and controls the payment, a segregation of duties conflict.

## separating-payroll-duties
title: Separating payroll duties
section: reading-a-model-for-improvements

At Panda Industries, one clerk adds employees, calculates pay, and releases direct deposits. What four changes would fix the conflict?

???

1. **HR** adds employees.
2. **Someone else** approves and releases each payroll.
3. **System roles** enforce the split.
4. **Someone independent** reviews changes to the employee master file.
