---
number: 2.8
title: Which services can // the auditor also do?
subtitle: The same requests, from a private client and a public one
bear: star
voice: Tegan
spoken: shine
links: SEC, PCAOB, and Other Independence Rules: the chapter, practice questions, and a simulation
---

## The client asks for more help (hook)

```screen
# The company you audit asks for __@ti1 other work, too__
[left 38]
image phonecall 1:1 w=480
[right]
big Can you say yes?
list plain
- @h1 It depends on __@h1+0.4* what the job is__
- @h2 And on who is asking: // __@h2+0.8* a private company, or a public one__
--- @lo
# Lordstown Motors was __@lo+0.3 still private__
logo lordstown
[left 38]
image pickup 1:1 w=480
[right]
big @lo2 In January 2020, it hired a firm
list plain
- @lo2 To __@lo2+2.6 audit__ its 2019 statements
- @lo3 And to __@lo3+0.4 help prepare__ them
small @lo SEC, Release No. 34-99638, February 29, 2024
--- @rd
# Then it decided __@rd+0.6 to go public__
logo lordstown
table | The first audit | The second audit
- @rd1 Hired in | January 2020 | __@rd1+0.5 July 2020__
- @rd1a The audit firm | The same one | The same one
- @rd1b The statements | 2019 | __@rd1b+0.9 2019, again__
- @rd2 The rules | A private company's | __@rd2+0.4* A public company's__
--- @qu
# The firm had __@qu2 checked its own work__
logo lordstown
big @qu Stock pay was ((@qu+0.8 $271,103)) too low
text @qu1 "...previously __@qu1+1.6=line both prepared and audited__ by" the firm
list plain
- @qu3 It agreed to pay __@qu3+0.4 more than $80,000__, // without admitting or denying it
small @qu SEC, Release No. 34-99638, February 29, 2024
```

When you audit a company, it often asks you for [ti1] other work, too. Can you say yes? It depends on two things: [h1] what the job is, [h2] and if the client is a private company, or a public one. [lo] Lordstown Motors was a private company that wanted to build electric pickup trucks. [lo2] In January 2020, it hired a firm to audit its 2019 statements, [lo3] and to help prepare them. [rd] Then it decided to go public. [rd1] So in July, it hired an auditor again, [rd1a] and it was the same firm. [rd1b] It audited the same year, 2019, for a second time, [rd2] but now under the rules for public companies. [qu] One number, for stock pay, was $271,103 too low. [qu1] The SEC said that it was "both prepared and audited by" the same firm. [qu2] The firm had checked its own work, so it wasn't independent. [qu3] It agreed to pay more than $80,000, without admitting or denying it. [title] In this video, we'll meet [tests] two clients of one firm, and take their requests one at a time: [pay] the payroll, [system] a new system, [cfo] a new {CFO|C F O}, and [court] help in court. Then we'll see [add] how small jobs add up, [out] if there's a way around the SEC's list, [public] what happens when a private client goes public, [far] and who else can cost you your independence.

## Two clients, two questions (tests)

```screen
# Two clients, and __@q two different questions__
buckets h=210
- @c1 ![jam] Sun Bear Foods ;; Makes jam. __@c1+1.4 Private__
  - @q1 The AICPA's rules
  - @q1b __@q1b* Who decides?__
- @c2 ![ice-cream] Grizzly Inc. ;; Makes ice cream. __@c2+1.4 Public__
  - @q2 The SEC's rules, on top
  - @q2b __@q2b* Is it on the list?__
--- @who
# For Sun Bear Foods, __@w0 three things__ have to be true
doc Before we start ;; Sun Bear Foods
- @w1 Who makes the decisions? | __@w1+0.4 Sun Bear Foods__
- @w2 Who checks our work? | Somebody __@w2+0.5 with the skill__
- @w3 Who is responsible for the result? | __@w3+0.4 Sun Bear Foods__
text @w4 All of it __@w4+0.6 in writing__
--- @li
# For Grizzly Inc., __@l1=yellow a good answer to that doesn't help__
[left 38]
image board 1:1 w=480
[right]
list
- (x@l1) @l1 On the list? __@l1+1.6=yellow No__, // whoever makes the decisions
- (v@l2) @l2 Not on it? __@l2+0.5 The audit committee__ // still has to say yes first
```

