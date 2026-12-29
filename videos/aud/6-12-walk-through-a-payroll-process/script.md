---
number: 6.12
title: Simulation: // walk through a payroll process
subtitle: Six controls on paper, and two that hold up
bear: checklist
voice: Rob
spoken: shine
links: This simulation, more like it, and the chapter
---

## Follow one paycheck (hook)

```screen
# What is __@ti1* a walkthrough__?
svg h=300
<trail y="150" stops="w1 170, w2 580, w3 1000, w4 1410" />
<g data-at="w1"><icon name="user-round-plus" x="170" y="66" size="50" /><text x="170" y="216" text-anchor="middle">Hired</text></g>
<g data-at="w2"><icon name="clock" x="580" y="66" size="50" /><text x="580" y="216" text-anchor="middle">Works</text></g>
<g data-at="w3"><icon name="banknote" x="1000" y="66" size="50" /><text x="1000" y="216" text-anchor="middle">Gets paid</text></g>
<g data-at="w4"><icon name="book-open" x="1410" y="66" size="50" /><text x="1410" y="216" text-anchor="middle">In the books</text></g>
list numbers
- @des Is each control __@des+0.4* designed well__?
- @imp And is it __@imp+0.6* in use__?
--- @atl
# Atlanta looked for __@gh ghost employees__
[left 38]
image government 1:1 w=480
[right]
big @gh2 Paid, but they don't work there
list plain
- @cnt More than __@cnt+0.4=black 8,000__ people on the payroll
- @none "We __@none+0.5=line did not identify__ any ghost employees"
small @none City of Atlanta, City Auditor's Office, Ghost Employees, June 2026
--- @hr0
# But __@ti3=yellow one person could do both__
svg h=240
<g data-at="hr"><icon name="user-round" x="70" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="188" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="306" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="424" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="542" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="660" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="778" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="896" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1014" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1132" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1250" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1368" y="70" size="86" /></g>
<g data-at="hr"><icon name="user-round" x="1486" y="70" size="86" /></g>
<g data-at="eig" data-fx="sweep"><path d="M22 148H942" stroke="var(--green)" stroke-width="8" /></g>
<g data-at="hr"><text x="1580" y="210" text-anchor="end">13 can enter some payroll data</text></g>
<g data-at="eig"><text x="22" y="210" hl="eig2*">8 of them can also create an employee</text></g>
text @inc The auditor said that these "__@inc2=line could be incompatible__"
text @les So look at the design __@les2* before anything goes wrong__
small @hr0 City of Atlanta, City Auditor's Office, Ghost Employees, June 2026
```

A [ti1] walkthrough follows one transaction through a company, from where it begins to where it ends up in the books. In payroll, [w1] somebody gets hired, [w2] works some hours, [w3] and gets paid, [w4] and the pay goes in the books. At each step, the auditor asks two things about the controls. [des] Is it designed well? [imp] And is it really in use? [atl] Here's why the design matters. In 2026, Atlanta's city auditor looked for [gh] ghost employees: [gh2] people who get paid, and don't work there. [cnt] The city pays more than 8,000 people, [none] and the auditor found no ghosts. [hr0] But look at who could do what. [hr] 13 people in human resources could enter some payroll data, [eig] and [eig2] 8 of them could also create an employee. [ti3] One person could do both, [inc] and the auditor said that [inc2] could be incompatible. [les] So you look at the design [les2] before anything goes wrong. [title] In this video, we'll walk through a payroll in a simulation, and decide what's wrong with each control. We'll see [view] what's on the screen, and [plan] three questions that work for every control. Then we'll take [hires] new hires, [rates] pay rates, [leavers] and people who leave, [hours] then hours, [codes] and department codes. At the end, we'll [pay] work out one person's pay, [after] and see what a walkthrough can't tell you.

## What is on the screen (view)

