---
number: 6.4
title: Application controls: // catch the bad batch
subtitle: Three totals, three mistakes, and which total sees each one
bear: knitting
voice: Boyd
spoken: shine
links: Information Technology Controls: the chapter, practice questions, and simulations
---

## What an application control is (hook)

```screen
# A check that is __@what built into one program__
[left 38]
image typing 1:1 w=500
[right]
big Application control
list plain
- @each It looks at __@each+0.2* every transaction__
- @stm So a typing mistake does not reach // __@stm+0.6 the financial statements__
--- @kin
# They come in __@kin+0.2 three kinds__
cards h=210
- @in ![typing] Input ;; __@in+1* What goes in__
- @pro ![servers] Processing ;; What the program // __@pro+1.2* does with it__
- @outp ![report] Output ;; __@outp+1* What comes out__
--- @citi
# A check can be there, and __@ngh=yellow not be enough__
logo citigroup
stack @c78 max=901.8 Interest that it meant to pay, for Revlon
- @c78 gray 7.8 __@m78 About $7.8 million__
stack @c894 max=901.8 Sent by mistake
- @c894 dark 894 __@m894=yellow* About $894 million__
small In re Citibank August 11, 2020 Wire Transfers, // federal appeals court in New York, September 8, 2022
--- @scr
# The program asked, and __@noa=yellow left out the amount__
logo citigroup
doc The warning on the screen
- @qt "Account used is Wire Account and __@qt+2=line Funds will__
- @qt+3 __@qt+3.4=line be sent out of the bank__.
- @qt2 __@qt2+0.2=line Do you want to continue?__"
text @yes Somebody clicked __@yes+0.5=yellow* yes__
text @amt What if it had said __@amt+0.9=yellow* $894 million__, // next to the __@exp+0.2* $7.8 million__ that they expected?
```

An application control is a check that's [what] built into one program, like the one that sends out the bills. [each] It looks at every transaction, [stm] so that a typing mistake doesn't end up in the financial statements. [kin] They come in three kinds. [in] Input controls check what goes in. [pro] Processing controls check what the program does with it. [outp] And output controls check what comes out. [citi] But a check can be there, and [ngh] not be enough. In August 2020, Citibank was sending out [c78] an interest payment for Revlon, the makeup company. It was about [m78] $7.8 million. [c894] By mistake, it also sent [m894] about $894 million of its own money. [scr] The program did ask first. It said, [qt] "Account used is wire account and funds will be sent out of the bank. [qt2] Do you want to continue?" It [noa] didn't say how much. [yes] And somebody clicked yes. [amt] If it had shown $894 million, next to the [exp] $7.8 million that they expected, that would've been hard to miss. [title] In this video, we'll see [door] what the computer checks as you type, and [paper three trick] how three totals catch three different mistakes. Then [inside] what it checks after that, [person] when you need a person, and [file sheet] how the auditor uses the same tricks.

## Checks as you type (door)

