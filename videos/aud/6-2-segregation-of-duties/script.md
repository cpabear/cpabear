---
number: 6.2
title: Segregation of duties: // spot the person // with too much power
subtitle: Who could take it, and hide it, too?
bear: camera
question: MCQ-AUD-01408
---

## Four nice people (hook)

```screen
# One of these four could take $900 and hide it
svg h=490
<g data-at="do" data-fx="fade"><text x="450" y="36" text-anchor="middle" font-weight="500">Approves</text></g>
<g data-at="do" data-fx="fade"><text x="450" y="84" class="ax" text-anchor="middle">write-offs</text></g>
<g data-at="do" data-fx="fade"><text x="795" y="36" text-anchor="middle" font-weight="500">Posts</text></g>
<g data-at="do" data-fx="fade"><text x="795" y="84" class="ax" text-anchor="middle">payments</text></g>
<g data-at="do" data-fx="fade"><text x="1140" y="36" text-anchor="middle" font-weight="500">Handles</text></g>
<g data-at="do" data-fx="fade"><text x="1140" y="84" class="ax" text-anchor="middle">the checks</text></g>
<g data-at="do" data-fx="fade"><text x="1485" y="36" text-anchor="middle" font-weight="500">Reconciles</text></g>
<g data-at="do" data-fx="fade"><text x="1485" y="84" class="ax" text-anchor="middle">the bank</text></g>
<path d="M0 112H1635" stroke="var(--text)" stroke-width="2" />
<path class="gr" d="M0 204H1635" />
<path class="gr" d="M0 296H1635" />
<path class="gr" d="M0 388H1635" />
<text x="0" y="171">Ruby</text>
<text x="0" y="263">Fern</text>
<text x="0" y="355">Otis</text>
<text x="0" y="447">Walt</text>
<g data-at="do+0.4" data-fx="fade"><circle cx="450" cy="158" r="15" fill="var(--text)" /></g>
<g data-at="do+0.8" data-fx="fade"><circle cx="795" cy="250" r="15" fill="var(--text)" /></g>
<g data-at="do+1.1" data-fx="fade"><circle cx="1140" cy="250" r="15" fill="var(--text)" /></g>
<g data-at="do+1.4" data-fx="fade"><circle cx="1485" cy="250" r="15" fill="var(--text)" /></g>
```

Four people work in the office at Kodiak Canoes. They're all nice, and they've all been there for years. But one of them could take $900 this afternoon, and hide it so well that nobody would ever know. And that has nothing to do with who they are. [do] It comes from the jobs that they've been given. Can you see who it is? [title] In this video, we'll look at one small office the way an auditor does, and find the person with too much power. Then we'll fix it, without hiring anybody.

## Three jobs (arc)

```screen
# Keep these three jobs apart
cards
- @a :stamp: Authorization ;; Says that it can happen
- @r :pencil: Recordkeeping ;; Writes it down
- @c :key-round: Custody ;; Holds the cash or the goods
note @f And a fourth job ;; Somebody else checks
```

Almost anything that happens in a company takes three jobs. [a] Somebody says that it can happen. That's authorization. [r] Somebody writes it down. That's recordkeeping. [c] And somebody holds the thing itself, the cash or the goods. That's custody. The first letters spell {ARC|ark}, if that helps. Why keep them apart? Because stealing something is only half the job. You also have to hide it. If the person who can take it can't touch the records, the records will give them away. [f] Then there's a fourth job, and that's checking the other three.

## Find the person (find)

