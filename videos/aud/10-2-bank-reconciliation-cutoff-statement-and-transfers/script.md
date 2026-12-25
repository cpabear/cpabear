---
number: 10.2
title: Simulation: // a bank reconciliation // and four transfers
subtitle: The arithmetic is perfect. The balance is not.
bear: calculator
strip: The evidence | The transfers | The entries | The real balance
links: This simulation, more like it, and the chapter
---

## It adds up (hook)

```screen
# Every number here adds up
[left 56]
doc Bank reconciliation, December 31 ;; Kirkwhistle, operating account
- @bank Balance per bank | $214,560
- @dep Deposits in transit | 40,750
- @chk Outstanding checks | (58,725)
- (total) @book Balance per books | $196,585
[right]
note @ok The arithmetic ;; Correct
note @bad The balance ;; Wrong
```

Kirkwhistle makes toys, and this is its bank reconciliation. [bank] The balance per bank agrees with the bank. [dep] Add the deposits in transit, [chk] take off the outstanding checks, [book] and you get the balance in the books, to the dollar. [ok] The arithmetic is perfect. [bad] And Kirkwhistle did not have that much cash. [title] In this simulation, you'll find out which lines are wrong, fix them, and work out how much was really there.

## What is on the screen (view)

```screen
# Four exhibits, and four parts
[left 68]
shot exam-view.png
- @exh (until@open) box 38,400,1912,208 ;; 1 beside
- @open (until@cells) box 2010,231,936,1308
- @cells box 844,1116,1000,408
[right]
list numbers
- @exh Four exhibits ;; One is from the bank itself
- @open The cutoff statement ;; January 1 to 12
- @cells Answer cells ;; Six in part 1
[full]
small Practice exam view. Not affiliated with or endorsed by the AICPA, NASBA, or Prometric.
```

Here it is, in our practice exam view. The link is below the video. [exh] There are four exhibits: the client's reconciliation, a cutoff bank statement, a schedule of transfers between bank accounts, and a page of notes. [open] The cutoff statement is the bank's own list of what happened in the first 12 days of January. [cells] Part 1 asks what the evidence shows about six items. After that come the transfers, three entries, and one last number.

## Who made it? (plan)

```screen
# Start with the paper the client never touched
table | Reconciliation | Cutoff statement
- @who Made by | The bookkeeper | The bank
- @sent Reached us from | The client | The bank
- @alter Could the client change it? | Yes | No
text @ways Check in both directions: list to bank, and then **bank to list**
```

Before you answer anything, ask who made each exhibit. [who] The bookkeeper made the reconciliation. The bank made the cutoff statement, [sent] and sent it straight to us. [alter] So nobody at Kirkwhistle could change it, and that's why it's the one to trust. Then check the two against each other, [ways] in both directions. Take each item on the client's list, and look for it at the bank. Then take each item at the bank, and look for it on the client's list. Most people only do the first half.

## Your turn first (try)

```screen
# Try it before we work it
[left 58]
list numbers
- @go Open the simulation linked below the video
- @time Give yourself about 18 minutes
- @no Finish all four parts before you open **Show Correct Answer**
[right]
countdown Come back when you're done
```

Try it yourself first. [go] Open the simulation from the link below. [time] Give it about 18 minutes, [no] and finish all four parts before you look at the answers. [stop] Stop the video here, and come back when you're done. [pause 8]

## Two deposits (deposits)

```screen
strip 1
# When did the money really arrive?
timeline 0..8 pad=170
- @rec 0 December 31 ;; Both recorded
- @one span gray 0..2 Deposit A
- @acr 2 January 2 ;; Bank has A
- @two span green row=2 0..8 Deposit B, $22,400
- @dated 6 January 6 ;; Date on B's check
- @came 8 January 8 ;; B arrives
[left]
note Deposit A ;; @fine No correction
[right]
note Deposit B ;; @wrong Cash too high, receivables too low
```

Part 1 begins with two deposits. [rec] The bookkeeper recorded both on December 31, and called both of them deposits in transit. [one] Take deposit A. The mailroom has those checks on its list for December 31, [acr] and the bank had the money on January 2. [fine] That's a normal deposit in transit, so there's nothing to correct. [two] Now deposit B, for $22,400. The bank didn't get it until January 9. That's slow, so look at the notes. [dated] The customer's check is dated January 6. [came] It got to Kirkwhistle on January 8. So how did it get into December? Somebody put it there. [wrong] On December 31, that customer still owed the money. So cash is overstated, and accounts receivable is understated.

## Match the checks (checks)

