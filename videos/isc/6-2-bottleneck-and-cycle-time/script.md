---
number: 6.2
title: Find the step that // holds up the rest
subtitle: Where the time goes, and where help would count
bear: hourglass
question: MCQ-ISC-00299
---

## Two new people, three jobs (hook)

```screen
# Everybody is busy, and Grizzly can hire two
[left 46]
table One invoice | Time
- @d5 From start to finish | 5 days
- @m12 Real work | 12 minutes
[right]
image @img team 1:1 w=430
```

At Grizzly Inc., every invoice goes through three groups of people. One types it in, one matches it to the order, and one approves it. [img] All three are busy, all three want help, and Grizzly has the money to hire two people. Who gets them? And there's something strange here. [d5] It takes five working days for an invoice to get through. [m12] But if you add up all the work that anybody does on it, it's 12 minutes. So where does the rest of the week go? [title] In this video, you'll learn how to find the step that holds up the rest, how to measure the waiting, and which steps you should never cut.

## The lowest one wins (cap)

```screen
# The slowest step sets the pace
svg h=620
<trail y="488" stops="c1 330, c2 840, c3 1350" />
<g data-at="neck" data-fx="fade" data-hide="1"><path d="M1288 543H1412" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" /></g>
<g data-at="c1" data-fx="fade"><column x="215" y="80" width="230" height="360" class="gray" /><text x="330" y="58" text-anchor="middle" font-weight="500">120</text><text x="330" y="556" text-anchor="middle">Type</text><text x="330" y="602" text-anchor="middle" class="ax">8 people</text></g>
<g data-at="c2" data-fx="fade"><column x="725" y="170" width="230" height="270" class="gray" /><text x="840" y="148" text-anchor="middle" font-weight="500">90</text><text x="840" y="556" text-anchor="middle">Match</text><text x="840" y="602" text-anchor="middle" class="ax">6 people</text></g>
<g data-at="c3" data-fx="fade"><column x="1235" y="260" width="230" height="180" class="gray" /><text x="1350" y="238" text-anchor="middle" font-weight="500">60</text><text x="1350" y="556" text-anchor="middle">Approve</text><text x="1350" y="602" text-anchor="middle" class="ax">4 people</text></g>
<g data-at="low" data-fx="fade" data-hide="1"><column x="215" y="260" width="230" height="180" class="green" /><column x="725" y="260" width="230" height="180" class="green" /><column x="1235" y="260" width="230" height="180" class="green" /><path d="M170 260H1510" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
```

In the last video, we drew a process like this one. Now let's put numbers on it. Everybody at Grizzly takes 4 minutes for each invoice, so one person can do 15 an hour. [c1] Eight people type, so typing can handle 120 an hour. That's called its capacity. [c2] Six people match, so that's 90. [c3] And four people approve, so that's 60. So how many can Grizzly get through in an hour? It isn't 120, and it isn't the average. [low] It's 60. It doesn't matter how fast the first two are. Every invoice still has to get through the last one. [neck] That step's called the bottleneck. On a flowchart, it's often easy to spot: a lot of arrows run into one box, or work sits there until somebody does a whole batch.

## Help in the wrong place (wrong)

```screen
# Help at the wrong desk only makes a longer line
svg h=390
<g data-at="p1" data-fx="fade"><text x="0" y="40" font-weight="500">As it is</text><text x="360" y="40" class="ax">Matching at 90 an hour</text></g>
<g data-at="p1b" data-fx="fade"><icon name="file-text" x="28" y="78" size="46" /><icon name="file-text" x="86" y="78" size="46" /><icon name="file-text" x="144" y="78" size="46" /><icon name="file-text" x="202" y="78" size="46" /><icon name="file-text" x="260" y="78" size="46" /><icon name="file-text" x="318" y="78" size="46" /><icon name="file-text" x="376" y="78" size="46" /><icon name="file-text" x="434" y="78" size="46" /><icon name="file-text" x="492" y="78" size="46" /><icon name="file-text" x="550" y="78" size="46" /><icon name="file-text" x="608" y="78" size="46" /><icon name="file-text" x="666" y="78" size="46" /><text x="1680" y="40" text-anchor="end" font-weight="500">120 waiting</text></g>
<g data-at="p2" data-fx="fade"><text x="0" y="290" font-weight="500">Matching gets help</text><text x="360" y="290" class="ax">Now 120 an hour</text></g>
<g data-at="p2b" data-fx="fade"><icon name="file-text" x="28" y="328" size="46" /><icon name="file-text" x="86" y="328" size="46" /><icon name="file-text" x="144" y="328" size="46" /><icon name="file-text" x="202" y="328" size="46" /><icon name="file-text" x="260" y="328" size="46" /><icon name="file-text" x="318" y="328" size="46" /><icon name="file-text" x="376" y="328" size="46" /><icon name="file-text" x="434" y="328" size="46" /><icon name="file-text" x="492" y="328" size="46" /><icon name="file-text" x="550" y="328" size="46" /><icon name="file-text" x="608" y="328" size="46" /><icon name="file-text" x="666" y="328" size="46" /><icon name="file-text" x="724" y="328" size="46" /><icon name="file-text" x="782" y="328" size="46" /><icon name="file-text" x="840" y="328" size="46" /><icon name="file-text" x="898" y="328" size="46" /><icon name="file-text" x="956" y="328" size="46" /><icon name="file-text" x="1014" y="328" size="46" /><icon name="file-text" x="1072" y="328" size="46" /><icon name="file-text" x="1130" y="328" size="46" /><icon name="file-text" x="1188" y="328" size="46" /><icon name="file-text" x="1246" y="328" size="46" /><icon name="file-text" x="1304" y="328" size="46" /><icon name="file-text" x="1362" y="328" size="46" /><text x="1680" y="290" text-anchor="end" font-weight="500">240 waiting</text></g>
note @same Approved by noon ;; ==@bot! 240, either way==
```

