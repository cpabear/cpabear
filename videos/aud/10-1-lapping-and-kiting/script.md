---
number: 10.1
title: Lapping and kiting: // money that is in two places
subtitle: Two ways to hide what really happened to the cash
bear: piggy
question: MCQ-AUD-00664
links: Auditing Cash and Investments: the chapter, practice questions, and simulations
---

## Fifty thousand too much (hook)

```screen
# Where did the extra $50,000 come from?
stack max=130000 What Bear Co. has
- @real 80000 $80,000 ;; In two accounts
stack max=130000 What its balance sheet says
- @says 80000 $80,000
- @extra (hatch) 50000 $50,000 ;; From where?
```

On December 31, Bear Co. has [real] $80,000. That's all of it, in two bank accounts. [says] But its balance sheet says that it has $130,000. [extra] So there's an extra $50,000. Every check is real, every deposit is real, and nobody put in a dollar. So where did it come from? [title] In this video, you'll see two schemes that hide what's going on with the cash. One covers up money that's gone, and the other one counts money twice. And you'll learn how to catch both of them.

## The hole that moves (lapping)

```screen
# Each customer covers the one before
svg h=540
<g data-at="maple"><text x="0" y="36" font-weight="500">Maple Cafe</text><text class="ax" x="0" y="82">Pays $1,000</text></g>
<g data-at="maple+0.3" data-fx="fade"><bar x="420" y="6" width="500" class="gray" /></g>
<rect data-at="steal+0.4" data-fx="fade" x="414" y="0" width="520" height="90" fill="#ffffff" /><g data-at="steal+0.4" data-fx="fade"><bar x="420" y="6" width="500" class="hatch" /></g>
<text data-at="steal+0.4" data-fx="fade" x="1260" y="36">The clerk keeps it</text>
<rect data-at="otter2" data-fx="fade" x="414" y="0" width="520" height="90" fill="#ffffff" /><g data-at="otter2" data-fx="fade"><bar x="420" y="6" width="500" class="green" /></g>
<text data-at="otter2" data-fx="fade" x="1260" y="82" class="ax">Otter covers it</text>
<g data-at="otter"><text x="0" y="226" font-weight="500">Otter Boats</text><text class="ax" x="0" y="272">Pays $1,200</text></g>
<g data-at="otter+0.3" data-fx="fade"><bar x="420" y="196" width="612" class="gray" /></g>
<rect data-at="otter2+0.4" data-fx="fade" x="526" y="190" width="520" height="90" fill="#ffffff" /><g data-at="otter2+0.4" data-fx="fade"><bar x="532" y="196" width="500" class="hatch" /></g>
<text data-at="otter2+0.4" data-fx="fade" x="1260" y="226">Now $1,000 short</text>
<rect data-at="fern2" data-fx="fade" x="526" y="190" width="520" height="90" fill="#ffffff" /><g data-at="fern2" data-fx="fade"><bar x="532" y="196" width="500" class="green" /></g>
<text data-at="fern2" data-fx="fade" x="1260" y="272" class="ax">Fern covers it</text>
<g data-at="fern"><text x="0" y="416" font-weight="500">Fern Books</text><text class="ax" x="0" y="462">Pays $1,500</text></g>
<g data-at="fern+0.3" data-fx="fade"><bar x="420" y="386" width="762" class="gray" /></g>
<rect data-at="fern2+0.4" data-fx="fade" x="676" y="380" width="520" height="90" fill="#ffffff" /><g data-at="fern2+0.4" data-fx="fade"><bar x="682" y="386" width="500" class="hatch" /></g>
<text data-at="fern2+0.4" data-fx="fade" x="1260" y="416">Now $1,000 short</text>
```

Let's start with the one that covers up a theft. [maple] Maple Cafe owes Bear $1,000, and it mails in a check. [steal] The clerk who opens the mail keeps it. But now the clerk has a problem. Maple paid, and if Bear keeps sending it bills, it's going to call. [otter] A week later, Otter Boats pays $1,200. [otter2] So the clerk puts $1,000 of that on Maple's account. Now Maple's fine, but Otter is short. [fern] Then Fern Books pays $1,500, [fern2] and $1,000 of that goes to Otter. So now it's Fern that's short. Do you see what's going on? The hole never gets filled. It just moves to the next customer. And it usually gets bigger, because once this is working, it's easy to take a little more. It's called lapping.

## Names, dates, amounts (find)

```screen
# The totals agree, and the names do not
[left 50]
doc Deposit slip ;; December 9
- @d1 (hl@n1) Otter Boats | $1,200
- (total) @t1 Total | $1,200
[right]
doc Posted to customers ;; December 9
- @p1 (hl@n2) Maple Cafe | $1,000
- @p2 Otter Boats | 200
- (total) @t2 Total | $1,200
[full]
note @cf Ask the customer, too ;; @cf2 Fern says it owes nothing, and the books say $1,000
```