```screen
# Panda Records __@pr1 bills music shops__
[left 38]
image record-crate 1:1 w=500
[right]
big Panda Records
list plain
- @sel It sells __@sel+0.3 vinyl records__
- @bil A clerk __@bil+0.6* types each invoice__ // into the billing program
--- @frm
# The program __@frm+0.6 checks each box__
[left 42]
doc New invoice
- @v1 Customer | __@v1+0.4=yellow* 999__
- @l1 Amount | __@l1+0.6=yellow* $91,000__
- @k1 Due date | __@k1+0.8=yellow* (blank)__
[right]
list plain
- @v2 __@v2+0.1* Validity check__ ;; Is it __@v3 on the list__?
- @l2 __@l2+0.1* Limit or range check__ ;; Is it a __@l3 reasonable amount__?
- @k2 __@k2+0.1* Completeness check__ ;; Is __@k3 anything missing__?
--- @hard
# But two digits can __@trd=yellow trade places__
cards h=250
- @sw ![music-shop] Customer __@sw+0.2 264__ ;; Bought the records
- @sw2 ![wrong-bill] Customer __@sw2+0.2=yellow* 246__ ;; __@bill Gets the bill__
text @nov The validity check says yes, because __@nov+1.6=yellow 246 is a real customer__
--- @cd
# A __@cd+0.1 check digit__ catches that
table An extra digit, worked out from the others | 264 | 246
- @m1 Multiply the digits by 1, 2, and 3 | 2 + 12 + 12 | @n1 2 + 8 + 18
- @m2 Add them up | ((@m2+0.6 26)) | @n1 ((@n1+0.7 28))
- @m3 So the extra digit should be | ((@m3+0.6 6)) | @n2 ((@n2+0.2 8))
- @n3 The extra digit that was typed | @m3 6 | @n3 __@n3+0.4=yellow* 6__
text @n4 The digits __@n4+0.3=yellow do not fit__, so the program says no
--- @vin
# Every new car in the U.S. __@vin+0.5 has one__
svg h=530
<picture name="smallcar" x="170" y="300" width="330" height="290" />
<g data-at="vin"><text x="400" y="130">Vehicle identification number</text><text x="400" y="190">(VIN)</text></g>
<text x="400" y="250" data-at="nin" hl="nin+0.7*">The ninth character is a check digit</text>
<text x="400" y="310" data-at="vwr">It shows when one is typed wrong</text>
<rect x="0" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="90" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="180" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="270" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="360" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="450" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="540" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="630" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="720" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="810" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="900" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="990" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="1080" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="1170" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="1260" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="1350" y="350" width="76" height="104" rx="8" fill="var(--track)" /><rect x="1440" y="350" width="76" height="104" rx="8" fill="var(--track)" />
<rect data-at="nin" data-hide="1" data-fx="fade" x="720" y="350" width="76" height="104" rx="8" fill="var(--green)" />
<text class="ax" x="38" y="504" text-anchor="middle">1</text><text class="ax" x="758" y="504" text-anchor="middle">9</text><text class="ax" x="1478" y="504" text-anchor="middle">17</text>
small 49 CFR 565.15
```

Here's the company that we'll use. Panda Records [sel] sells vinyl records, and it [pr1] bills hundreds of music shops. [bil] A clerk types each invoice into the billing program. [frm] And the program checks each box on the form. Say that the clerk types [v1] customer 999. There's no such customer, so [v2] a validity check stops it. It only takes a number that's [v3] on the list. [l1] The amount is $91,000. [l2] A limit check, or a range check, asks if that's [l3] a reasonable amount for a box of records. [k1] And there's no due date. [k2] A completeness check won't go on while [k3] anything's missing. [hard] Now a harder one. Two digits [trd] trade places. [sw] Customer 264 bought the records, and the clerk types [sw2] 246. Does the validity check catch it? [nov] No, because 246 is a real customer. So the wrong shop [bill] gets the bill. What catches that is [cd] a check digit. It's an extra digit at the end of the number, and it's worked out from the others. Here's a simple way. [m1] Multiply the digits by 1, 2, and 3, [m2] and add them up. That's 26. [m3] It ends in 6, so 6 is the extra digit. [n1] Swap two of them, and you get 28, so the extra digit should be [n2] 8. But the clerk typed [n3] the 6 from the invoice. [n4] It doesn't fit, so the program says no. [vin] Every new car in the United States has one of these. [nin] It's the ninth character of the {VIN|vin}, the vehicle identification number. So a computer can usually tell [vwr] when one character is typed wrong.

## Add it up before you type (paper)