So say that Grizzly gives both of the new people to matching. Matching has a lot to do, and it sounds fair. What happens? Take one busy morning, four hours long. [p1] Before, matching finished 90 an hour, and approval finished 60. [p1b] So by noon, 120 invoices were waiting to be approved. Each one of these is ten. [p2] Now matching does 120 an hour. [p2b] And by noon, 240 are waiting. The line for approval got twice as long. [same] And how many got approved? 240, the same as before. Grizzly paid for two people, and all it bought was a bigger pile in front of approval. You'll see that on the exam. [bot] Adding people anywhere except the bottleneck doesn't get more work out.

## Help in the right place (right)

```screen
# Fix one bottleneck, and the next one takes over
svg h=620
<trail y="488" stops="start+0.1 330, start+0.1 840, start+0.1 1350" />
<g data-at="neck2" data-fx="fade" data-hide="1"><path d="M788 543H892" stroke="var(--marker)" stroke-width="54" stroke-linecap="round" /></g>
<g><column x="215" y="80" width="230" height="360" class="gray" /><text x="330" y="58" text-anchor="middle" font-weight="500">120</text><text x="330" y="556" text-anchor="middle">Type</text><text x="330" y="602" text-anchor="middle" class="ax">8 people</text></g>
<g><column x="725" y="170" width="230" height="270" class="gray" /><text x="840" y="148" text-anchor="middle" font-weight="500">90</text><text x="840" y="556" text-anchor="middle">Match</text><text x="840" y="602" text-anchor="middle" class="ax">6 people</text></g>
<g><column x="1235" y="260" width="230" height="180" class="gray" /><text x="1350" y="556" text-anchor="middle">Approve</text><text x="1350" y="602" text-anchor="middle" class="ax">6 people</text></g>
<g data-at="add" data-fx="fade" data-hide="1"><column x="1235" y="170" width="230" height="90" class="gray" /><text x="1350" y="148" text-anchor="middle" font-weight="500">90</text></g>
<g data-at="up" data-fx="fade" data-hide="1"><column x="215" y="170" width="230" height="270" class="green" /><column x="725" y="170" width="230" height="270" class="green" /><column x="1235" y="170" width="230" height="270" class="green" /><path d="M170 170H1510" stroke="var(--green)" stroke-width="4" stroke-dasharray="14 12" /></g>
```

So the help goes to approval. [add] With six people there, that step can handle 90 an hour. [up] And now Grizzly gets through 90. That's half again as many, for the same two people. So what if it hires two more, and puts them on approval too? Approval could handle 120. How many get through now? [pause 1.5] [neck2] Still 90, because matching can only do 90. You fixed one bottleneck, and the next slowest step took over. So you don't just ask where it's stuck today. You ask how far you'd get before it's stuck somewhere else.

## One for you (try)

```screen
# Koala Inc. ships orders in four steps
[left 56]
table Step | Orders an hour
- @k1 Enter the order | 50
- @k2 Check credit | 20
- @k3 Pick the goods | 35
- @k4 Ship them | 45
[right]
countdown How many an hour, now and with help?
image tracker 1:1 w=280
--- @done
# Twice the credit checks, but not twice the orders
[left 68]
table Step | Now | With help
- Enter the order | 50 | 50
- @a1 Check credit | 20 | @a2 40
- @a3 Pick the goods | 35 | 35
- Ship them | 45 | 45
- (total) @a1+0.8 The whole process | 20 | @a4 35
[right]
image three-folders 1:1 w=340
```