```screen
strip 1
# Now match the checks, in both directions
svg h=544
<rect data-at="own" data-fx="fade" x="0" y="0" width="640" height="534" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="bank" data-fx="fade" x="1040" y="0" width="640" height="534" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<rect data-at="omit" data-fx="sweep" x="1071" y="279.4" width="84.8" height="14.8" fill="var(--marker)" />
<rect data-at="omit" data-fx="sweep" x="1553.8" y="279.4" width="95.3" height="14.8" fill="var(--marker)" />
<rect data-at="omitb" data-fx="sweep" x="1071" y="477.4" width="84.8" height="14.8" fill="var(--marker)" />
<rect data-at="omitb" data-fx="sweep" x="1535.1" y="477.4" width="113.9" height="14.8" fill="var(--marker)" />
<g style="font-family:'Source Serif 4',serif">
<g data-at="own" data-fx="fade"><text x="36" y="66" font-weight="600">Outstanding checks, by the client</text><path class="gr" d="M36 96H604" />
<text x="36" y="160">4987</text><text x="604" y="160" text-anchor="end">$1,275</text>
<text x="36" y="226">5098</text><text x="604" y="226" text-anchor="end">6,830</text>
<text x="36" y="358">5105</text><text x="604" y="358" text-anchor="end">11,920</text>
<text x="36" y="424">5110 to 5113</text><text x="604" y="424" text-anchor="end">38,700</text>
</g>
<g data-at="bank" data-fx="fade"><text x="1076" y="66" font-weight="600">December checks the bank paid</text><path class="gr" d="M1076 96H1644" />
<text x="1076" y="226">5098</text><text x="1644" y="226" text-anchor="end">$6,830</text>
<text x="1076" y="292">5102</text><text x="1644" y="292" text-anchor="end">9,640</text>
<text x="1076" y="358">5105</text><text x="1644" y="358" text-anchor="end">11,920</text>
<text x="1076" y="490">5116</text><text x="1644" y="490" text-anchor="end">15,000</text>
</g>
</g>
<path data-at="both" data-fx="fade" d="M664 213H1016M996 199L1016 213L996 227" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<path data-at="both" data-fx="fade" d="M664 345H1016M996 331L1016 345L996 359" fill="none" stroke="var(--text)" stroke-width="4" stroke-linejoin="round" />
<g data-at="safe" data-fx="fade"><path d="M664 411H956" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="safe+0.6" data-fx="fade"><circle cx="992" cy="411" r="24" fill="var(--quiet)" /><path d="M983 402L1001 420M1001 402L983 420" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="old" data-fx="fade"><path d="M664 147H956" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="old+0.6" data-fx="fade"><circle cx="992" cy="147" r="24" fill="var(--quiet)" /><path d="M983 138L1001 156M1001 138L983 156" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="omit" data-fx="fade"><path d="M724 279H1016" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="omit+0.6" data-fx="fade"><circle cx="688" cy="279" r="24" fill="var(--quiet)" /><path d="M679 270L697 288M697 270L679 288" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
<g data-at="omitb" data-fx="fade"><path d="M724 477H1016" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-dasharray="14 10" /></g><g data-at="omitb+0.6" data-fx="fade"><circle cx="688" cy="477" r="24" fill="var(--quiet)" /><path d="M679 468L697 486M697 468L679 486" stroke="#ffffff" stroke-width="5" stroke-linecap="round" /></g>
```

Next, the checks. [own] Here's the client's list of outstanding checks. [bank] And here are the checks dated in December that the bank paid in January. Go from left to right first. [both] Checks {5098|fifty ninety-eight} and {5105|fifty-one oh five} were dated in December, and they cleared a few days into January, for the right amounts. They're fine. [safe] But the four checks from {5110|fifty-one ten} to {5113|fifty-one thirteen} hadn't cleared by January 12, [old] and neither had check {4987|forty-nine eighty-seven}. Hold on to those. Now go back the other way. [omit] The bank paid check {5102|fifty-one oh two}, dated December 27, and it isn't on the client's list. [omitb] Neither is check {5116|fifty-one sixteen}, and we'll need that one in part 2. If you only checked the client's list, you'd never see those two.

## Checks in a safe (held)

```screen
strip 1
# At year-end, these checks were still in a safe
[left 44]
image safe 4:3 ;; A treasurer putting a stack of signed checks into an office safe
[right]
table tight Four checks, $38,700
- @w Written | December 30
- @s Reached the vendors | January 19 to 21
- @e Cash | Understated
- @p Accounts payable | Understated
```

So what happened to those four checks? The notes tell you. [w] They were written and recorded on December 30, and then the treasurer locked them in a safe. [s] The vendors got them three weeks later. Is that a payment? No. On December 31, Kirkwhistle still had the cash, and it still owed the bills. [e] So cash is understated, [p] and so is accounts payable. Why would anyone do that? The notes say that it was to conserve cash. But when a company pays down its payables on paper, its current ratio can look better, too, so an auditor asks. And check {4987|forty-nine eighty-seven} is from June. Nobody knows why it hasn't been cashed, and nothing in the exhibits tells you. So don't guess. The answer is that it's not explained yet.