```screen
# __@ti1 Jevington Upholstery Inc.__ makes sofas
[left 38]
image upholsterer 1:1 w=500
[right]
big @em It has __@em+0.4 230 employees__
list plain
- @con Its controller wrote down // __@con+1.0 six controls__ over their pay
- @days We spent __@days+0.4 three days__ there, // and went to look
--- @shot
# There are __@ti2 three exhibits__ and two columns
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1
- @open (until@colb) box 2010,231,936,1398 ;; 1
- @colb (until@colc) box 602,1243,581,408 ;; 2
- @colc box 1183,1243,660,408 ;; 3
[right]
list numbers
- @exh Exhibits ;; Each opens beside the task
- @colb Column B ;; Your __@colb+0.6 conclusion__
- @colc Column C ;; The risk that is __@colc+0.9 still open__
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
--- @ex
# What is __@ti3 in the exhibits__?
cards h=230
- @e1 ![notes] The narrative ;; What the controller __@e1+1.0 says__
- @e2 ![plan] Our notes ;; What we __@e2+0.8* saw__
- @e3 ![pay-stubs] One person's pay ;; __@e3+0.9 One week__, for part 2
```

[ti1] Jevington Upholstery makes sofas and chairs. It has [em] 230 employees, and we audit it. [con] Its controller wrote down six controls over their pay. [days] Then we spent three days there, and went to look. [shot] This is the simulation, in our practice exam view. It's linked below the video. [exh] There are [ti2] three exhibits along the top. [open] Click one, and it opens beside the task. [colb] Column B is your conclusion, [colc] and column C is the risk that's still open. [ex] So what's [ti3] in the exhibits? [e1] The narrative is what the controller says. [e2] The notes are what we saw. [e3] And the last one is one person's pay for one week. Leave that for part 2.

## Three questions for every control (plan)

```screen
# Payroll is __@ti1* four jobs__, kept apart
cards h=190
- @j1 ![signing] HR ;; __@j1b Hires__ people, // and sets their pay
- @j2 ![boss] Supervisors ;; __@j2+0.4 Approve__ hours
- @j3 ![typing] Payroll ;; __@j3+0.4 Works out__ the pay
- @j4 ![bank] The treasurer ;; __@j4+0.4 Sends__ the pay
--- @wr
# What can __@ti2=yellow go wrong__?
[left 38]
image pay-stubs 1:1 w=460
[right]
list plain
- @r1 We pay somebody who doesn't work there: // __@r1b* occurrence__
- @r2 We pay the wrong amount: // __@r2b* accuracy__
- @r3 The pay goes in the wrong account: // __@r3b* classification__
--- @fk
# Ask __@ti3* three questions__, in order
fork
- @q1 Would it work, __@q1+0.9 just as written__? | @x1 No > __@x1+0.5=yellow Not designed effectively__
- @q2 Did we __@q2+0.3 see it__, and not just ask? | @x2 No > __@x2+0.9=yellow No conclusion yet__
- @q3 Is that __@q3+0.5 what really happens__? | @x3 No > __@x3+0.5=yellow Not implemented__
- @ok (end) Designed effectively and implemented
```

Payroll is [ti1] four jobs, and different people do them. [j1] HR, or human resources, [j1b] hires people, and sets their pay. [j2] Supervisors approve hours. [j3] Payroll works out the pay, [j4] and the treasurer sends it. [wr] And what can [ti2] go wrong? [r1] We pay somebody who doesn't work there. That's [r1b] occurrence. [r2] We pay the wrong amount, which is [r2b] accuracy. [r3] Or the pay goes in the wrong account. That's [r3b] classification. [fk] So take one control at a time, and read it in both exhibits. Then ask [ti3] three questions. [q1] Would it work, if everybody did it just as it's written? [x1] If not, the design is the problem. [q2] Did we see it? [x2] If we only asked about it, there's no conclusion yet. [q3] And is that what really happens? [x3] If not, it's a good design that isn't implemented. [ok] If you get to the end, the control passes, and column C is None.

## New hires (hires)

