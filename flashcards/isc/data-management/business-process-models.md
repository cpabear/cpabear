---
chapter: isc-business-process-models
---

## three-process-notations
title: Three process notations
section: which-notation-answers-which-question

Flowchart vs. data flow diagram vs. BPMN diagram: what each shows best

???

- **Flowchart:** the **order** of the steps, the documents, and the decisions.
- **Data flow diagram (DFD):** what **data** each process reads and writes, and where it is kept.
- **BPMN diagram:** **who** performs each step, in lanes, as well as the order.

## document-vs-system-flowchart
title: Document vs. system flowchart
section: flowcharts

Document flowchart vs. system flowchart

???

- **Document flowchart:** documents as they move among departments, usually with one column per department.
- **System flowchart:** inputs, computer processing, files, and outputs.

Most flowcharts in audit files mix the two.

## flowchart-work-symbols
title: Flowchart symbols for work
section: flowcharts

Flowchart shapes: computer step, hand step, keyed data, decision

???

- **Process** (computer step): rectangle.
- **Manual operation** (step by hand): trapezoid.
- **Manual input** (keyed data): a shape with a sloped top.
- **Decision:** diamond.

## flowchart-other-symbols
title: Flowchart symbols for records
section: flowcharts

Flowchart shapes: document, database, start or end, paper file

???

- **Document:** a shape with a wavy bottom.
- **Database:** cylinder.
- **Terminal** (start or end): rounded-end box.
- **Offline file** (paper): inverted triangle, marked A, N, or D for alphabetical, numerical, or by date.

## dfd-elements
title: Elements of a data flow diagram
section: data-flow-diagrams

Data flow diagram (DFD): four elements

???

1. **External entity:** a person, organization, or system outside the process that sends or receives data.
2. **Process:** work that transforms data.
3. **Data store:** data at rest, such as a file or table.
4. **Data flow:** data moving between the others.

## dfd-limits
title: What a data flow diagram can answer
section: data-flow-diagrams

Can a DFD show that approval came before payment?

???

**No.** A DFD shows how data moves, not sequence or decisions. Use a **flowchart or a BPMN diagram** for control questions, and a DFD to see what data each process uses and where it is kept.

## context-diagram
title: Context diagram
section: data-flow-diagrams

Context diagram (data flow diagrams)

???

The **whole process as one process**, numbered 0, with the external entities around it. It marks the system's boundary: what comes in and what goes out. It shows no data stores.

## dfd-balancing
title: Balancing data flow diagrams
section: data-flow-diagrams

DFD balancing rule

???

The level 0 diagram's **inputs and outputs must match the context diagram's**. Opening the process into its main processes adds detail and data stores, but the same data still enters from and leaves to the same external entities.

## invalid-data-flow
title: Arrow from an entity to a data store
section: data-flow-diagrams

DFD arrow from entity to data store: what is wrong?

???

**Every data flow must start or end at a process.** Data never moves directly between two entities, two data stores, or an entity and a data store. A process, such as "1 Record order", belongs between them.

## black-hole-vs-miracle
title: Black hole vs. miracle
section: data-flow-diagrams

Data flow diagrams: black hole vs. miracle

???

- **Black hole:** a process with inputs but no output.
- **Miracle:** a process with outputs but no inputs.

Either is an error in the diagram or a sign of a pointless step.

## logical-vs-physical-dfd
title: Logical vs. physical DFD
section: logical-and-physical-dfds

Logical vs. physical data flow diagram

???

- **Logical:** what the process does, named by business activity ("Record invoice"), with nothing about who does it or with what technology.
- **Physical:** how it is carried out today, naming the people, programs, documents, and files ("AP clerk", "Invoice PDF by email").

## choosing-logical-or-physical
title: Choosing a logical or physical DFD
section: logical-and-physical-dfds

Logical vs. physical DFD: walkthrough or redesign?

???

**Physical** for the walkthrough, since it records the current implementation, workarounds included. **Logical** for the redesign, since it states what must happen without assuming today's people, forms, or systems.

## pool-vs-lane
title: Pool vs. lane
section: bpmn-diagrams

BPMN: pool vs. lane

???

A **pool** is a participant, such as a company or a vendor. A **lane** is a role or system within a pool.

Each activity sits in the lane of the role that performs it, so an auditor can see whether one role does too much.

## bpmn-shapes
title: Basic BPMN shapes
section: bpmn-diagrams

BPMN shapes: circle, rounded rectangle, diamond