```screen
# Without a check digit, __@bat2 use the whole batch__
[left 38]
image calculator-tape 1:1 w=500
[right]
list numbers
- @bat Put the paper invoices __@bat+0.6* in a batch__
- @add __@add+0.3* Add up the paper__, before anybody types
- @cmp Type them in, and __@cmp+1.2* compare__ // with the computer's totals
--- @r1
# Three ways to __@r1+0.6 add up five invoices__
[left 50]
svg h=610
<rect x="4" y="4" width="752" height="586" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="44" y="62" font-weight="500">The paper invoices</text>
<text x="44" y="122" class="ax">Invoice</text><text x="410" y="122" class="ax" text-anchor="end">Customer</text><text x="712" y="122" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M44 142H712" />
<text x="44" y="190">4101</text><text x="410" y="190" text-anchor="end">218</text><text x="712" y="190" text-anchor="end">$640</text>
<text x="44" y="256">4102</text><text x="410" y="256" text-anchor="end">305</text><text x="712" y="256" text-anchor="end">1,250</text>
<text x="44" y="322">4103</text><text x="410" y="322" text-anchor="end">142</text><text x="712" y="322" text-anchor="end">480</text>
<text x="44" y="388">4104</text><text x="410" y="388" text-anchor="end">391</text><text x="712" y="388" text-anchor="end">910</text>
<text x="44" y="454">4105</text><text x="410" y="454" text-anchor="end">264</text><text x="712" y="454" text-anchor="end">720</text>
<path class="gr" d="M44 478H712" />
<g data-at="cnt"><text x="44" y="534" font-weight="500" hl="cnt+0.1">5</text></g>
<g data-at="hsh"><text x="410" y="534" text-anchor="end" font-weight="500" hl="hsh+0.1*">1,320</text></g>
<g data-at="dol"><text x="712" y="534" text-anchor="end" font-weight="500" hl="dol+0.1">$4,000</text></g>
</g>
[right]
list plain
- @r1 __@r1+0.8* Record count__ ;; How many
- @r2 __@r2+0.7* Dollar total__ ;; How much
- @r3 __@hnm* Hash total__ ;; Customer numbers, added up
--- @mean
# What does __@mean+0.6 1,320__ tell you?
eq 218 + 305 + 142 + 391 + 264 | = **1,320**
buckets
- @sm The sum itself
  - @nth It means __@nth+0.1=yellow* nothing__
- @us What it is for
  - @chg It shows if __@chg+0.2* something changed__
text @tog Together, these are __@btt* batch totals__
```

Panda's customer numbers don't have a check digit. So it needs another way, and [bat2] it uses the whole batch. [bat] It puts a pile of invoices together. [add] Before anybody types, somebody adds up the paper. [cmp] Then they type it all in, and compare that with what the computer got. [r1] There are three ways to do it. Count the invoices, and you get [cnt] 5. That's the record count. [r2] Add up the amounts. That's the dollar total, [dol] $4,000. [r3] And now the strange one. Add up the customer numbers, and you get [hsh] 1,320. [hnm] That's a hash total. [mean] What does 1,320 tell you about Panda Records? [sm] Its customers' numbers, added up, mean [nth] nothing. [us] The sum is there for one reason. It shows if [chg] something changed. [tog] Together, these three are called [btt] batch totals.

## Three mistakes, three totals (three)