```screen
# The narrative says that __@ti0 HR is in charge__
[left 38]
image signing 1:1 w=480
[right]
list numbers
- @n1 The HR director __@n1+0.6 signs a form__
- @n2 HR __@n2+0.3 adds the person__
- @n3 The system __@n3+0.3 stops anybody else__
text Would it work? __@yes* Yes__
--- @one
# Which came first, __@ti1 the form or the employee__?
timeline 0..10
- @t1 2.4 w=420 September 22 ;; The HR director // __@t1+0.8 signs a form__
- @t2 7.4 w=420 September 24 ;; HR __@t2+0.4 adds the employee__
text @fs The form came __@fs+0.3* first__, as the narrative says
--- @tr
# Then __@ti2 a payroll clerk tried__
[left 38]
image refused 1:1 w=500
[right]
list ticks
- @ref The system __@ref+0.3 refused__
- @hc We saw it, and it's __@hc+0.8 what really happens__
table Column B | Column C
- @hb __@hb+0.2* Designed effectively__ // and implemented | @hn __@hn+0.3* None__
```

Control 1 is new hires, and [ti0] HR is in charge. [n1] The HR director signs a form, [n2] and then HR adds the person. [n3] The system stops anybody outside HR. Would that work? [yes] Yes. [one] So what did we see? We picked one new employee, and asked [ti1] which came first. [t1] The form was signed on September 22, [t2] and HR added the person on the 24th. [fs] So the form came first. [tr] Then [ti2] we asked a payroll clerk to add somebody, [ref] and the system refused. [hc] We saw it ourselves, and it's what really happens. [hb] So it's designed effectively and implemented, [hn] and column C is None.

## Pay rates (rates)

```screen
# __@ti1 The paper__ and __@ti2=yellow the system__ disagree
table What the narrative says | What we saw
- @ra HR changes a rate, // from __@ra+0.8 a signed form__ | @rc A payroll clerk __@rd=yellow changed one, // and saved it__
- @rb Payroll can only __@rb+0.8 read__ the rates | @re Payroll could do it // __@re+1.2=yellow since June__
--- @an
# So the paper is fine, and __@ti3=yellow the system isn't__
[left 38]
image typing 1:1 w=480
[right]
table Column B | Column C
- @an1 __@an1+0.2* Designed effectively__, // but __@an2=yellow* not implemented__ | @ar Pay at a rate that // HR __@ar+1.1=yellow* didn't approve__
list
- (x@tp) @tp Not the risk about people who // __@tp+1.2=yellow don't work there__
text @tq A clerk still __@tq+0.4 can't add a person__
```

Control 2 is pay rates. [ti1] On paper, [ra] HR changes a rate from a signed form, [rb] and payroll can only read the rates. That would work, too. But look at [ti2] the system. [rc] We asked a payroll clerk to change somebody's rate, [rd] and it saved. The clerk changed it back. [re] But payroll has been able to do that since a software update in June. [an] So the paper is fine, and [ti3] the system isn't. [an1] The control is designed effectively, [an2] but not implemented. [ar] And the open risk is pay at a rate that HR didn't approve. [tp] Don't pick the one about people who don't work there. [tq] A clerk still can't add a person. They can only change what a real one gets.

## People who leave (leavers)

```screen
# The pay went on for __@ti1=yellow almost three more weeks__
timeline -0.8..14 pad=0
- @l0 0 w=300 July 1 ;; The quarter // begins
- @l2 10 w=340 __@l2+1.0 September 10__ ;; A manager // leaves
- @l3 13 ^ w=360 __@l3+0.3 September 30__ ;; HR removes them
- @sp span green 10..13 Still paid
text @sal A salary needs __@sal+0.4 no hours__ to approve, so nothing stopped it
--- @w
# Did HR __@ti2 do something wrong__?
[left 38]
image leaving 1:1 w=500
[right]
list plain
- @w1 No, it did what __@w1+0.6 the narrative says__
- @w2 __@w2+0.2=yellow The narrative__ is the problem
table Column B | Column C
- @lb __@lb+0.6=yellow* Not designed // effectively__ | @lr Pay to somebody who // __@lr+0.7=yellow* doesn't work there__
text @fx Better: take people off __@fx+1.2* right away__
```