So how do you catch it? Not with the totals. [d1] [t1] $1,200 went to the bank, [p1] [p2] [t2] and $1,200 was posted to the customers. It adds up. So don't stop there. Look at the names, the dates, and the amounts, one check at a time. [n1] The deposit slip lists each check, and this one came from Otter. [n2] So why did most of it go to Maple? That's what lapping looks like. It's a payment on the wrong customer's account, or one that was posted days after the cash came in. [cf] You can also write to the customers. That's a confirmation. [cf2] Fern will tell you that it doesn't owe anything, and Bear's books say that it still owes $1,000.

## Two jobs, two people (prevent)

```screen
# Do not let one person do both
[left 44]
image mailroom 4:3 ;; A clerk alone at a mail desk, slipping one check into a pocket, with a customer ledger open beside the stack of envelopes
[right]
table  | Who does it
- @j1 Handles the checks | One person
- @j2 Posts the payments | Someone else
note @vac What about a vacation? ;; @vac2 It can expose lapping, but it does not prevent it
```

Finding it is good. Stopping it is better. What did the clerk need to make this work? Two things. [j1] They had to get their hands on the checks, [j2] and they had to be able to change the customers' accounts. Give those jobs to two different people, and it falls apart. You can steal Maple's check, but you can't cover it up. [vac] Some companies also make people take a two-week vacation. Lapping needs somebody there to keep the hole moving, so when they're away, it shows up. [vac2] That's useful, but by then, the money's gone. So it helps you find lapping. It doesn't prevent it.

## The same check, twice (kiting)

```screen
# For three days, the books have it in both banks
svg h=470
<text class="ax" x="330" y="452" text-anchor="middle">Dec 30</text>
<text class="ax" x="560" y="452" text-anchor="middle">Dec 31</text>
<text class="ax" x="790" y="452" text-anchor="middle">Jan 1</text>
<text class="ax" x="1020" y="452" text-anchor="middle">Jan 2</text>
<text class="ax" x="1250" y="452" text-anchor="middle">Jan 3</text>
<text class="ax" x="1480" y="452" text-anchor="middle">Jan 4</text>
<path d="M330 396H1660" stroke="var(--line)" stroke-width="3" />
<path d="M330 386V406" stroke="var(--quiet)" stroke-width="3" />
<path d="M560 386V406" stroke="var(--quiet)" stroke-width="3" />
<path d="M790 386V406" stroke="var(--quiet)" stroke-width="3" />
<path d="M1020 386V406" stroke="var(--quiet)" stroke-width="3" />
<path d="M1250 386V406" stroke="var(--quiet)" stroke-width="3" />
<path d="M1480 386V406" stroke="var(--quiet)" stroke-width="3" />
<g data-at="acct"><text x="0" y="134" font-weight="500">Bank A</text><text x="0" y="284" font-weight="500">Bank B</text></g>
<g data-at="acct+0.3" data-fx="fade"><bar x="330" y="84" width="920" class="gray" /></g>
<g data-at="into" data-fx="fade"><bar x="560" y="234" width="1100" class="gray" /></g>
<rect data-at="both" data-fx="fade" x="556" y="80" width="698" height="90" fill="#ffffff" /><g data-at="both" data-fx="fade"><bar x="560" y="84" width="690" class="green" /></g>
<rect data-at="both" data-fx="fade" x="556" y="230" width="698" height="90" fill="#ffffff" /><g data-at="both" data-fx="fade"><bar x="560" y="234" width="690" class="green" /></g>
<g data-at="ye" data-fx="fade"><path d="M675 58V396" stroke="var(--text)" stroke-width="5" /><text x="675" y="36" text-anchor="middle" font-weight="500">Year-end</text></g>
--- @tab
# The same $50,000 is counted twice
table December 31 | Bank A | Bank B | Total
- @r What Bear has | $30,000 | $50,000 | $80,000
- @b On the books | $80,000 | $50,000 | @b2 [g:$130,000]
```

Now, back to that extra $50,000. [acct] Bear has two bank accounts. On December 31, somebody writes a check for $50,000 from Bank A, and deposits it in Bank B. A check takes a few days to clear, and that's called the float. [into] They record the deposit in Bank B right away, on December 31. But they don't record the check coming out of Bank A until January 3. [both] So for three days, the same $50,000 is in both banks, at least on the books. [ye] And the year ends right there. [tab] [r] Take the check out of Bank A, and Bear has $30,000 in one bank, and $50,000 in the other. [b] But the books haven't taken anything out of Bank A, [b2] so they say $130,000. That's kiting. Maybe somebody wants the company to look like it has more cash. Or maybe there's a hole in one account, and this covers it on the day that you look.