```screen
# One: an invoice __@lost+0.5=yellow gets lost__
[left 32]
image lost-invoice 1:1 w=420
text @lost Invoice 4103
[right]
table | Paper | Typed | Off by
- @a1 Record count | 5 | ((@a1+0.6 4)) | 1
- @a2 Dollar total | $4,000 | $3,520 | ((@a2+0.8 $480))
- @a3 Hash total | 1,320 | 1,178 | ((@a3b 142))
text @all __@all+0.3* All three__ see it
--- @bad
# Two: __@bad+1.9=yellow $910 becomes $190__
[left 50]
svg h=530
<rect x="4" y="4" width="752" height="506" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="44" y="62" font-weight="500">What the computer got</text>
<text x="44" y="122" class="ax">Invoice</text><text x="410" y="122" class="ax" text-anchor="end">Customer</text><text x="712" y="122" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M44 142H712" />
<text x="44" y="190">4101</text><text x="410" y="190" text-anchor="end">218</text><text x="712" y="190" text-anchor="end">$640</text>
<text x="44" y="256">4102</text><text x="410" y="256" text-anchor="end">305</text><text x="712" y="256" text-anchor="end">1,250</text>
<text x="44" y="322">4103</text><text x="410" y="322" text-anchor="end">142</text><text x="712" y="322" text-anchor="end">480</text>
<text x="44" y="388">4104</text><text x="410" y="388" text-anchor="end">391</text><text x="712" y="388" text-anchor="end" hl="bad+0.7=yellow*">190</text>
<text x="44" y="454">4105</text><text x="410" y="454" text-anchor="end">264</text><text x="712" y="454" text-anchor="end">720</text>
</g>
[right]
table tight | On paper | Typed
- @b1 Record count | 5 | __@b1+0.6 5__
- @b2 Dollar total | $4,000 | ((@b2+0.6 $3,280))
- @b3 Hash total | 1,320 | __@b3+0.7 1,320__
text @only Only __@only+0.2* the dollar total__ sees it
--- @trap
# Now __@trap+0.2=yellow be careful__
eq $4,000 - $3,280 = ((@sh $720))
cards h=230
- @look ![invoice] Invoice 4105 is // __@look+0.9 for $720__, too ;; __@lk2=yellow So it looks like a lost one__
- @nol ![calculator-tape] But the count is 5 ;; __@nol+1* Nothing is lost__
- @wam ![typing] So look for // __@wam+0.6* a wrong amount__ ;; $910, typed as $190
--- @swap
# Three: __@swap+1.6=yellow 264 becomes 246__
[left 50]
svg h=530
<rect x="4" y="4" width="752" height="506" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" />
<g style="font-family:'Source Serif 4',serif">
<text x="44" y="62" font-weight="500">What the computer got</text>
<text x="44" y="122" class="ax">Invoice</text><text x="410" y="122" class="ax" text-anchor="end">Customer</text><text x="712" y="122" class="ax" text-anchor="end">Amount</text>
<path class="gr" d="M44 142H712" />
<text x="44" y="190">4101</text><text x="410" y="190" text-anchor="end">218</text><text x="712" y="190" text-anchor="end">$640</text>
<text x="44" y="256">4102</text><text x="410" y="256" text-anchor="end">305</text><text x="712" y="256" text-anchor="end">1,250</text>
<text x="44" y="322">4103</text><text x="410" y="322" text-anchor="end">142</text><text x="712" y="322" text-anchor="end">480</text>
<text x="44" y="388">4104</text><text x="410" y="388" text-anchor="end">391</text><text x="712" y="388" text-anchor="end">910</text>
<text x="44" y="454">4105</text><text x="410" y="454" text-anchor="end" hl="swap+0.7=yellow*">246</text><text x="712" y="454" text-anchor="end">720</text>
</g>
[right]
table tight | On paper | Typed
- @c1 Record count | 5 | __@c1+0.6 5__
- @c2 Dollar total | $4,000 | __@c2+0.6 $4,000__
- @c3 Hash total | 1,320 | ((@c3+0.6 1,302))
text @c4 Only __@c4+0.2* the hash total__ sees it
--- @which
# Ask __@which+0.2 what changed__
table | A lost invoice | A wrong amount | A wrong customer
- Record count | @g1 __@g1+0.4 Yes__ | No | No
- Dollar total | @g1 Yes | @g2 __@g2+0.4* Yes__ | No
- Hash total | @g1 Yes | No | @g3 __@g3+0.4* Yes__
```