Control 3 is people who leave. HR takes them off the payroll once a quarter, on the last day. [l0] So in the quarter that began on July 1, [l3] HR did that on September 30. [l2] But one manager had left on September 10, [sp] and the pay went on for [ti1] almost three more weeks. [sal] The manager had a salary, with no hours to approve, so nothing stopped it. [w] Did HR [ti2] do something wrong? [w1] No. It did just what the narrative says. [w2] The narrative is the problem. If you leave in early July, you could be paid for almost three months. [lb] So this one isn't designed effectively, [lr] and the risk is pay to somebody who doesn't work there. [fx] A better design would take people off right away.

## Hours, and HR's list (hours)

```screen
# A person approves, and __@ti0 the system checks__
[left 38]
image shifts 1:1 w=480
[right]
list plain
- @m1 __@m1+0.3 Supervisors approve__ the hours // every Monday
- @m2 __@m2+0.3 The system leaves out__ // what isn't approved
text @m3 We __@m3+0.3* watched a supervisor__ do it
--- @sn
# We __@ti1 tried one without approval__
[left 56]
doc Test payroll run ;; Jevington Upholstery Inc.
- @h1 Approved hours | __@h1+0.6 In the run__
- @h2 An unapproved record | __@h3=yellow Left out__
[right]
table Column B | Column C
- @h4 __@h4+0.4* Designed // effectively and // implemented__ | @h5 __@h5+0.2* None__
--- @c5
# Does anybody __@ti2 compare the two lists__?
[left 38]
image empty-file 1:1 w=500
[right]
list
- (v@g1) @g1 We asked: __@g1+0.8 every month__, they say
- (x@g2) @g2 A copy? __@g2+0.5=yellow Nothing is kept__
- (x@g3) @g3 Did we watch one? __@g3+0.6=yellow No__
--- @iq
# Somebody's word is __@ti3=yellow never enough__
table Column B | Column C
- @ib __@ib+0.3=yellow* No conclusion yet__: // the only evidence is inquiry | @ir Pay to somebody who // __@ir+0.7=yellow* doesn't work there__
[left 50]
image @nx1 calendar 1:1 w=260
text @nx1 __@nx1+0.3 Watch__ the next one
[right]
image @nx2 bills 1:1 w=260
text @nx2 Ask them to __@nx2+0.6 keep a copy__
```

Control 4 is hours. [m1] Every Monday, supervisors approve them, and then [ti0] the system checks. [m2] It leaves out what isn't approved. [m3] We watched a supervisor do it. [sn] Then we [ti1] tried one without approval. [h1] The approved hours went into the payroll run, [h2] and the one record that nobody had approved [h3] was left out. [h4] So this one's designed effectively and implemented, [h5] and column C is None. [c5] Control 5 looks just as good. Each month, somebody in HR [ti2] compares the names on the payroll with HR's own list of employees. Do they really? [g1] We asked, and they said yes, every month. [g2] Can we see one? Nothing is kept. [g3] Did we watch one? No. [iq] So all we have is somebody's word. The exam calls that inquiry, and it's [ti3] never enough by itself. [ib] There's no conclusion yet, [ir] and the risk that this one was meant to stop is still open. What would you do next? [nx1] Watch the next comparison, [nx2] or ask them to keep a copy.

## Department codes (codes)