???

- **Circle:** an **event**, something that happens, such as a start or an end.
- **Rounded rectangle:** an **activity**, work performed.
- **Diamond:** a **gateway**, where the flow splits or merges.

## sequence-vs-message-flow
title: Sequence flow vs. message flow
section: bpmn-diagrams

BPMN message flow vs. sequence flow

???

A **message flow** (dashed arrow) carries communication between pools. A **sequence flow** (solid arrow) shows the order of activities within a pool, including from one lane to another.

## gateway-types
title: Gateway types
section: gateway-types

BPMN gateways: X, +, and O

???

- **X, exclusive:** exactly one path is taken.
- **+, parallel:** every path is taken, with no conditions.
- **O, inclusive:** every path whose condition is true is taken, one or more.

## parallel-path-time
title: Time through a parallel split
section: gateway-types

Parallel BPMN activities of 5 and 2 hours: total time?

???

**5 hours**, the longest path, not the 7-hour sum. The activities run at the same time, and the merge waits for both.

## bpmn-event-circles
title: Event circles in BPMN
section: intermediate-and-boundary-events

BPMN circles: start, intermediate, end

???

- **Start:** one thin border.
- **Intermediate:** a double thin border.
- **End:** one thick border.

A symbol inside gives the kind, such as a clock for a timer or an envelope for a message.

## boundary-timer-events
title: Boundary timer events
section: intermediate-and-boundary-events

BPMN boundary timer runs out: solid vs. dashed border

???

- **Solid (interrupting):** the activity stops and gives way to the new path.
- **Dashed (non-interrupting):** the activity carries on, and the new path, such as notifying a manager, runs alongside it.

## matching-notation-to-question
title: Matching the notation to the question
section: which-notation-answers-which-question

Best process model: files used, incompatible duties, form copies

???

- **Files used:** a data flow diagram, at level 0 or below.
- **Incompatible duties:** a BPMN diagram with lanes, or a flowchart in department columns.
- **Form copies:** a document flowchart.

## problems-on-the-page
title: Process problems on a diagram
section: reading-a-model-for-improvements

Process diagram: problem suggested?

1. Many flows to one person
2. Arrow back to an earlier step
3. Report with no arrow out
4. Same data keyed twice

???

1. **A bottleneck**
2. **A loop, or rework:** fix the cause upstream.
3. **A document never used:** stop producing it.
4. **Duplicate data entry:** eliminate the second entry.

## duties-in-one-lane
title: Conflicting duties in one lane
section: reading-a-model-for-improvements

Three duties that should not share a lane

???

**Authorization, recording, and custody.** Move one of the duties to another role, and restrict system access to match, or the diagram changes while the access does not.

## value-added-classes
title: Three classes of process steps
section: value-added-analysis

Value-added analysis: three classes of steps

???

- **Value-adding:** work the customer of the process would pay for. Keep it and make it faster.
- **Business value-adding:** needed to run or control the business. Keep it, but make it cheaper, usually by automating.
- **Non-value-adding:** neither. Eliminate it.

## classify-process-steps
title: Classifying steps by value added
section: value-added-analysis

Value-added class: three-way match, retyping, timely payment, waiting

???

- **Value-adding:** paying the vendor on time.
- **Business value-adding:** the three-way match, a control.
- **Non-value-adding:** the retyping and the waiting.

## cycle-time-efficiency
title: Cycle time efficiency
section: cycle-time-and-capacity

4 working days of 8 hours, 48 minutes of actual work.

Cycle time efficiency?

???

**2.5%.** Touch time ÷ cycle time = 48 ÷ 1,920 minutes.

**Removing the waits** would shorten it most. Working faster would hardly change the cycle time.

## process-bottleneck
title: Capacity and the bottleneck
section: cycle-time-and-capacity

Orders per hour: entry 100, checking 70, approval 40.

Capacity now, and with approval at 85?

???

**40 now, and 70 after.** A process can handle no more than its slowest step. Once approval is relieved, checking becomes the bottleneck at 70.

Adding staff anywhere but the bottleneck only lengthens the queue in front of it.

## separating-payroll-duties
title: Separating payroll duties
section: reading-a-model-for-improvements

One clerk adds employees and releases pay: fraud risk, and four fixes

???

**A fictitious (ghost) employee.**

1. **HR** adds employees.
2. **Someone else** approves and releases each payroll.
3. **System roles** enforce the split.
4. **Someone independent** reviews changes to the employee master file.