## The check that isn't there (missing)

```screen
strip 1
# Put the missing check back, and it stops adding up
table | As the client did it | With check 5102
- @b Balance per bank | $214,560 | $214,560
- @d Deposits in transit | 40,750 | 40,750
- @c Outstanding checks | (58,725) | @c2 (68,365)
- (total) @t What the bank side says | @t1 $196,585 | @t2 $186,945
- @k What the books say | 196,585 | @k2 196,585
strip done 1 @gone Check 5102 left out
```

Now the big one. Check {5102|fifty-one oh two}, for $9,640, was recorded in December, and it cleared in January. So on December 31 it was outstanding, and it belongs on the list. Let's put it back. [b] Same bank balance, [d] same deposits. [c] But the outstanding checks go up, [c2] by $9,640. [t] And now the bank side [t1] isn't $196,585 anymore. [t2] It's $186,945. [k] The books haven't moved, [k2] so the two don't agree. [gone] Do you see what the missing check was doing? It was covering a hole. That's a classic way to hide a shortage. And look at who had the chance. The bookkeeper opens the bank statements, records the cash, and prepares the reconciliation, and nobody reviews it. We don't know yet that anybody stole anything. But this is the item you go and ask about first.

## Four transfers (transfers)

```screen
strip 2
# Which side of year-end did the books put it on?
svg h=440
<g data-at="rule" data-fx="fade"><text x="880" y="36" text-anchor="middle" font-weight="600">December</text><text x="1230" y="36" text-anchor="middle" font-weight="600">January</text><path d="M1060 0V430" stroke="var(--text)" stroke-width="3" stroke-dasharray="3 9" stroke-linecap="round" /></g>
<text x="1680" y="36" text-anchor="end" font-weight="600">Total cash</text><path class="gr" d="M0 66H1680" />
<g data-at="t1" data-fx="fade"><text x="0" y="130" class="ax">1</text><text x="50" y="130">Operating to savings, $20,000</text></g>
<g data-at="o1" data-fx="fade"><circle cx="770" cy="117" r="14" fill="var(--quiet)" /><text x="798" y="130">Out</text></g>
<g data-at="i1" data-fx="fade"><circle cx="920" cy="117" r="14" fill="var(--green)" /><text x="948" y="130">In</text></g>
<g data-at="r1" data-fx="fade"><text x="1680" y="130" text-anchor="end" font-weight="600">$0</text></g>
<g data-at="t2" data-fx="fade"><text x="0" y="222" class="ax">2</text><text x="50" y="222">Savings to payroll, $8,000</text></g>
<g data-at="o2" data-fx="fade"><circle cx="770" cy="209" r="14" fill="var(--quiet)" /><text x="798" y="222">Out</text></g>
<g data-at="i2" data-fx="fade"><circle cx="1200" cy="209" r="14" fill="var(--green)" /><text x="1228" y="222">In</text></g>
<g data-at="r2" data-fx="fade"><text x="1680" y="222" text-anchor="end" font-weight="600">-$8,000</text></g>
<g data-at="t3" data-fx="fade"><text x="0" y="314" class="ax">3</text><text x="50" y="314">Payroll to savings, $5,500</text></g>
<g data-at="o3" data-fx="fade"><circle cx="770" cy="301" r="14" fill="var(--quiet)" /><text x="798" y="314">Out</text></g>
<g data-at="i3" data-fx="fade"><circle cx="920" cy="301" r="14" fill="var(--green)" /><text x="948" y="314">In</text></g>
<g data-at="r3" data-fx="fade"><text x="1680" y="314" text-anchor="end" font-weight="600">$0</text></g>
<g data-at="t4" data-fx="fade"><text x="0" y="406" class="ax">4</text><text x="50" y="406">Operating to payroll, $15,000</text></g>
<g data-at="o4" data-fx="fade"><circle cx="1200" cy="393" r="14" fill="var(--quiet)" /><text x="1228" y="406">Out</text></g>
<g data-at="i4" data-fx="fade"><circle cx="920" cy="393" r="14" fill="var(--green)" /><text x="948" y="406">In</text></g>
<g data-at="r4" data-fx="fade"><text x="1680" y="406" text-anchor="end" font-weight="600">$15,000</text></g>
strip done 2 @r4 Transfer 4 is counted twice
```