Here's one for you. Koala Inc. ships orders in four steps. [k1] It can enter 50 an hour, [k2] check the credit on 20, [k3] pick the goods for 35, [k4] and ship 45. How many orders can it get out in an hour? And if it doubles the people who check credit, how many then? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] Today, it's 20. Checking credit is the bottleneck. [a2] Double that, and credit can handle 40. [a3] But picking can still only do 35. [a4] So the whole process goes from 20 to 35, not to 40.

## Five days, 12 minutes (cycle)

```screen
# Almost all of the five days is waiting
svg h=310
<g data-at="wk" data-fx="fade"><rect x="0" y="70" width="320" height="120" fill="var(--building)" /><text x="0" y="44" class="ax">Day 1</text><rect x="340" y="70" width="320" height="120" fill="var(--building)" /><text x="340" y="44" class="ax">Day 2</text><rect x="680" y="70" width="320" height="120" fill="var(--building)" /><text x="680" y="44" class="ax">Day 3</text><rect x="1020" y="70" width="320" height="120" fill="var(--building)" /><text x="1020" y="44" class="ax">Day 4</text><rect x="1360" y="70" width="320" height="120" fill="var(--building)" /><text x="1360" y="44" class="ax">Day 5</text></g>
<g data-at="w1" data-fx="fade"><rect x="40.0" y="60" width="3.0" height="140" fill="var(--green)" /><text x="41.5" y="256">Typed</text><text x="41.5" y="302" class="ax">4 minutes</text></g>
<g data-at="w2" data-fx="fade"><rect x="820.0" y="60" width="3.0" height="140" fill="var(--green)" /><text x="821.5" y="256" text-anchor="middle">Matched</text><text x="821.5" y="302" text-anchor="middle" class="ax">4 minutes</text></g>
<g data-at="w3" data-fx="fade"><rect x="1677" y="60" width="3.0" height="140" fill="var(--green)" /><text x="1680" y="256" text-anchor="end">Approved</text><text x="1680" y="302" text-anchor="end" class="ax">4 minutes</text></g>
table Cycle time | <Touch time | <Cycle time efficiency
- @t1 2,400 minutes | @t2 12 minutes | @e1 12 ÷ 2,400 = **0.5%**
```

Now, the other question. Why does one invoice take a week? [wk] Here are its five days, eight hours each, drawn to scale. [w1] Somebody typed it in. That took 4 minutes. [w2] Two days later, somebody matched it. That's 4 more. [w3] And at the end of the last day, somebody approved it, and that took 4. You can hardly see them. Everything in gray is waiting. [t1] The whole thing, from start to finish, is the cycle time, and it's 2,400 minutes. [t2] The part where somebody's working on it is the touch time, and that's 12. [e1] Divide one by the other, and you get half of 1 percent. That's called cycle time efficiency, and in office work it's often tiny.

## Faster work, or less waiting? (faster)

```screen
# Work faster, or wait less?
[left 66]
stack max=2400 Today
- @b1 gray 2400 2,400 minutes
stack @b2 max=2400 Everybody works twice as fast
- @b2+0.4 gray 2394 2,394 minutes
stack @b3 max=2400 The invoice waits two days less
- @b3+0.4 green 1440 1,440 minutes, ==@b4! three days==
[right]
image plan 1:1 w=370
```

So what would you change? [b1] Here's the week as it is. [b2] Say that everybody learns to work twice as fast. The 12 minutes become 6, and the week gets shorter by 6 minutes. Nobody would notice. [b3] Now leave the work alone, and take out two days of waiting. Maybe the approvers can do it on a phone, and don't have to get back to a desk first. That's 1,440 minutes, [b4] or three days. So when you read a process, don't just look at the boxes. Look at what happens between them.

## Which steps can you cut? (value)