Now let's break it, three times. [lost] First, invoice 4103 falls behind the desk, and nobody types it. [a1] The count is 4. [a2] The dollars are $480 short. [a3] And the hash total is off by [a3b] 142, because customer 142 isn't in it. [all] So all three of them see a lost invoice. [bad] Second mistake. They're all typed in, but on one of them, $910 becomes $190. [b1] The count is still 5. [b3] The hash total is still 1,320, because nobody touched a customer number. [b2] Only the dollar total is wrong. [only] It's the only one that sees it. [trap] Now be careful. It's short by [sh] $720, and that's exactly [look] what invoice 4105 is for. So you [lk2] might go looking for a lost invoice. But the count already told you that [nol] nothing's lost. [wam] So look for a wrong amount. [swap] Third mistake. Customer 264 becomes 246. [c1] The count is right. [c2] The dollars are right, to the penny. [c3] But the hash total is 1,302. [c4] So the total that means nothing is the only one that noticed. [which] When you get one of these on the exam, ask what changed. [g1] If a whole invoice is missing, any of them will show it. [g2] If it's an amount, you need the dollar total. [g3] And if it's an ID number, you need the hash total.

## Can you fool a hash total? (trick)

```screen
# Two mistakes can __@f3+0.4=yellow cancel out__
[left 62]
table Customer | Paper | Typed | Off by
- @f1 First shop | 218 | __@f1+1.8=yellow* 228__ | __@f1b 10__
- @f2 Second shop | 305 | __@f2+1.2=yellow* 295__ | __@f2b -10__
- @f3 (total) Both | 523 | ((@f3+1 523)) | 0
[right]
note @rare It is rare ;; They must __@rare+1.3 match exactly__
note @prv But it can happen ;; So a hash total __@prv2=yellow* does not prove__ // that there are no errors
--- @dd
# __@dd+1.4 Direct deposits__ carry all three
[left 30]
image bank 1:1 w=400
[right]
doc At the end of each batch
- @e1 How many payments | __@e1+0.3 Record count__
- @e2 How many dollars | __@e2+0.2 Dollar total__
- @e3 Routing numbers, added up | __@e3+0.4* "Entry Hash"__
text @pay If you are paid this way, __@pay+0.9 your pay has been through it__
small Nacha, ACH file details
```

Can all three match when the batch is still wrong? Yes. [f1] Say that customer 218 was typed as 228. That's [f1b] 10 too many. [f2] And 305 was typed as 295, which is [f2b] 10 too few. [f3] The two mistakes cancel out, and the total doesn't move. [rare] That's rare, because they have to match exactly. [prv] But it can happen, so a hash total [prv2] doesn't prove that there are no errors. [dd] And this isn't only an exam idea. In the United States, each batch of direct deposits ends with [e1] a count, [e2] the dollars, [e3] and an "entry hash," which is all the banks' routing numbers added up. If that's how [pay] you get paid, your pay has been through it.

## After it is typed in (inside)