We audit two companies. [c1] Sun Bear Foods makes jam, and it's private. [c2] Grizzly makes ice cream, and it's public. For each one, we start with [q] a different question. [q1] Sun Bear only has the AICPA's rules, and they ask, [q1b] who decides? [q2] Grizzly has the SEC's rules on top, and they ask, [q2b] is this job on the list? [who] So for Sun Bear, [w0] three things have to be true. [w1] Its own people make the decisions. [w2] Somebody there knows enough to check our work. [w3] And Sun Bear takes responsibility for the result. [w4] We put all of that in writing before we start. [li] For Grizzly, [l1] that doesn't help if the job is banned. [l2] And if it isn't banned, the audit committee still has to approve it first.

## Can we run the payroll? (pay)

```screen
# Sun Bear Foods asks us to __@ti1 run its payroll__
svg h=470
<icon name="calendar-check" x="150" y="90" size="96" data-at="p1" /><icon name="calculator" x="560" y="90" size="96" data-at="p2" /><icon name="printer" x="970" y="90" size="96" data-at="p3" /><icon name="signature" x="1380" y="90" size="96" data-at="p4" class="green" />
<trail y="220" stops="p1 150, p2 560, p3 970, p4 1380" />
<text class="sm" text-anchor="middle" y="300" data-at="p1"><tspan x="150">A manager</tspan><tspan x="150" dy="42">approves the hours</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="p2"><tspan x="560">We work out</tspan><tspan x="560" dy="42">the pay</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="p3"><tspan x="970">We print</tspan><tspan x="970" dy="42">the checks</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="p4"><tspan x="1380">The controller</tspan><tspan x="1380" dy="42">reads and signs</tspan></text>
<text x="0" y="450" data-at="p5" hl="p5+0.5">Allowed: they decide, and they sign</text>
--- @ln
# Could we sign them, __@ln+1.6 just this once__?
[left 38]
image sign-checks 1:1 w=500
[right]
big @ln The controller is on vacation
list
- (x@ln1) @ln1 __@ln1+0.3=yellow* No__, not even in an emergency
- @ln2 Signing is __@ln2+0.5 management's job__
--- @tb
# Where __@tb+0.4 the line__ is
table We can | We can't
- @t1 Print the checks | __@t1b=yellow Sign them__
- @t2 Write up entries // that they approved | __@t2b=yellow Change one__ on our own
- @t3 Prepare the statements | __@t3b=yellow Make the invoices__ behind them
--- @f
# The first row __@f+0.3 of our table__
svg h=610
<text x="600" y="40" font-weight="500">Sun Bear Foods</text><text x="1100" y="40" font-weight="500">Grizzly Inc.</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Run the payroll</text><g data-at="k1"><text x="600" y="128" hl="k1+0.8">Yes, if they decide</text></g><g data-at="g1"><text x="1100" y="128" hl="g1+0.8=yellow">No</text></g><path class="gr" d="M0 160H1580" />
<text x="0" y="218" style="fill:var(--quiet)">Put in a new system</text><path class="gr" d="M0 250H1580" />
<text x="0" y="308" style="fill:var(--quiet)">Find a CFO</text><path class="gr" d="M0 340H1580" />
<text x="0" y="398" style="fill:var(--quiet)">Be an expert witness</text><path class="gr" d="M0 430H1580" />
<text x="0" y="488" style="fill:var(--quiet)">Do the tax return</text><path class="gr" d="M0 520H1580" />
<text x="0" y="578" style="fill:var(--quiet)">Help internal audit</text>
```

First, [ti1] the payroll. Every two weeks, [p1] a manager at Sun Bear approves the hours. [p2] We work out the pay, [p3] and we print the checks. [p4] Then the controller reads them over, and signs. [p5] That's fine, because they decide, and they sign. [ln] Now the controller goes on vacation. Could we sign, just this once? [ln1] No, not even in an emergency. [ln2] Signing a check is management's job. [tb] So here's the line. [t1] We can print checks, but [t1b] not sign them. [t2] We can write up entries that they approved, but [t2b] not change one on our own. [t3] We can prepare the statements, but [t3b] not the invoices behind them. [f] Let's start a table, with six jobs for two clients. [k1] For Sun Bear, payroll is a yes, if they decide. [g1] For Grizzly, it's a no. The SEC's list bans keeping the books, and payroll is part of them.

## Can we put in a new system? (system)