```screen
# Does anybody have too many of these?
svg h=490
<g data-at="a" data-fx="fade"><text x="450" y="36" text-anchor="middle" font-weight="500">Authorization</text></g>
<g data-at="a" data-fx="fade"><text x="450" y="84" class="ax" text-anchor="middle">Write-offs</text></g>
<g data-at="r" data-fx="fade"><text x="795" y="36" text-anchor="middle" font-weight="500">Recordkeeping</text></g>
<g data-at="r" data-fx="fade"><text x="795" y="84" class="ax" text-anchor="middle">Payments</text></g>
<g data-at="c" data-fx="fade"><text x="1140" y="36" text-anchor="middle" font-weight="500">Custody</text></g>
<g data-at="c" data-fx="fade"><text x="1140" y="84" class="ax" text-anchor="middle">The mail</text></g>
<g data-at="f" data-fx="fade"><text x="1485" y="36" text-anchor="middle" font-weight="500">The check</text></g>
<g data-at="f" data-fx="fade"><text x="1485" y="84" class="ax" text-anchor="middle">The bank</text></g>
<path d="M0 112H1635" stroke="var(--text)" stroke-width="2" />
<path class="gr" d="M0 204H1635" />
<path class="gr" d="M0 296H1635" />
<path class="gr" d="M0 388H1635" />
<path data-at="ring" data-fx="fade" data-hide="1" d="M795 250H1485" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" />
<text x="0" y="171">Ruby</text>
<text x="0" y="263">Fern</text>
<text x="0" y="355">Otis</text>
<text x="0" y="447">Walt</text>
<g data-at="a" data-fx="fade"><circle cx="450" cy="158" r="15" fill="var(--text)" /></g>
<g data-at="r" data-fx="fade"><circle cx="795" cy="250" r="15" fill="var(--text)" /></g>
<g data-at="c" data-fx="fade"><circle cx="1140" cy="250" r="15" fill="var(--text)" /></g>
<g data-at="f" data-fx="fade"><circle cx="1485" cy="250" r="15" fill="var(--text)" /></g>
```

So let's sort Kodiak's jobs. This is about the checks that customers send in. [a] If a customer can't pay, Ruby approves the write-off. That's authorization. [r] When a payment comes in, Fern posts it to the customer's account. That's recordkeeping. [c] Fern also opens the mail, and takes the checks to the bank. That's custody. [f] And at the end of the month, who reconciles the bank account? Fern does. [ring] So it's Fern. Fern has the cash, the records, and the check on both of them. Now, that doesn't make Fern a thief. An auditor never has to say that. The question is, if somebody in that chair wanted to, could they? Let's try it.

## The first way (lap)

```screen
# Hide it with the next customer's payment
table Customer | Pays Kodiak | Fern posts
- @m Sloth Security | $900 on Monday | @m2 Nothing
- @t Cub Entertainment | $900 on Thursday | @t2 $900, to Sloth
- @w Panda Records | $900 a week later | @w2 $900, to Cub
note @name This is called lapping ;; It takes custody and recordkeeping
```

On Monday, a check comes in from Sloth Security, for $900. [m] Fern takes it, [m2] and doesn't post anything. That's a problem, because soon Sloth will get a bill that it already paid, and it'll call. So on Thursday, [t] when Cub Entertainment sends in $900, [t2] Fern posts it to Sloth. Now Sloth is happy. But Cub is behind, [w] so the next payment [w2] goes to Cub. And it goes on like that. Every customer looks a few days late, and nobody stays late for long. [name] It's called lapping, and it only works if the same person handles the checks and posts them.

## The second way (rec)

```screen
# Or hide it in the bank reconciliation
[left 56]
doc Bank reconciliation, March 31 ;; Prepared by Fern
- @bk Balance per bank | $41,100
- (hl@dit) @dep Deposits in transit | 900
- (total) @bo Balance per books | $42,000
[right]
note @who Who would notice? ;; @nobody Only the person who prepared it
```

Say that Fern posts Sloth's payment after all, but keeps the check. Now the books say that Kodiak has $900 more than the bank does. Somebody should see that at the end of the month. [bk] The bank says $41,100. [bo] The books say $42,000. [who] And who's comparing them? Fern. [dep] So Fern adds a line for a deposit in transit, [dit] $900 that's supposedly on its way to the bank. It adds up, and it goes in the file. [nobody] The reconciliation was the one thing that could've caught this, and we gave it to the person that it was supposed to catch.

## The third way (off)

```screen
# With one more job, Fern could erase it
[left 52]
tacct Receivable from Sloth Security
- @bal left Sale | 900
- @wo right Written off | 900
- (total) @zero left Balance | 0
[right]
note @ask "Could you approve write-offs while I'm away?" ;; @now That adds authorization
```