```screen
# __@rtr Run-to-run totals__: does $4,000 stay $4,000?
svg h=520
<trail y="330" stops="p0 180, p1 700, p2 1220" />
<g data-at="p0"><picture name="typing" x="180" y="290" width="240" height="230" /><text x="180" y="404" text-anchor="middle">Typed in</text><text x="180" y="470" text-anchor="middle" ring="p0+0.7">$4,000</text></g>
<g data-at="p1"><picture name="customer-cards" x="700" y="290" width="240" height="220" /><text x="700" y="404" text-anchor="middle">Customers' accounts</text><text x="700" y="470" text-anchor="middle" ring="p1+1.4">$4,000</text></g>
<g data-at="p2"><picture name="ledger" x="1220" y="290" width="240" height="220" /><text x="1220" y="404" text-anchor="middle">General ledger</text><text x="1220" y="470" text-anchor="middle" ring="p2+1.2">$4,000</text></g>
text @pctl After each step, the program __@pctl+0.6 compares the totals__
--- @seq
# A __@seq+0.6 sequence check__ reads the invoice numbers
svg h=390
<g data-at="s1"><rect x="20" y="110" width="200" height="250" rx="6" fill="#ffffff" style="filter:drop-shadow(0 5px 12px rgb(28 30 33 / 16%))" /><text x="120" y="176" text-anchor="middle">4101</text><path d="M50 220H190M50 254H190M50 288H140" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="s1+0.7"><rect x="270" y="110" width="200" height="250" rx="6" fill="#ffffff" style="filter:drop-shadow(0 5px 12px rgb(28 30 33 / 16%))" /><text x="370" y="176" text-anchor="middle">4102</text><path d="M300 220H440M300 254H440M300 288H390" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /></g>
<text data-at="gap!" x="620" y="250" text-anchor="middle" hl="gap+0.5=yellow*">Missing</text>
<g data-at="s2"><rect x="770" y="110" width="200" height="250" rx="6" fill="#ffffff" style="filter:drop-shadow(0 5px 12px rgb(28 30 33 / 16%))" /><text x="870" y="176" text-anchor="middle">4104</text><path d="M800 220H940M800 254H940M800 288H890" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="dup"><rect x="1020" y="110" width="200" height="250" rx="6" fill="#ffffff" style="filter:drop-shadow(0 5px 12px rgb(28 30 33 / 16%))" /><text x="1120" y="176" text-anchor="middle">4105</text><path d="M1050 220H1190M1050 254H1190M1050 288H1140" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /></g>
<g data-at="dup+0.4"><rect x="1270" y="110" width="200" height="250" rx="6" fill="#ffffff" style="filter:drop-shadow(0 5px 12px rgb(28 30 33 / 16%))" /><text x="1370" y="176" text-anchor="middle">4105</text><path d="M1300 220H1440M1300 254H1440M1300 288H1390" stroke="var(--line)" stroke-width="6" stroke-linecap="round" /></g>
<text data-at="dup!" x="1245" y="66" text-anchor="middle" hl="dup+1.3=yellow*">There twice</text>
text @prc Both of these are __@prc+0.6* processing controls__
--- @out1
# Then __@out1+0.7 a report__ comes out
[left 38]
image exception-list 1:1 w=500 | @sup The billing supervisor
[right]
list plain
- @agr Does it __@agr+0.4 agree__ with what went in?
- @who Who is __@who+0.3 allowed to see it__?
- @exc What was rejected goes // on __@exc+1.6* an exception report__
- @clr __@clr+0.8* Somebody has to clear it__, every day
```

Everything so far was an input control. Now the $4,000 is in the computer. [p0] Is it still $4,000 at the end? [p1] One program posts it to the customers' accounts, [p2] and another one sends it to the general ledger. [pctl] After each step, the program compares the total with the one before. Those are [rtr] run-to-run totals. [seq] A sequence check looks at the invoice numbers. [s1] 4101, 4102, [gap] and then one's missing. [s2] 4104, [dup] and then 4105 is in there twice. [prc] Those are both processing controls. [out1] And then a report comes out. The output controls ask, [agr] does it agree with what went in, [who] and who's allowed to see it? [exc] The invoices that the program rejected go on an exception report. [clr] That only helps if somebody clears it. [sup] At Panda, the billing supervisor goes through it every day.

## The computer, or a person? (person)

```screen
# Each one is good at __@each1 something else__
buckets h=210
- @auto ![servers] A program
  - @same __@same+0.4* The same way__, every time
  - @vol __@vol+0.6 200,000 invoices__ are no problem
  - @prog Knows only __@prog+0.8=yellow what it was told to look for__
- @man ![audit] A person
  - @tired __@tired+0.2=yellow Gets tired__, and makes mistakes
  - @judg Can __@judg+0.6* judge something unusual__
  - @cntr Like __@cntr+0.5 a new kind of contract__
--- @once
# An automated control can be __@once+1.4 tested once__
timeline 0..12
- @once 3 w=420 __@t1x* Test it once__ ;; It works
- @gitc span green 0..12 General IT controls: __@nob nobody changed the program__
- @yr (hl@yr+0.6) 12 w=300 The whole year
text @ifn If those are weak, once is __@ifn+1.3=yellow* not enough__
--- @rep
# A manual review is as good as __@rep+0.8 its report__
[left 38]
image late-list 1:1 w=500
[right]
list plain
- @age A manager reads __@age+0.5 a list of late customers__
- @lft If the list __@lft+0.4=yellow leaves some out__, // the manager cannot see that
- @ipe So the auditor tests that the list is // __@ipe+1.2* complete and accurate__, too
```