```screen
# The code says __@ti1 where the pay goes__
[left 48]
image @k1 upholsterer 1:1 w=380
text @k1 They make sofas: // the pay goes into __@k1+1.6* inventory__
[right]
image @k2 sofa-showroom 1:1 w=380
text @k2 They sell sofas: // the pay is __@k2+1.0* an expense__
--- @tot
# The total __@ti2=yellow looks fine__
svg h=430
<g data-at="tot"><text x="0" y="40" font-weight="500">In the books: $1,912,000</text><text x="1580" y="40" class="sm" style="fill:var(--quiet)" text-anchor="end">Not to scale</text></g>
<g data-at="tot" data-fx="sweep"><bar x="0" y="64" width="1080" class="gray" lines="74" /><bar x="1090" y="64" width="490" class="dark" lines="33" /></g>
<g data-at="tot"><text x="0" y="186" class="sm" style="fill:var(--quiet)">Production</text><text x="1090" y="186" class="sm" style="fill:var(--quiet)">Selling and administrative</text></g>
<g data-at="fix"><text x="0" y="270" font-weight="500" hl="same*">With the right code: still $1,912,000</text></g>
<g data-at="fix" data-fx="sweep"><bar x="0" y="294" width="950" class="gray" lines="65" /><bar x="960" y="294" width="120" class="green" lines="8" /><bar x="1090" y="294" width="490" class="dark" lines="33" /></g>
<g data-at="mv"><text x="960" y="416" class="sm">An upholsterer who moved to sales</text></g>
text @bud The budget was __@bud+0.5 $1,900,000__, so nobody asks
--- @kb
# This check could __@ti3=yellow never find a wrong code__
[left 38]
image magnifier 1:1 w=460
[right]
big @kb+0.6 It looks at the total, // and the total doesn't change
table Column B | Column C
- @kc __@kc+0.2=yellow* Not designed // effectively__ | @kr Pay in // __@kr+0.5=yellow* the wrong account__
```

Control 6 is department codes. Your code says [ti1] where your pay goes. [k1] If you make sofas, your pay goes into inventory. [k2] If you sell them, it's an expense. To check, somebody compares total payroll with the budget, once a quarter. [tot] The total was $1,912,000, [bud] and the budget was $1,900,000. That [ti2] looks fine. [mv] But one upholsterer had moved to sales in July, and still had the old code. [fix] Now fix the code, and watch the total. [same] It doesn't change. The pay only moves from one side to the other. [kb] So this check could [ti3] never find a wrong code, because it looks at the total. [kc] It isn't designed effectively, [kr] and the risk is pay in the wrong account.

## Part 2: one week of pay (pay)

```screen
# How much should __@ti1 Leopold Farran__ get?
[left 38]
image upholsterer 1:1 w=500 | @leo Leopold Farran
[right]
list plain
- @lh Worked __@lh+0.3 44 hours__ in one week
- @lr1 HR signed a rate of __@lr1+0.8 $24.00 an hour__
- @lo Over 40 hours, the rate is __@lo+1.3 1.5 times__
--- @tb
# The register is __@df=yellow* $115 too high__
table Gross pay for the week | At HR's rate | In the register
- @p1 40 hours | __@p1b $960__ | @s1 $1,060
- @p2 4 hours at 1.5 times | __@p2b 144__ | @s2 159
- (total) @p3 Gross pay | ((@p3+0.4 $1,104)) | @s3 ((@s3+0.4=black $1,219))
text @net The net pay in the bank file __@net+0.8=yellow answers neither question__
--- @wy
# Where did the __@ti2 $115__ come from?
[left 40]
image overtime 1:1 w=460
[right]
eq @wy1 $1,060 ÷ 40 hours = __@wy1b=yellow $26.50 an hour__
text @wy2 HR __@wy2+0.1=yellow never signed__ that rate
text @wy3 It's what can happen when // __@wy3+0.9* control 2__ isn't in use
```