```screen
# Who is each step for?
svg h=600
<g data-at="kv" data-fx="fade"><text x="0" y="82" font-weight="500">Value-adding</text><text x="0" y="130" class="ax">What it's all for</text></g>
<g data-at="kb" data-fx="fade"><text x="0" y="286" font-weight="500">Business value-adding</text><text x="0" y="334" class="ax">Grizzly needs it</text></g>
<g data-at="kn" data-fx="fade"><text x="0" y="490" font-weight="500">Non-value-adding</text><text x="0" y="538" class="ax">Nobody needs it</text></g>
<path class="gr" d="M0 198H1680" /><path class="gr" d="M0 402H1680" />
<g data-at="s1" data-fx="fade"><icon name="keyboard" x="640" y="434" size="72" /><text x="640" y="556" text-anchor="middle">Type</text></g>
<g data-at="s2" data-fx="fade"><icon name="hourglass" x="828" y="434" size="72" /><text x="828" y="556" text-anchor="middle">Wait</text></g>
<g data-at="s3" data-fx="fade"><icon name="scale" x="1016" y="230" size="72" /><text x="1016" y="352" text-anchor="middle">Match</text></g>
<g data-at="s2" data-fx="fade"><icon name="hourglass" x="1204" y="434" size="72" /><text x="1204" y="556" text-anchor="middle">Wait</text></g>
<g data-at="s4" data-fx="fade"><icon name="stamp" x="1392" y="230" size="72" /><text x="1392" y="352" text-anchor="middle">Approve</text></g>
<g data-at="s5" data-fx="fade"><icon name="banknote" x="1580" y="26" size="72" /><text x="1580" y="148" text-anchor="middle">Pay</text></g>
--- @act
# Don't cut a control because the customer can't see it
[left 68]
table  | <What you do with it
- @v1 Value-adding | <Keep it, and make it faster
- (hl@v2h) @v2 Business value-adding | <Keep it, and make it cheaper
- @v3 Non-value-adding | <Get rid of it
note @trap Automate the match ;; And keep the approval, in the system
[right]
image sql-table-join 1:1 w=370
```

And what about the steps themselves? Could you just drop some? To decide, ask who each one is for: the customer of the process, the business, or nobody. [s1] Somebody types the invoice in. But the vendor already sent that data in a file. It has to be recorded, but nobody needs it typed again. [s2] Then it waits, twice. Nobody needs that either. [kn] Those are non-value-adding. [s3] The match is different. The vendor doesn't care about it, but Grizzly does, because it stops Grizzly from paying for goods that never came. [s4] It's the same with the approval. [kb] Those are called business value-adding. They don't do anything for the customer, but the business needs them to stay in control. [s5] And paying the right vendor the right amount, on time, is what the whole process is for. [kv] That's value-adding, the kind of work that the customer would pay for.

[act] So [v3] you get rid of the ones that nobody needs. [v1] You keep the ones it's all for, and make them faster. [v2] And the ones in the middle? [v2h] This is where people go wrong. A control takes time, and the customer never sees it, so it looks like waste. [trap] If you cut the match, you save a few minutes, and take on a big risk. So let the system do it, and make it cheaper. But keep it.

## What to remember (recap)

```screen
# Before you hire anybody
[left 66]
recap
- @r1 How much gets through? | Only what the slowest step can do
- @r2 Where does help count? | At the bottleneck, and nowhere else
- @r3 And after that? | The next slowest step takes over
- @r4 Why does it take so long? | Look for waiting, not for slow work
- @r5 What can you cut? | Waste, but not a control
[right]
image data-center 1:1 w=360
```

So before Grizzly hires anybody, here's what to ask. [r1] How much gets through? Only what the slowest step can handle. [r2] Where does help count? At the bottleneck. [r3] And after you fix it, find the next one. [r4] Why does it take so long? It's nearly always the waiting. [r5] And what can you cut? The waste. Never a control, just because it looks slow.

## One from the book (question)

This one's from the chapter. Panda Industries pays its employees back for what they spend, and you get four steps from that process. For each one, ask who it's for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Who is each step for?
[left 42]
table The step | <Who it's for
- @k1 Wait in a tray | <Nobody
- @k2 Copy receipts | <Nobody
- @k3 Pay the employee | <The employee
- @k4 Approve the report | <Panda
[right]
answers
- @x1 Reports wait in a tray... ;; Non-value-adding
- @x2 An assistant photocopies every receipt... ;; Non-value-adding
- @x3 The employee receives the reimbursement... ;; Value-adding
- @ok The manager approves each report against the travel policy
```

[k1] Reports sit in a tray for the weekly batch. Who's that for? Nobody. [x1] It's non-value-adding, so it should go. [k2] Somebody copies every receipt, and then files the original too. Nobody needs the copy, [x2] so that's waste as well. [k3] The employee gets the money. That's what the whole process is for, [x3] so it's value-adding, not business value-adding. That's the choice that catches people. [k4] And the manager checks the report against the travel policy. The employee wouldn't miss that at all, but Panda needs it. [ok] So the approval is business value-adding, and you keep it.

## Where to go next (outro)

So the new people go to approval, and the next thing to fix is the waiting. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you read a drawing of a whole process. [next] Now, back at Polar, the manual says that every invoice gets matched. In the next video, we'll sit down beside a clerk, and see what really happens. [date] See you there.