Now Ruby's going on vacation. [ask] "Fern, could you approve the write-offs while I'm away?" It sounds harmless. But look at what it does. [bal] Sloth owes $900. It pays, and Fern keeps the check. [wo] Then Fern writes the account off, and says that Sloth was never going to pay. [zero] The balance is zero. Nobody at Kodiak will ever ask about it again. [now] So custody and authorization don't go together, either. Anything that lets you explain why the cash isn't there is dangerous, if you're the one who holds the cash.

## Move two dots (fix)

```screen
# Move two jobs, and hire nobody
svg h=490
<text x="450" y="36" text-anchor="middle" font-weight="500">Authorization</text>
<text x="450" y="84" class="ax" text-anchor="middle">Write-offs</text>
<text x="795" y="36" text-anchor="middle" font-weight="500">Recordkeeping</text>
<text x="795" y="84" class="ax" text-anchor="middle">Payments</text>
<text x="1140" y="36" text-anchor="middle" font-weight="500">Custody</text>
<text x="1140" y="84" class="ax" text-anchor="middle">The mail</text>
<text x="1485" y="36" text-anchor="middle" font-weight="500">The check</text>
<text x="1485" y="84" class="ax" text-anchor="middle">The bank</text>
<path d="M0 112H1635" stroke="var(--text)" stroke-width="2" />
<path class="gr" d="M0 204H1635" />
<path class="gr" d="M0 296H1635" />
<path class="gr" d="M0 388H1635" />
<text x="0" y="171">Ruby</text>
<text x="0" y="263">Fern</text>
<text x="0" y="355">Otis</text>
<text x="0" y="447">Walt</text>
<circle cx="450" cy="158" r="15" fill="var(--text)" />
<circle cx="795" cy="250" r="15" fill="var(--text)" />
<circle cx="1140" cy="250" r="15" fill="var(--text)" />
<circle cx="1485" cy="250" r="15" fill="var(--text)" />
<g data-at="m1" data-fx="fade" data-hide="1"><circle cx="795" cy="250" r="17" fill="#ffffff" /><circle cx="795" cy="250" r="13" fill="none" stroke="var(--ahead)" stroke-width="3" /></g>
<circle data-at="m1+0.3" data-fx="fade" data-hide="1" cx="795" cy="342" r="15" fill="var(--green)" />
<g data-at="m2" data-fx="fade" data-hide="1"><circle cx="1485" cy="250" r="17" fill="#ffffff" /><circle cx="1485" cy="250" r="13" fill="none" stroke="var(--ahead)" stroke-width="3" /></g>
<circle data-at="m2+0.3" data-fx="fade" data-hide="1" cx="1485" cy="434" r="15" fill="var(--green)" />
text @col To steal and hide it now, **two people would have to work together**
```

So how do we fix it? We don't need a camera, and we don't need to hire anybody. We just move two jobs. [m1] Otis posts the payments now, working from the slips that come with the checks, and never sees a check. [m2] Walt reconciles the bank account, and doesn't touch cash or customer accounts. [col] Fern still handles the checks. But if one goes missing, Otis's records won't match the bank, and Walt will see it. And if the slip goes missing with it, the customer gets another bill, and it'll call. Could it still happen? Yes, if two of them work together. That's called collusion, and no control stops all of it. But it's a lot harder to ask somebody to steal with you than to do it alone.

## What if there are only two people? (small)

```screen
# Too small to split it? The owner steps in
[left 50]
image envelope 4:3 ;; The owner of a small boat shop at a kitchen table in the evening, opening an envelope from the bank
[right]
cap @comp Compensating controls
list
- @st The owner reviews every bank statement
- @ap The owner approves every payment
```

What if Kodiak only had two people? You can't split four jobs between them. That's true of a lot of small companies, and it isn't the end of the story. [comp] They use compensating controls, and in a small company, that's usually the owner. [st] The owner reviews every bank statement, [ap] and approves every payment before it goes out. Does that keep the jobs apart? No. But somebody who isn't Fern is looking. When you audit a small company, that's what you ask about.