```screen
# Sun Bear Foods needs __@ti1 new accounting software__
svg h=500
<icon name="download" x="150" y="90" size="96" data-at="s1" /><icon name="sliders-horizontal" x="560" y="90" size="96" data-at="s2" /><icon name="code-xml" x="970" y="90" size="96" data-at="s3" /><icon name="monitor-cog" x="1380" y="90" size="96" data-at="s4" />
<trail y="220" stops="s1 150, s2 560, s3 970, s4 1380" />
<text class="sm" text-anchor="middle" y="300" data-at="s1"><tspan x="150">Install</tspan><tspan x="150" dy="42">a vendor's software</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="s2"><tspan x="560">Set it up</tspan><tspan x="560" dy="42">with their choices</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="s3"><tspan x="970">Change</tspan><tspan x="970" dy="42">the vendor's code</tspan></text><text class="sm" text-anchor="middle" y="300" data-at="s4"><tspan x="1380">Run it</tspan><tspan x="1380" dy="42">every day</tspan></text>
<text x="150" y="440" text-anchor="middle" data-at="s1b" hl="s1b">Yes</text><text x="560" y="440" text-anchor="middle" data-at="s2b" hl="s2b">Yes</text><text x="970" y="440" text-anchor="middle" data-at="s3b" hl="s3b=yellow">No</text><text x="1380" y="440" text-anchor="middle" data-at="s4b" hl="s4b=yellow">No</text>
--- @wh
# __@wh+0.4 They choose__, and we type it in
[left 38]
image pick-block 1:1 w=500
[right]
list plain
- @wh2 If we __@wh2+0.4=yellow write the code__, // we've built what we audit
- @dt Software that only __@dt+1.2 plans deliveries__? // We can __@dt2 write it__, but __@dt3=yellow not run it__
--- @ho
# Who has __@ho+2.0 the only copy__?
[left 38]
image servers 1:1 w=460
[right]
big @ho Their ledger is on our server
list
- (x@ho2) @ho2 No other copy: __@ho2+0.3=yellow* not independent__
- @ho3 __@ho3+0.8 Keeping the records__ // is the client's job
--- @f
# The second row __@f+0.3 fills in__
svg h=610
<text x="600" y="40" font-weight="500">Sun Bear Foods</text><text x="1100" y="40" font-weight="500">Grizzly Inc.</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Run the payroll</text><text x="600" y="128">Yes, if they decide</text><text x="1100" y="128">No</text><path class="gr" d="M0 160H1580" />
<text x="0" y="218">Put in a new system</text><g data-at="k2"><text x="600" y="218" hl="k2+0.8">Set up, not write</text></g><g data-at="g2"><text x="1100" y="218" hl="g2+0.8=yellow">No</text></g><path class="gr" d="M0 250H1580" />
<text x="0" y="308" style="fill:var(--quiet)">Find a CFO</text><path class="gr" d="M0 340H1580" />
<text x="0" y="398" style="fill:var(--quiet)">Be an expert witness</text><path class="gr" d="M0 430H1580" />
<text x="0" y="488" style="fill:var(--quiet)">Do the tax return</text><path class="gr" d="M0 520H1580" />
<text x="0" y="578" style="fill:var(--quiet)">Help internal audit</text>
```

Next, Sun Bear needs [ti1] new accounting software. Can we help? [s1] We install a package from a vendor. [s1b] Yes. [s2] We set it up with the accounts that they choose. [s2b] Yes. [s3] We change the vendor's code to add something. [s3b] No. [s4] And we run it for them, every day. [s4b] No. [wh] It's about who decides. They choose, and we type it in. [wh2] But if we write the code, we've built a part of what we audit. [dt] Software that only plans the deliveries is different. [dt2] We could write that, because it has nothing to do with the statements. [dt3] But we still couldn't run it. [ho] And here's one that's easy to miss. Say that Sun Bear's ledger is on our server, and that's the only copy. [ho2] Then we aren't independent. [ho3] Keeping its own records is the client's job. [f] So let's fill in the second row, for a new system. [k2] For Sun Bear, we can set it up, but not write it. [g2] For Grizzly, it's no. We can't design a financial system, and we can't put one in.

## Can we find them a CFO? (cfo)