## Line up the dates (schedule)

```screen
# Did both sides land in the same year?
table Out of one bank | Into the other | Year-end cash
- @s1 December 30 | December 30 | @s1b Right
- @s2 January 3 | December 31 | @s2b Too high, counted twice
- @s3 December 31 | January 2 | @s3b Too low, counted nowhere
note @bk These are the dates in the books ;; A bank date in January is normal, because checks take time to clear
```

To catch it, make a bank transfer schedule. List every transfer between the company's own accounts, a few days before year-end and a few days after. For each one, write down when it left one bank, and when it got to the other. [bk] Use the dates in the books. The bank's own dates will often be in January, and that's just the float. Then ask if both sides are in the same year. [s1] Out on the 30th, in on the 30th. [s1b] That's fine. [s2] Out on January 3, but in on December 31. [s2b] It got there before it left, so it's counted twice. That's kiting. [s3] And if it goes out in December, but doesn't get there until January, [s3b] then on December 31, it isn't anywhere. Cash is too low. That's a cutoff error, and you'd ask Bear to fix it, but it isn't kiting.

## Four transfers (try)

```screen
# Which ones are wrong, and which way?
[left 64]
table tight Amount | Recorded out | Recorded in
- @q1 $20,000 | December 30 | December 30
- @q2 15,000 | January 2 | December 31
- @q3 9,000 | December 31 | January 2
- @q4 12,000 | January 2 | January 2
[right]
countdown Four transfers
--- @done
# Two of them are on both sides of the line
table Amount | Out | In | Year-end cash
- @a1 $20,000 | December | December | @b1 Right
- @a2 15,000 | January | December | @b2 $15,000 too high
- @a3 9,000 | December | January | @b3 $9,000 too low
- @a4 12,000 | January | January | @b4 Right
note @net Altogether, cash is $6,000 too high
```

Your turn. Here are four more transfers from Bear's books. [q1] [q2] [q3] [q4] For each one, is cash right at year-end? And if it isn't, is it too high, or too low? [stop] Stop the video here, and work it out. [pause 8] [done] [a1] The first one is all in December, [b1] so it's fine. [a2] The second one got there before it left. [b2] It's in both banks, so cash is $15,000 too high. [a3] The third one left in December, and didn't get there until January. [b3] It's in neither bank, so cash is $9,000 too low. [a4] And the last one hadn't happened yet on December 31. [b4] Both sides are in January, so it's fine. [net] Put them together, and cash is $6,000 too high. But don't stop at the $6,000. You've got two mistakes to fix, and one of them could be on purpose.

## Two schemes, side by side (recap)

```screen
# One hides a hole, and one counts twice
table  | Lapping | Kiting
- @r1 What moves | @r1a A shortage, between customers | @r1b A check, between banks
- @r2 What is wrong | @r2a Receivables | @r2b Cash
- @r3 How you find it | @r3a Names, dates, and amounts | @r3b A bank transfer schedule
```

So here they are together. [r1] [r1a] In lapping, a shortage moves from one customer to the next. [r1b] In kiting, a check moves from one bank to another. [r2] [r2a] Lapping leaves some customer's balance too high. [r2b] Kiting leaves cash too high. [r3] [r3a] To find lapping, compare the names, dates, and amounts. [r3b] To find kiting, line up the dates on a transfer schedule.

## One from the book (question)

Here's one from the book, about a clerk at Grizzly who does quite a few jobs. Watch for one word in the question. It says prevent. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Take one of the two jobs away
[left 46]
table At Grizzly | Now | After
- @a Checks | Clerk | Clerk
- @b Posting | Clerk | @c [g:Someone else]
[right]
answers
- @ok Having another employee post... ;; No access, no cover-up
- @x1 Requiring the clerk to deposit... ;; The clerk still controls both
- @x2 Having the clerk also prepare... ;; One more job, not one fewer
- @x3 Requiring the clerk to take... ;; Finds it, does not prevent it
```

Remember what lapping needs. [a] The clerk handles the checks, [b] and the clerk posts the payments. [c] [ok] So have somebody else post them. Then a stolen check stays on the customer's account, and there's no way to hide it. [x1] Depositing everything the same day sounds strict. But the clerk is the one who lists the checks and makes the deposit, so who'd notice if one was missing? [x2] Giving the clerk the bank reconciliation makes it worse, because that's one more job that somebody else should do. And it wouldn't show up there, anyway. The lapped checks do get deposited. [x3] And the vacation is the tempting one. It can bring lapping to light, but only after it's happened, and the question asks how to prevent it.

## Where to go next (outro)

So that's where Bear's $50,000 came from. It was one check, in two banks, on the last day of the year. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, you'll do this for real, with a bank reconciliation that adds up perfectly, and four transfers. [date] See you there.