## Before or after? (kinds)

```screen
# Some controls stop it, and some find it
buckets
- @pre Preventive ;; Before it happens
  - Two people do the two jobs
  - @p2 A payment is reviewed before it goes out
- @det Detective ;; Afterward
  - Walt reconciles the bank
  - @d2 Last month's payments are reviewed
```

One more thing the exam asks about. [pre] Splitting up the jobs is a preventive control. It stops a theft before it happens, or a mistake before it gets into the books. [det] Walt's reconciliation is detective. It finds it afterward, and it only helps if Walt follows up. And watch the timing. [p2] If you review a payment before it goes out, that's preventive. [d2] If you review last month's payments, that's detective. It's the same person doing the same kind of work. The only thing that changed is when.

## Now the purchases (try)

```screen
# Your turn: who has too much power here?
svg h=490
<text x="450" y="36" text-anchor="middle" font-weight="500">Approves</text>
<text x="450" y="84" class="ax" text-anchor="middle">orders</text>
<text x="795" y="36" text-anchor="middle" font-weight="500">Receives</text>
<text x="795" y="84" class="ax" text-anchor="middle">goods</text>
<text x="1140" y="36" text-anchor="middle" font-weight="500">Records</text>
<text x="1140" y="84" class="ax" text-anchor="middle">the bills</text>
<text x="1485" y="36" text-anchor="middle" font-weight="500">Signs</text>
<text x="1485" y="84" class="ax" text-anchor="middle">payments</text>
<path d="M0 112H1635" stroke="var(--text)" stroke-width="2" />
<path class="gr" d="M0 204H1635" />
<path class="gr" d="M0 296H1635" />
<path class="gr" d="M0 388H1635" />
<text x="0" y="171">Ruby</text>
<text x="0" y="263">Fern</text>
<text x="0" y="355">Otis</text>
<text x="0" y="447">Walt</text>
<g data-at="w1" data-fx="fade"><circle cx="450" cy="434" r="15" fill="var(--text)" /></g>
<g data-at="w2" data-fx="fade"><circle cx="795" cy="434" r="15" fill="var(--text)" /></g>
<g data-at="o1" data-fx="fade"><circle cx="1140" cy="342" r="15" fill="var(--text)" /></g>
<g data-at="o2" data-fx="fade"><circle cx="1485" cy="342" r="15" fill="var(--text)" /></g>
countdown Find two problems
--- @done
# Two people, two problems, and two moves
svg h=490
<text x="450" y="36" text-anchor="middle" font-weight="500">Approves</text>
<text x="450" y="84" class="ax" text-anchor="middle">orders</text>
<text x="795" y="36" text-anchor="middle" font-weight="500">Receives</text>
<text x="795" y="84" class="ax" text-anchor="middle">goods</text>
<text x="1140" y="36" text-anchor="middle" font-weight="500">Records</text>
<text x="1140" y="84" class="ax" text-anchor="middle">the bills</text>
<text x="1485" y="36" text-anchor="middle" font-weight="500">Signs</text>
<text x="1485" y="84" class="ax" text-anchor="middle">payments</text>
<path d="M0 112H1635" stroke="var(--text)" stroke-width="2" />
<path class="gr" d="M0 204H1635" />
<path class="gr" d="M0 296H1635" />
<path class="gr" d="M0 388H1635" />
<path data-at="p1" data-fx="fade" data-hide="1" d="M450 434H795" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" />
<path data-at="p2" data-fx="fade" data-hide="1" d="M1140 342H1485" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" />
<text x="0" y="171">Ruby</text>
<text x="0" y="263">Fern</text>
<text x="0" y="355">Otis</text>
<text x="0" y="447">Walt</text>
<circle cx="450" cy="434" r="15" fill="var(--text)" />
<circle cx="795" cy="434" r="15" fill="var(--text)" />
<circle cx="1140" cy="342" r="15" fill="var(--text)" />
<circle cx="1485" cy="342" r="15" fill="var(--text)" />
<g data-at="f1" data-fx="fade" data-hide="1"><path d="M450 434H795" stroke="#ffffff" stroke-width="60" stroke-linecap="round" /><circle cx="795" cy="434" r="15" fill="var(--text)" /></g>
<g data-at="f2" data-fx="fade" data-hide="1"><path d="M1140 342H1485" stroke="#ffffff" stroke-width="60" stroke-linecap="round" /><circle cx="1140" cy="342" r="15" fill="var(--text)" /></g>
<g data-at="f1" data-fx="fade" data-hide="1"><circle cx="450" cy="434" r="17" fill="#ffffff" /><circle cx="450" cy="434" r="13" fill="none" stroke="var(--ahead)" stroke-width="3" /></g>
<circle data-at="f1+0.3" data-fx="fade" data-hide="1" cx="450" cy="250" r="15" fill="var(--green)" />
<g data-at="f2" data-fx="fade" data-hide="1"><circle cx="1485" cy="342" r="17" fill="#ffffff" /><circle cx="1485" cy="342" r="13" fill="none" stroke="var(--ahead)" stroke-width="3" /></g>
<circle data-at="f2+0.3" data-fx="fade" data-hide="1" cx="1485" cy="158" r="15" fill="var(--green)" />
```