```screen
# Who can __@ti1 find a new CFO__?
[left 38]
image three-chairs 1:1 w=500
[right]
list
- (x@n1) @n1 __@n1+0.3=yellow Go out and look__ for people
- (x@n2) @n2 __@n2+0.3=yellow Check the references__ of a CFO
- (x@n3) @n3 __@n3+0.4=yellow Rank them__, or pick one
- (v@n4) @n4 __@n4+0.6* Interview__ the client's own candidates
text @n5 For __@n5+1.2 a clerk__, we can __@n5b search__, // if Sun Bear Foods sets the criteria
--- @lend
# Can we __@ti2 lend them somebody__ instead?
buckets h=200
- @m0 ![jam] Sun Bear Foods ;; __@m0+0.4=yellow Not as its CFO__
  - @m1 Other work: __@m1+1.6 only in an emergency__
  - @m2 Once, for __@m2+0.6 30 days at most__
  - @m3 And that person __@m3+0.4 stays off the audit__
- @m4 ![ice-cream] Grizzly Inc. ;; __@m4+0.4=yellow Never__
  - @m5 Not even __@m5+0.3=yellow for a short time__
--- @f
# The third row is __@f2 the same twice__
svg h=610
<text x="600" y="40" font-weight="500">Sun Bear Foods</text><text x="1100" y="40" font-weight="500">Grizzly Inc.</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Run the payroll</text><text x="600" y="128">Yes, if they decide</text><text x="1100" y="128">No</text><path class="gr" d="M0 160H1580" />
<text x="0" y="218">Put in a new system</text><text x="600" y="218">Set up, not write</text><text x="1100" y="218">No</text><path class="gr" d="M0 250H1580" />
<text x="0" y="308">Find a CFO</text><g data-at="k3"><text x="600" y="308" hl="k3+0.8">Interview only</text></g><g data-at="g3"><text x="1100" y="308" hl="g3+0.8">Interview only</text></g><path class="gr" d="M0 340H1580" />
<text x="0" y="398" style="fill:var(--quiet)">Be an expert witness</text><path class="gr" d="M0 430H1580" />
<text x="0" y="488" style="fill:var(--quiet)">Do the tax return</text><path class="gr" d="M0 520H1580" />
<text x="0" y="578" style="fill:var(--quiet)">Help internal audit</text>
```

Sun Bear is also looking for [ti1] a new {CFO|C F O}. [n1] We can't go out and look for people. [n2] We can't check their references. [n3] And we can't rank them, or tell Sun Bear who to hire. [n4] What we can do is interview the people it's thinking about, and say how well each one fits. [n5] For a smaller job, like a clerk, the AICPA's rules aren't as strict. [n5b] There, we can search, as long as Sun Bear sets the criteria. [lend] So can we [ti2] lend them somebody for now? [m0] Not as the {CFO|C F O}, because that's management. [m1] For other work, Sun Bear can borrow somebody, but only in an emergency that leaves it with no good choice. [m2] It's once, for 30 days at most, [m3] and that person stays off the audit. [m4] For Grizzly, never. [m5] Nobody from our firm can act as its employee, even for a short time. [f] So here's the third row, finding a {CFO|C F O}. [k3] For Sun Bear, we can only interview. [g3] For Grizzly, we can only interview, too, and only if it asks us to. [f2] On this one, they agree.

## Can we help them in court? (court)

```screen
# __@ti1 Two kinds of witness__, and two answers
cards h=230
- @e1 ![hearing] An expert witness ;; __@e1+1.0 Gives an opinion // that helps one side__ ;; __@e1b=yellow* Not allowed__
- @e2 ![audit] A fact witness ;; __@e2+1.6 Says what we saw // in the audit__ ;; __@e2b* Fine__
--- @tx
# With taxes, __@tx+1.4 the line is the courthouse door__
[left 38]
image courthouse 1:1 w=480
[right]
list
- (v@t1) @t1 Prepare __@t1+0.3 the tax return__
- (v@t2) @t2 Go with Sun Bear Foods // __@t2+0.6 to the IRS__
- (x@t3) @t3 Speak for either client __@t3+0.6=yellow in court__
--- @f
# Two more rows, and __@f+0.6 one of them is a yes__
svg h=610
<text x="600" y="40" font-weight="500">Sun Bear Foods</text><text x="1100" y="40" font-weight="500">Grizzly Inc.</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Run the payroll</text><text x="600" y="128">Yes, if they decide</text><text x="1100" y="128">No</text><path class="gr" d="M0 160H1580" />
<text x="0" y="218">Put in a new system</text><text x="600" y="218">Set up, not write</text><text x="1100" y="218">No</text><path class="gr" d="M0 250H1580" />
<text x="0" y="308">Find a CFO</text><text x="600" y="308">Interview only</text><text x="1100" y="308">Interview only</text><path class="gr" d="M0 340H1580" />
<text x="0" y="398">Be an expert witness</text><g data-at="k4"><text x="600" y="398" hl="k4+0.8=yellow">No</text></g><g data-at="g4"><text x="1100" y="398" hl="g4+0.8=yellow">No</text></g><path class="gr" d="M0 430H1580" />
<text x="0" y="488">Do the tax return</text><g data-at="k5"><text x="600" y="488" hl="k5+0.8">Yes</text></g><g data-at="g5"><text x="1100" y="488" hl="g5+0.8">Yes, if approved first</text></g><path class="gr" d="M0 520H1580" />
<text x="0" y="578" style="fill:var(--quiet)">Help internal audit</text>
```