Part 2 is about [ti1] [leo] Leopold Farran, an upholsterer [lh] who worked 44 hours in one week. [lr1] The rate that HR signed is $24.00 an hour, [lo] and hours over 40 get one and a half times that. [tb] So what should gross pay be? [p1] 40 hours at $24 is [p1b] $960. [p2] The other 4 hours are at $36, so that's [p2b] $144. [p3] Gross pay is $1,104, and that's your first answer. The payroll register has [s1] $1,060, [s2] and $159, [s3] which is $1,219. [df] So it's $115 too high, and that's your second answer. [net] Leave the net pay alone. It's there to distract you. [wy] And where did [ti2] the $115 come from? [wy1] Divide $1,060 by 40 hours, and you get [wy1b] $26.50 an hour. [wy2] HR never signed that. [wy3] It's what can happen when control 2 isn't in use.

## What a walkthrough can't tell you (after)

```screen
# __@ti1* Two of the six__ hold up
table tight Control | Conclusion | Open risk
- @z1 1. New hires | __@z1+0.2* Designed and implemented__ | None
- @z2 2. Pay rates | Not implemented | Unapproved rate
- @z3 3. People who leave | Not designed effectively | Not an employee
- @z4 4. Hours | __@z4+0.2* Designed and implemented__ | None
- @z5 5. HR's list | No conclusion yet | Not an employee
- @z6 6. Department codes | Not designed effectively | Wrong account
--- @yr
# Did those two work __@ti2 all year__?
[left 38]
image calendar 1:1 w=460
[right]
list
- (x@o1) @o1 A walkthrough can't say: we saw them // work __@o1+1.2=yellow a few times, in October__
- (v@o2) @o2 To rely on them, we test them // __@o2+0.9* across the year__
text @o3 Automated, with good general IT controls? // __@o3b One look may be enough__
--- @els
# Would __@ti3 something else__ catch it?
cards h=220
- @s1 ![boss] The manager ;; Reviews the pay // of __@s1+0.9 their own staff__
- @s2 ![audit] Somebody outside payroll ;; Reviews every // __@s2+0.9 change in rates__
- @s3 ![bank] Somebody outside // all four jobs ;; Reconciles // __@s3+2.4 the bank account__
```

Here's the whole grid, and [ti1] two of the six hold up. [z1] New hires, [z4] and hours. [z2] Pay rates aren't controlled the way the paper says. [z3] [z6] Two have a bad design, [z5] and on one, we've only asked. [yr] So did those two work [ti2] all year? [o1] A walkthrough can't say. We saw them work a few times, in October. [o2] To rely on them, the auditor tests them across the year. [o3] An automated control can be different. If the general IT controls are good, [o3b] one look may be enough. [els] And before you decide how bad a gap is, ask if [ti3] something else would catch it. [s1] A manager could review the pay of their own staff. [s2] Somebody outside payroll could review every change in rates, [s3] and somebody outside all four jobs, so not the treasurer, should reconcile the payroll bank account.

## Recap (recap)

```screen
# For __@ti1 every control__
recap
- @u1 :file-text: Read it in both exhibits | What they say, and __@u1b* what you saw__
- @u2 :pencil-ruler: Design | Would it work, __@u2b* just as written__?
- @u3 :eye: Implementation | You have to __@u3b* see it__
- @u4 :message-circle: They only told you | __@u4b* No conclusion__ yet
- @u5 :shield-alert: The open risk | What __@u5b* this control__ was meant to stop
- @u6 :calendar-days: A walkthrough | Not a test of __@u6b* the whole year__
```

Let's put it together. For [ti1] every control, [u1] read it in both exhibits: what they say, and [u1b] what you saw. [u2] For design, ask if it would work [u2b] just as it's written. [u3] For implementation, you have to [u3b] see it. [u4] If somebody only told you about it, there's [u4b] no conclusion yet. [u5] The open risk is the one that [u5b] this control was meant to stop. [u6] And a walkthrough isn't a test of [u6b] the whole year.

## Send-off (outro)

HR did everything that it was told, and somebody still got paid for almost three weeks of nothing. [links] This simulation is free on cpabear.com, along with more like it, and the full chapter. [next] Next time, another company does the work. So how do you check the controls of a company that isn't your client? [date] See you there.
