---
number: 6.9
title: Simulation: // walk through a payroll process
subtitle: Six controls on paper, and two that hold up
bear: checklist
strip: Hires | Rates | Leavers | Hours | HR's list | Codes | Gross pay
links: This simulation, more like it, and the chapter
---

## Six controls on paper (hook)

```screen
# The controller says that all six of these work
[left 50]
list numbers
- @c1 New hires
- @c2 Pay rates
- @c3 Employees who leave
- @c4 Hours
- @c5 A check against HR's list
- @c6 Department codes
[right]
note @paper On paper ;; Six controls
note @look After three days of looking ;; Two that hold up
```

Jevington Upholstery has 230 employees, and its controller wrote down six controls over their pay. [c1] There's one for new hires, [c2] one for pay rates, [c3] and one for people who leave. [c4] There's one for hours, [c5] one that checks the names against HR's list, [c6] and one for department codes. [paper] On paper, it's a nice set. Then the auditors spent three days there, and went to look. [look] Only two of the six held up. And somebody had been paid for almost three weeks after they left. [title] In this simulation, you'll decide what's wrong with each control, and then find an extra $115 in one person's pay.

## What is on the screen (view)

```screen
# Three exhibits, and two parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@cells) box 2010,231,936,1398
- @cells box 604,1246,1240,406
[right]
list numbers
- @exh Three exhibits ;; What they say, what we saw, and one week's pay
- @open The walkthrough notes ;; Numbered like the narrative
- @cells Two answers for each control ;; Then two amounts
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are three exhibits. The first is the narrative, where the controller says how payroll works. [open] The second is the walkthrough notes, which is what the auditors saw. And the third is one employee's pay for one week. [cells] Part 1 gives you the six controls, and wants two answers for each one. What's your conclusion, and what risk is still open? Part 2 is farther down, and it wants two amounts.

## One number at a time (plan)

```screen
# Read control 1 in both exhibits, then control 2
flow
- @d Could it work, if done perfectly? | No > @d2 Not designed effectively
- @s Did we see it ourselves? | Only asked > @s2 No conclusion yet
- @w Is that what really happens? | No > @w2 Designed, but not implemented
- @ok (end) Designed effectively and implemented
```

Don't read the first exhibit all the way down, and then the second. Open them both, and go across. Read control 1 in the narrative, and then control 1 in the notes. Then ask three questions, in this order. [d] Could it work, if somebody did it perfectly? [d2] If not, the design is the problem. [s] Did the auditors see it, or did they only ask about it? [s2] If they only asked, you can't say yet. [w] And did what they saw match what the narrative says? [w2] If not, it's a good design that isn't in use. [ok] And if it gets through all three, it passes, and there's no risk left open. So the answer in column C is None.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish both parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Now try it yourself. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish both parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Control 1 (hires)

```screen
strip 1
# New hires: a form first, and only HR can do it
[left 52]
timeline 0..10 pad=170
- @f 2 Sept. 22 ;; HR director signs
- @g 7.5 Sept. 24 ;; Employee added
[right]
note @t We asked a payroll clerk to add someone ;; @t2 The system refused
note @con Designed effectively and implemented ;; Risk left open: None
strip done 1 @con Passes
```

Control 1 is new hires. The narrative says that the HR director signs a form first, and that nobody outside HR can add anybody. That could work. So what did we see? We picked a real employee. [f] The form was signed on September 22, [g] and the employee was added on the 24th, so the form came first. [t] Then we asked a payroll clerk to try to add somebody. [t2] The system said no. We looked at a form, and we saw the system refuse. [con] So it's designed effectively, and implemented, and the risk is None.

## Control 2 (rates)

```screen
strip 2
# Rates: the paper and the system disagree
table | What it says | What we saw
- @a Payroll staff | @a1 Can only read a pay rate | @a2 ==@a2+0.6 Changed one, and saved it==
- @b Since | | @b2 A software update in June
note @con Designed effectively, but not implemented
note @risk Pay at a rate that HR did not approve ;; Accuracy
strip done 2 @con Not in use
```

Control 2 is pay rates. HR changes them, from a signed form, [a] and payroll [a1] can only read them. It's a good design. So we asked a payroll clerk to open somebody's pay rate, and change it. [a2] And it saved. [b] It's been like that since June, [b2] when somebody updated the software. So the control is in the narrative, and it isn't in the system. [con] That's designed effectively, but not implemented. [risk] What could happen? Somebody could get paid at a rate that HR never approved. Be careful with this one. It's tempting to pick the risk about people who don't work there. But a payroll clerk still can't add a person. They can only change what a real one gets.

## Control 3 (leavers)

```screen
strip 3
# Leavers: HR did just what it was told
timeline 0..13 pad=170
- @jul 0 July 1 ;; Quarter begins
- @left 10 September 10 ;; Manager leaves
- @rem 13 September 30 ;; HR removes them
- @span span green 10..13 Still paid
[left 50]
note @con Not designed effectively
[right]
note @risk Pay to someone who does not work there ;; Occurrence
strip done 3 @con Bad design
```

Control 3 is people who leave. HR takes them off the payroll on the last day of each quarter. Did it? [rem] Yes. On September 30, HR removed everybody who'd left. One of them was a manager on salary, [left] who left on September 10. [span] Nobody fills out a time record for a salary, so the pay just kept going, for almost three more weeks. Did HR do something wrong? No. It did exactly what the narrative says. So this one's in use, and it still doesn't work. [jul] Somebody who quit in early July could've been paid for almost three months. [con] It's not designed effectively. [risk] And the risk is pay to somebody who doesn't work there. That's occurrence, because the work never happened.

## Control 4 (hours)

```screen
strip 4
# Hours: we tried to sneak one through
[left 54]
doc Test payroll run ;; What the system did with each time record
- @in Approved records | In the run
- (hl@out) @out One unapproved record | Left out
[right]
note @w A supervisor approved the week ;; We watched
note @con Designed effectively and implemented ;; Risk left open: None
strip done 4 @con Passes
```

Control 4 is hours. Supervisors approve them every Monday, and the system won't pay the ones that aren't approved. [w] We watched a supervisor do it. Then we asked for a payroll run with one record that nobody had approved. [in] The others went through, [out] and it left that one out. So we've seen both halves of this control. The person does their part, and so does the system. [con] That's designed effectively, and implemented, and None again. That's two out of four.

## Control 5 (list)

```screen
strip 5
# HR's list: all we have is somebody's word
[left 50]
table We wanted | We got
- @q An answer | "Every month"
- @k A copy | Nothing is kept
- @p One being done | We didn't see one
[right]
note @con No conclusion yet ;; The only evidence is inquiry
note @risk Pay to someone who does not work there ;; Occurrence
strip done 5 @con Can't say yet
```

Control 5 looks great. Every month, an HR analyst compares the names on the payroll with HR's own list of employees. That would catch a made-up person, and it would catch the manager from control 3, too. So do they do it? [q] The analyst says yes, every month. [k] Can we see one? No, nothing is kept. [p] Did we watch one? No. So what do we know? That somebody told us so. It could be perfect. It could've stopped in March. [con] So the answer is, no conclusion yet, because the only evidence is inquiry. [risk] And the risk that it's meant to stop is still open. What would you do next? Go back and watch the next one, or ask the analyst to keep a copy.

## Control 6 (codes)

```screen
strip 6
# Codes: the total can't see it
svg h=430
<g data-at="tot" data-fx="fade"><text x="0" y="40" font-weight="500">What the books say: $1,912,000</text><text x="1680" y="40" class="ax" text-anchor="end">Not to scale: we only know the total</text></g>
<g data-at="tot" data-fx="sweep"><bar x="0" y="64" width="1180" class="gray" lines="80" /><bar x="1190" y="64" width="490" class="dark" lines="33" /></g>
<g data-at="tot" data-fx="fade"><text x="0" y="184" class="ax">Production, and into inventory</text></g>
<g data-at="tot" data-fx="fade"><text x="1190" y="184" class="ax">Selling and administrative</text></g>
<g data-at="mv" data-fx="fade"><text x="0" y="270" font-weight="500">What they should say: still $1,912,000</text></g>
<g data-at="mv" data-fx="sweep"><bar x="0" y="294" width="1050" class="gray" lines="71" /><bar x="1060" y="294" width="120" class="green" lines="8" /><bar x="1190" y="294" width="490" class="dark" lines="33" /></g>
<g data-at="mv" data-fx="fade"><text x="1060" y="414">The upholsterer who moved to sales</text></g>
[left 50]
note @con Not designed effectively
[right]
note @risk Pay charged to the wrong account ;; Classification
strip done 6 @con Bad design
```

And control 6. Everybody has a department code. If you make furniture, your pay goes into inventory. If you sell it, it's an expense. Once a quarter, the cost accountant compares total payroll with the total in the budget. [tot] It came to $1,912,000, and the budget was $1,900,000. That's close, so everybody's happy. But one upholsterer moved to the sales floor in July, and still had the production code. [mv] Fix that code, and watch the total. It doesn't move. The pay just goes from one side to the other. [con] So this comparison could never find a wrong code, no matter how carefully somebody did it. It's not designed effectively, [risk] and the risk is pay in the wrong account. That's classification.

## Part 2 (pay)

```screen
strip 7
# What should Leopold Farran have been paid?
[left 60]
table Week ended October 9 | HR's rate | Register
- @r An hour | $24.00 | @r2 ==@r2 $26.50==
- @g 40 hours | $960 | @g2 $1,060
- @o 4 hours of overtime | 144 | @o2 159
- (total) @t Gross pay | $1,104 | @t2 $1,219
[right]
note @d $115 too much ;; In one week, for one person
strip done 7 @d $115 over
```

Part 2 is about Leopold Farran, an upholsterer who worked 44 hours that week. What should the pay have been? Begin with the rate that HR signed. [r] It's $24 an hour, and there's no newer form. [g] 40 hours at $24 is $960. [o] The other 4 are overtime, at one and a half times the rate. That's $36 an hour, so it's $144. [t] Gross pay is $1,104, and that's your first answer. Now the register. [g2] It has $1,060 for the regular hours, [o2] and $159 for overtime. [t2] That's $1,219. [d] So the register is $115 too high, and that's your second. And what rate did they use? [r2] Divide $1,060 by 40 hours, and it's $26.50. Nobody in HR ever signed that. Do you remember which control was supposed to stop it? It's control 2. The register is what it looks like when that one isn't working.

## The whole grid (recap)

```screen
# All twelve answers
table tight Control | Conclusion | Risk still open
- @z1 1. New hires | Designed and implemented | <None
- @z2 2. Pay rates | Designed, not implemented | <Unapproved rate
- @z3 3. Leavers | Not designed effectively | <Not an employee
- @z4 4. Hours | Designed and implemented | <None
- @z5 5. HR's list | No conclusion yet | <Not an employee
- @z6 6. Codes | Not designed effectively | <Wrong account
```

Here's the whole grid. [z1] New hires passes. [z2] Pay rates is a good design that isn't in the system. [z3] The one for leavers is in use, and it's too slow. [z4] Hours passes. [z5] On HR's list, we've only asked. [z6] And the check on the codes looks at the wrong thing. That's four different ways to end up, and you can get them all from the same three questions. Could it work? Did we see it? And does it match?

## Where to go next (outro)

So HR did everything that it was told, and somebody still got paid for almost three weeks of nothing. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] In the next video, the work isn't even done at the client. Another company does it. So how do you check the controls of a company that isn't your client? [date] See you there.