Now Sun Bear is suing a supplier, and it wants our help. There are [ti1] two kinds of witness. [e1] An expert witness gives the court an opinion that helps one side. [e1b] We can't do that for a client. An auditor can't be on its side. [e2] But if the court asks what we saw in the audit, we can say it. [e2b] That's a fact witness, and it's fine. [tx] Taxes have a line like that, too. It's the door of the courthouse. [t1] We can prepare a client's tax return. [t2] We can go with Sun Bear to the IRS, for an exam or an appeal. [t3] But we can't speak for either client in court. [f] So we can fill in two more rows. [k4] Being an expert witness is a no for Sun Bear, [g4] and it's a no for Grizzly. [k5] The tax return is a yes for Sun Bear, [g5] and for Grizzly, if the audit committee approves it first.

## When small jobs add up (add)

```screen
# Every one of these __@ti1 is allowed__
[left 38]
image work-tower 1:1 w=520
[right]
list ticks
- @j1 The monthly entries
- @j2 The payroll
- @j3 The tax return
- @j4 __@j4+0.3 The first draft__ of the statements
--- @ia
# Now Sun Bear Foods wants help with __@ti2 internal audit__
svg h=610
<text x="600" y="40" font-weight="500">Sun Bear Foods</text><text x="1100" y="40" font-weight="500">Grizzly Inc.</text>
<path d="M0 72H1580" stroke="var(--text)" stroke-width="3" />
<text x="0" y="128">Run the payroll</text><text x="600" y="128">Yes, if they decide</text><text x="1100" y="128">No</text><path class="gr" d="M0 160H1580" />
<text x="0" y="218">Put in a new system</text><text x="600" y="218">Set up, not write</text><text x="1100" y="218">No</text><path class="gr" d="M0 250H1580" />
<text x="0" y="308">Find a CFO</text><text x="600" y="308">Interview only</text><text x="1100" y="308">Interview only</text><path class="gr" d="M0 340H1580" />
<text x="0" y="398">Be an expert witness</text><text x="600" y="398">No</text><text x="1100" y="398">No</text><path class="gr" d="M0 430H1580" />
<text x="0" y="488">Do the tax return</text><text x="600" y="488">Yes</text><text x="1100" y="488">Yes, if approved first</text><path class="gr" d="M0 520H1580" />
<text x="0" y="578">Help internal audit</text><g data-at="k6"><text x="600" y="578" hl="k6+0.8">Yes, if they run it</text></g><g data-at="g6"><text x="1100" y="578" hl="g6+0.8=yellow">No</text></g>
--- @su
# Look at __@su1* all of them together__
fork
- @q1 Is each job allowed? | No > Say no
- @q2 Taken together, // is the threat small enough? | No > Add a safeguard, // or say no
- @q3 (end) Take the job
```

So far, we took one job at a time. But say that we already do four for Sun Bear: [j1] the monthly entries, [j2] the payroll, [j3] the tax return, [j4] and the first draft of the statements. [ti1] Each one is allowed. [ia] Now it asks for help with [ti2] internal audit, the last row in our table. [k6] That can be fine, too, if Sun Bear runs it, and we only help. [g6] For Grizzly, it's a no if we'd be doing its internal audit for it, because that's on the list. [su] So [q1] each job is allowed. But with all five, we'd mostly be auditing our own work. So we look at [su1] all of them together. [q2] If the threat is small enough, [q3] we can take the job. If it isn't, we need another safeguard, or we say no.