Now you do one. This is the same office, but it's the other side, where Kodiak buys things. [w1] Walt approves the orders, [w2] and receives the goods when they come in. [o1] Otis records the bills, [o2] and signs the payments. There are two problems here. What could go wrong, and which jobs would you move? [stop] Stop the video here, and work it out. [pause 8] [done] Look at Walt. [p1] That's authorization and custody. Walt could order a new outboard motor, sign for it, and take it home. The bill would be real, and Kodiak would pay it. [p2] Otis has recordkeeping, and the cash. Otis could record a bill that doesn't exist, and pay it. [f1] So Fern approves the orders, [f2] and Ruby signs the payments. That's one job each, on this side, too.

## Before you answer (recap)

```screen
# Two questions about any two jobs
recap
- @r1 Could this person take it? | Custody
- @r2 Could this person hide it? | Records, approvals, or the check
- @r3 Yes to both | Give one job to somebody else
- @r4 Nobody else to give it to | The owner looks
```

So when a question gives you somebody with two jobs, ask two things. [r1] Could this person take it? That's custody. [r2] And could this person hide it? That's the records, the approvals, or the reconciliation. [r3] If it's yes to both, one of the jobs has to move. [r4] And if there's nobody to give it to, the owner has to look.

## Your turn again (question)

Here's one from the practice set, and it's turned around. Bear's cashier already handles the checks, and Bear wants to add one more job. Three of the four would be a bad idea, and you want the one that's fine. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The cashier already has custody
[left 36]
table One more job | Hides a theft?
- @k1 Post payments | Yes
- @k2 Write off accounts | Yes
- @k3 Reconcile | Yes
- @k4 Stamp checks | **No**
[right]
answers
- @x1 Posting customer payments... ;; Custody and records
- @x2 Approving the write-off... ;; Custody and authorization
- @x3 Reconciling the monthly... ;; Custody and the check
- @ok Endorsing each check...
```

The cashier has custody, so ask if each new job could hide a theft. [k1] Posting payments? Yes. [x1] That's lapping, the first thing that Fern could do. [k2] Approving write-offs? Yes. [x2] Keep the check, and write off the account. [k3] The bank reconciliation? Yes. [x3] That's the deposit in transit that never arrives. [k4] And stamping each check "For deposit only"? That doesn't record anything, and it doesn't approve anything. [ok] It's just part of taking care of the checks, and it even makes them harder to steal, because a check with that on the back is hard to cash.

## Where to go next (outro)

So the person with too much power isn't always the boss. It's whoever can take it and hide it. [links] The full chapter is free on cpabear.com, along with practice questions on all of this. [next] In the next video, we'll ask the same thing about computers. If one person can write a program and also put it to work, what could go wrong? [date] See you there.