So why not let the computer do all of it? Because [each1] each one is good at something else. [auto] A program does things [same] the same way, every time, [vol] and 200,000 invoices are no problem. But [prog] it only knows what it was told to look for. [man] A person [tired] gets tired, and makes more mistakes as the pile grows. But a person can [judg] judge something unusual, [cntr] like a contract that nobody's seen before. [once] That changes the auditor's work, too. Because an automated control does the same thing each time, the auditor can [t1x] test it once, and rely on it for [yr] the whole year. But only if [gitc] the general {IT|I T} controls show that [nob] nobody changed the program, or got around the control. [ifn] If those are weak, once is not enough. [rep] And a manual control often needs the computer, anyway. Say that [age] a manager reads a list of late customers every month. [lft] If the list leaves some out, the manager can't see that. [ipe] So the auditor tests that the list is complete and accurate, too.

## The auditor's own file (file)

```screen
# Is the file __@fsm the same as the system__?
[left 62]
table All sales | System | File
- @u1 Invoices | 8,140 | __@u1+0.7 8,140__
- @u2 Dollar total | $3,104,250 | __@u2+0.6 $3,104,250__
- @u3 Hash total | 2,214,806 | ((@u3+1 2,214,752))
[right]
note @wh Which mistake is it? ;; At least one invoice has // __@wh+2.4* a different customer__
note @fnd Find out __@fnd+0.2 which, and why__ ;; Before you use the file
--- @both
# What if a sale is __@both+0.7=yellow missing from both__?
cards h=220
- @g1 ![three-folders] __@g1+0.4* Gaps__ in the numbers ;; Where did the invoice go?
- @g2 ![calendar] __@g2+0.3* Dates__ ;; From the first day // to the last?
- @g3 ![packages] __@g3+0.6* Another record__ ;; Was something shipped // and not billed?
```

Auditors use the same trick. You're auditing Panda Records, and you ask for a file with all of its sales. Is it [fsm] the same as what's in the system? [u1] The count matches. [u2] The dollars match. [u3] But the hash total, the customer numbers added up, doesn't. [wh] So it's our third mistake. At least one invoice has a different customer. [fnd] You find out which one, and why, before you use the file. [both] And what if a sale is missing from both of them? Then all three totals match. So you also look for [g1] gaps in the invoice numbers. You check that [g2] the dates cover the whole year. And you compare the list with [g3] another record, like what the warehouse shipped.

## The spreadsheet nobody checks (sheet)