## Is there a way around the list? (out)

```screen
# Five banned jobs have __@ti1 one narrow way out__
[left 38]
image scale 1:1 w=480
[right]
list numbers
- @a1 __@a1+0.2 The books__
- @a2 __@a2+0.2 Financial systems__
- @a3 __@a3+0.2 Valuations__
- @a4 __@a4+0.2 Actuarial work__
- @a5 __@a5+0.2 Internal audit__
text @a6 In all five, we'd __@a6+0.5 check our own work__
--- @wy
# Would __@wy+0.8 the audit test the result__?
[left 38]
image apartments 1:1 w=480
[right]
big @wy1 It has to be reasonable to conclude // that __@wy1+2.2* it won't__
list
- (v@wy2) @wy2 A valuation __@wy2+0.7 only for the tax return__
- (x@wy3) @wy3 "The amount __@wy3+0.8=yellow is too small"__
- @wy4 What is small is __@wy4+0.6 an audit question__, too
--- @pv
# A valuation for Sun Bear Foods: __@pv+1.8 two other questions__
table What we'd value | Material? | A lot of judgment? | Can we?
- @pv3 Its pension plan, // with its own assumptions | @pv3 Yes | @pv3b __@pv3b No__ | @pv3c __@pv3c+0.3* Yes__
- @pv4 A company that it bought | @pv4 Yes | @pv4b __@pv4b Yes__ | @pv4c __@pv4c+0.3=yellow* No__
text @pv1 AICPA: the answer is no only if __@pv2* both are a yes__
```

Is there any way around the SEC's list? For five of the jobs, there's [ti1] a narrow one. [a1] The books, [a2] financial systems, [a3] valuations, [a4] actuarial work, [a5] and internal audit. [a6] They're banned because we'd be checking our own work. [wy] So the question is, would the audit test the result? [wy1] If it's reasonable to conclude that it won't, the job is allowed. [wy2] One example is a valuation that's only for the tax return, like a study that splits up the cost of a building. [wy3] But saying that the amount is too small isn't enough. [wy4] Deciding what's small is a part of the audit, too. [pv] For Sun Bear, a valuation has two other questions. Is the amount material, and does it take a lot of judgment? [pv1] The AICPA's answer is no only if [pv2] both are a yes. [pv3] A pension plan can be a big amount, but if Sun Bear picks the assumptions, [pv3b] the rest is mostly math. [pv3c] So we can do it. [pv4] The value of a company that it bought [pv4b] takes a lot of judgment, [pv4c] so if it's material, we can't.

## When the client goes public (public)

```screen
# Sun Bear Foods __@ti1 goes public__
timeline 0..36 pad=0
- @y2 year gray 0..12 Year 2
- @y3 year gray 12..24 Year 3
- @y1 year gray 24..36 Year 4
- @y1 27.2 ^ w=420 __@y1+1.0 March, Year 4__ ;; Files with the SEC
- @lb span green 12..36 The SEC's rules count
- @lb2 span gray row=2 0..12 The AICPA's rules are enough
list
- (v@in1) @in1 We put in the software __@in1+0.6 in Year 2__: fine
- (x@in2) @in2 We did it __@in2+0.4 in Year 3__: __@in2+1.8=yellow another firm audits that year__
--- @ls
# That was __@ls+0.4 Lordstown's trouble__
logo lordstown
[left 38]
image pickup 1:1 w=480
[right]
list plain
- @ls1 The firm helped with __@ls1+0.4 2019__
- @ls2 And the SEC's rules // __@ls2+0.6=yellow now covered 2019__
- @ls3 A client talks about going public? // __@ls3+2.2* Check every job__ you do for it
```

Now change one fact. [ti1] Sun Bear goes public. [y1] It files with the SEC in March, Year 4, with audited statements for two years: [y2] Year 2, [y3] and Year 3. Do our old jobs count? [lb] The SEC looks back one full year before the filing. So its rules cover Year 3, and everything after. [lb2] For Year 2, it's enough that we kept the AICPA's rules. So when did we put in that software? [in1] If it was in Year 2, it's fine. [in2] If it was in Year 3, it isn't, and another firm has to audit that year. [ls] That was the trouble at Lordstown. [ls1] The firm had helped with 2019, [ls2] and the SEC's rules now covered 2019. [ls3] So when a private client starts to talk about going public, look at every job that you do for it.