Part 2 is about cash moving between Kirkwhistle's own accounts. Moving it shouldn't change the total. [rule] So there's just one question. In the books, did it go out and come in on the same side of year-end? [t1] Transfer 1 [o1] went out in December, [i1] and came in in December. [r1] So total cash is right, and you enter zero. [t2] Transfer 2 [o2] went out on December 31, [i2] and didn't come in until January 2. So at year-end, it's in neither account. That's a cutoff mistake. [r2] Cash is understated, and you enter minus 8,000. [t3] Transfer 3 is the trap. The bank handled both sides in January. But this question is about the books, [o3] and the books have it going out [i3] and coming in on December 30. [r3] So it's zero. [t4] And then transfer 4. [i4] It came in on December 31, [o4] and it didn't go out until January 3. So on December 31, the same cash is in two accounts. [r4] Cash is overstated by $15,000. In before out is the pattern of kiting.

## Three entries (entries)

```screen
strip 3
# Two entries just undo December
[left 50]
journal Deposit B
- @ar Dr Accounts receivable | 22,400
- @ca Cr Cash - Operating | 22,400
[right]
journal Checks in the safe
- @cb Dr Cash - Operating | 38,700
- @ap Cr Accounts payable | 38,700
--- @third
# Payroll is right, so leave it alone
[left 54]
journal Transfer 4
- @oi Dr Other income | 15,000
- @op Cr Cash - Operating | 15,000
[right]
table tight Before the entry
- @pay Payroll account | Right
- @ope Operating account | Too high
- @inc Other income | Too high
strip done 3 @op All in operating cash
```

Part 3 asks for the entries. The first two just undo what December did. For deposit B, [ar] debit accounts receivable, [ca] and credit cash, for $22,400. For the checks in the safe, [cb] debit cash, [ap] and credit accounts payable, for $38,700. [third] Transfer 4 is harder, and it helps to ask which account is wrong. [pay] The payroll account got the cash on December 31, so it's right. Leave it alone. [ope] The operating account wrote the check that same day, and didn't record it, so it's too high. And what did the bookkeeper credit when the cash came in? [inc] Other income. But you don't earn anything by moving your own money. So [oi] debit other income, [op] and credit operating cash, for $15,000.

## What was really there (real)

```screen
strip 4
# Five checks were still out
table tight Outstanding on December 31
- @k1 4987 | $1,275
- @k2 5098 and 5105 | 18,750
- @k3 5102 | 9,640
- @k4 5116 | 15,000
- (total) @ks Total | $44,665
--- @bridge
strip 4
# Begin with the bank, and use only what is real
bridge h=430 $
- @s0 (start) Balance per bank | 214,560
- @s1 Deposit A | +18,350
- @s2 Five checks | -44,665
- @s3 (total) Really there | 188,245
strip done 4 @s3 $188,245
```

Part 4 asks for one number. How much cash did the operating account really have? You need the checks first. Which ones were really out on December 31? [k1] The old one from June, since nobody has cashed it. [k2] The two that cleared normally. [k3] The one that was left off. [k4] And check {5116|fifty-one sixteen}, because that's the check behind transfer 4. It was written on December 31, and the bank paid it in January. [ks] Together, that's $44,665. Notice what isn't here. The checks in the safe weren't outstanding, because nobody had sent them. [bridge] Now begin with the bank. [s0] It says $214,560. [s1] Add deposit A, and only deposit A. [s2] Take off the five checks. [s3] And you get $188,245.

## One thing left (left)

```screen
# After all three entries, there is still a gap
stack max=197885 The books after our entries: $197,885
- @there gray 188245 $188,245 ;; Really there
- @hole green 9640 $9,640 ;; Check 5102
text @noentry No entry for this one yet: first find out **where the cash went**
```

We're done with the simulation, but let's do one more thing. Take the books, and post our three entries. You get $197,885. [there] And we just found that only $188,245 was there. [hole] The difference is $9,640. Have you seen that number before? It's check {5102|fifty-one oh two}. That's the one gap that our entries don't close. [noentry] And that's why part 3 didn't ask you for an entry. You can't write one until you know where the cash went.

## Four habits (recap)

```screen
# Before you trust a bank reconciliation
recap
- @r1 Who made it? | Trust what the bank sent you
- @r2 Match in both directions | Bank to list finds what is missing
- @r3 Date the event | Not the entry
- @r4 For transfers, use the books | In before out looks like kiting
```

So here's what to take with you. [r1] Ask who made each paper, and trust the one that the bank sent you. [r2] Match in both directions, because only the second one finds what's missing. [r3] For deposits and checks, ask when the cash really moved, not when somebody recorded it. [r4] And for transfers, look at the dates in the books. If it came in before it went out, think of kiting.

## Where to go next (outro)

Everything added up, and it was still wrong. [links] This simulation is free on cpabear.com, along with more like it and the full chapter. [next] Next, we go from cash to investments, and we'll test a price that nobody quotes. [date] See you there.