```screen
# This total __@tot+0.2=yellow stops too soon__
[left 52]
svg h=560
<g data-at="ss"><path class="gr" d="M90 60H760M90 132H760M90 204H760M90 276H760M90 348H760M90 420H760M90 492H760M90 60V492M470 60V492M760 60V492" /><text class="ax" x="280" y="40" text-anchor="middle">A</text><text class="ax" x="615" y="40" text-anchor="middle">B</text><text class="ax" x="50" y="109" text-anchor="middle">1</text><text class="ax" x="50" y="181" text-anchor="middle">2</text><text class="ax" x="50" y="253" text-anchor="middle">3</text><text class="ax" x="50" y="325" text-anchor="middle">4</text><text class="ax" x="50" y="397" text-anchor="middle">5</text><text class="ax" x="50" y="469" text-anchor="middle">6</text><text x="114" y="111" font-weight="500">Shop</text><text x="738" y="111" text-anchor="end" font-weight="500">May not pay</text>
<text x="114" y="183">Shop 1</text><text x="738" y="183" text-anchor="end">$3,000</text>
<text x="114" y="255">Shop 2</text><text x="738" y="255" text-anchor="end">1,000</text>
<text x="114" y="327">Shop 3</text><text x="738" y="327" text-anchor="end">2,000</text>
<text x="114" y="471">Total</text></g>
<g data-at="nw"><text x="114" y="399" hl="nw+0.7=yellow*">Shop 4</text><text x="738" y="399" text-anchor="end">2,500</text></g>
<g data-at="tot"><text x="738" y="471" text-anchor="end" ring="tot+1">$6,000</text></g>
<g data-at="fml"><text x="114" y="548" hl="fml+0.9">=SUM(B2:B4)</text></g>
[right]
list plain
- @sst __@sst+0.4 Allowance for credit losses__ ;; For shops that // may not pay
- @fml The formula adds up only __@stp=yellow* rows 2 to 4__
- @shrt The total is __@shrt+0.4=yellow* $2,500 too low__
--- @typ
# Or somebody __@typ+0.5=yellow types over a formula__
[left 38]
image exhibits 1:1 w=500
[right]
list plain
- @cel That cell __@cel+0.5=yellow never changes__ again
- @hrd It __@hrd+0.4 looks like any other number__
- @bil2 A billing program has // __@bil2+0.9 controls over changes__
- @usu A spreadsheet __@usu+0.6=yellow* usually does not__
--- @lock
# It needs __@lock+0.5 the same care__ as a program
cards h=230
- @lck ![locked-files] __@lck+0.2* Lock__ the formulas
- @sec ![explains-books] __@sec+0.4* A second person__ // reviews every change
- @rec ![calculator-tape] The auditor // __@rec+0.5* works it out again__
```

One more place to look. [ss] Panda uses a spreadsheet to figure out [sst] its allowance for credit losses, for the shops that may not pay. [nw] Somebody added a fourth shop. [tot] And the total still says $6,000, because [fml] the formula only adds [stp] rows 2 to 4. [shrt] So it's $2,500 too low. [typ] Or somebody types a number over a formula. [cel] That cell never changes again, [hrd] and it looks like any other number. [bil2] A billing program has controls over changes. [usu] A spreadsheet usually doesn't, [lock] so it needs the same care. [lck] Lock the formulas. [sec] Have a second person review every change. [rec] And the auditor doesn't take the total as it is. The auditor works it out again.

## The whole thing on one screen (recap)

```screen
# What each check can see
recap
- @r1 :keyboard: As you type | On the list, reasonable, and __@z1* nothing missing__
- @r2 :shuffle: Two digits swapped | A __@z2* check digit__, or a __@z3* hash total__
- @r3 :dollar-sign: A wrong amount | The __@z4* dollar total__
- @r4 :list-ordered: After that | Run-to-run totals, a __@z5* sequence check__, // and an __@z6* exception report__
- @r5 :cpu: A program | __@z7* Test it once__, if the general IT controls are good
- @r6 :user: A person | Only as good as __@z8* the report__
```

So, here's all of it. [r1] As you type, the program asks if it's on the list, if it's reasonable, and if [z1] anything's missing. [r2] For two digits that trade places, you need [z2] a check digit, or [z3] a hash total. [r3] For a wrong amount, [z4] the dollar total. [r4] After that, there are run-to-run totals, [z5] a sequence check, and [z6] an exception report that somebody clears. [r5] The auditor can test an automated control [z7] once, if the general {IT|I T} controls are good. [r6] And a manual review is only as good as [z8] the report behind it.

## Where to go next (outro)

[links] So a total that means nothing can find the bill that went to the wrong shop. [next] In the next video, the computer's checks are good, but the controls under them are not. We'll see what that does to the audit. [date] Until then, take care.