## It's not only us and them (far)

```screen
# Grizzly Inc. has __@ti1 a company in Canada__
svg h=600
<text x="190" y="30" text-anchor="middle" style="fill:var(--quiet)">Our network</text><text x="1390" y="30" text-anchor="middle" style="fill:var(--quiet)">The client</text>
<picture name="office" x="190" y="250" width="240" height="190" /><picture name="ice-cream" x="1390" y="250" width="240" height="190" />
<text class="sm" x="190" y="300" text-anchor="middle">Us, in Chicago</text><text class="sm" x="1390" y="300" text-anchor="middle">Grizzly Inc.</text>
<arrow x="400" y="120" width="780" class="green" data-at="o1" text="We audit it" />
<picture name="office" x="190" y="540" width="240" height="190" /><picture name="ice-cream-machine" x="1390" y="540" width="240" height="190" />
<text class="sm" x="190" y="590" text-anchor="middle" data-at="o3">The Toronto firm</text><text class="sm" x="1390" y="590" text-anchor="middle" data-at="o2">Its company in Canada</text>
<arrow x="400" y="410" width="780" class="gray" data-at="o3" text="They run its payroll" />
--- @no
# We never heard of it, and __@no1=yellow* we aren't independent__
table For the SEC | It includes
- @no2 The firm | Every firm __@no2+0.8 in its network__
- @no3 The client | Every company // that __@no3+0.8 it controls__
text @no4 Some other companies count too, such as __@no4+0.6 its parent__
--- @rs
# RSM US: the teams __@rs3 didn't know__
logo rsm
big @rs1 Banned work, tied to __@rs1+0.3 at least 15 audit clients__
list plain
- @rs2 Payroll, bookkeeping, staff, financial systems
- @rs3 "...the audit teams __@rs3+1.8=line were unaware__..."
- @rs4 The firm agreed to pay __@rs4+0.3 $950,000__, // without admitting or denying it
small @rs SEC, Release No. 34-86770, August 27, 2019
--- @ask
# So __@ask+0.3* ask every office__
[left 38]
image checklist 1:1 w=440
[right]
list plain
- @ask1 __@ask1+0.3 Before__ we take a client
- @ask2 And __@ask2+0.2 every year__ after that
- @ask3 About __@ask3+0.6 the client's whole group__
```

One more thing. [o1] We audit Grizzly from Chicago. [o2] But Grizzly also has [ti1] a company in Canada, [o3] and the Toronto firm in our network runs its payroll. Nobody told us. [no] Does that matter, if we never heard of it? Yes. [no1] We aren't independent of Grizzly. [no2] For the SEC, our firm means the whole network, [no3] and the client means every company that it controls. [no4] It can mean some others, too, like its parent. [rs] The SEC had a case like this with {RSM US|R S M, U S}. [rs1] In 2019, it found banned work by the firm or its network, tied to at least 15 of its audit clients. [rs2] There was payroll, and bookkeeping, and staff on loan. [rs3] And each time, it said, "the audit teams were unaware." [rs4] It agreed to pay $950,000, without admitting or denying it. [ask] So we ask every office, and every firm in the network, [ask1] before we take a client, [ask2] and every year after that, [ask3] what they do for the client's whole group.

## Before you go (recap)

```screen
# Ask __@ti1* who the client is__, before you say yes
recap
- @r1 :user-check: Private client | Yes to most jobs, if __@r1+1.6* they decide__
- @r2 :list-x: Public client | First, __@r2+0.8* is it on the list?__
- @r3 :puzzle: Several jobs | Look at __@r3+1.0* all of them together__
- @r4 :megaphone: Going public | The SEC looks __@r4+1.2* one full year back__
- @r5 :network: Who counts | __@r5+0.6* The whole network__, and the client's group
```

Let's go over it. Before you say yes, ask [ti1] who the client is. [r1] For a private client, most jobs are a yes, if the client decides, and can check our work. [r2] For a public one, first ask if the job is on the list. [r3] Several small jobs can be too much together. [r4] When a client goes public, the SEC's rules look one full year back. [r5] And it's not only us. It's our whole network, and the client's whole group.

## See you there (outro)

[links] When a question gives you a service, find two things before you answer: who the client is, and who decides. [next] Next, we'll take twelve short independence cases: a trust, a sister, a savings account, even a baseball game. Each one comes down to one question. [date] Thanks for studying with us.
