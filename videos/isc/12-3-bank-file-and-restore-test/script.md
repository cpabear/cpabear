---
number: 12.3
title: The bank file nobody counted, and the restore nobody ran
subtitle: Two controls at Polar, from the test to the opinion
bear: coins
question: MCQ-ISC-00859
links: SOC 2 Control Cases: the chapter, a simulation on availability controls, and practice questions
---

## No errors (hook)

```screen
# The screen says that everything is fine
[left 46]
doc Nightly import ;; Polar, February 18
- @l1 Files that came in | 39
- @l2 Totals that agree | 39
- @l3 Errors | None
- @l4 Status | Complete
[right]
image @img disaster-hot-site 1:1 w=430
```

Every night, banks send Polar their files, and by morning, those transactions are in the customers' books. Here's what the screen said one night in February. [l1] 39 files came in. [l2] The totals agree on all 39. [l3] No errors. [l4] Complete. [img] So what's wrong with it? [pause 1.5] Polar works with 40 banks. One of them sent nothing that night, and not one thing on this screen tells you that. [title] In this video, we'll take two controls at Polar from the test all the way to the opinion. One passed its test, and one failed it, and it won't end the way you'd think.

## A good check (check)

```screen
# The check compares a file with its own last line
[left 44]
doc One bank's file
- @r1 Card payment | 400
- @r1+0.3 Deposit | 250
- @r1+0.6 Transfer | 350
- (total) @tr 3 records | 1,000
[right]
list
- @c1 What the file says: 3 records, $1,000
- @c2 What Polar loaded: 3 records, $1,000
note @q1 If they don't agree, the file waits ;; @q2 An analyst sorts it out within a business day
note @t1 120 files waited, and you test 25 ;; @t2 No exceptions
image card 1:1 w=280
```

Polar makes a promise about those files. A customer's bank transactions will be in the ledger by six the next morning. And there's a control for it. [r1] Each file has a list of transactions, [tr] and on its last line, called the trailer, the bank writes how many there are, and what they add up to. [c1] When Polar loads the file, it compares that line [c2] with what it actually loaded. [q1] If they don't agree, the file goes into a queue, [q2] and an analyst has one business day to sort it out. So you test it. [t1] 120 files went into the queue that year. You pick 25 at random, and somebody dealt with every one of them on time. You check the program, too, and nobody changed it all year. [t2] No exceptions. It's a good control, and it did its job.

## The file that isn't there (gap)

```screen
# You can't check a file that never came
[left 52]
svg h=420 w=850
<icon name="file-text" x="30" y="8" size="68" /><g data-at="in+0.00" data-fx="pop" data-hide="1"><circle cx="54" cy="74" r="14" fill="var(--green)" /><path d="M48.4 74.3L52.9 78.2L59.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="8" size="68" /><g data-at="in+0.03" data-fx="pop" data-hide="1"><circle cx="138" cy="74" r="14" fill="var(--green)" /><path d="M132.4 74.3L136.9 78.2L143.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="198" y="8" size="68" /><g data-at="in+0.06" data-fx="pop" data-hide="1"><circle cx="222" cy="74" r="14" fill="var(--green)" /><path d="M216.4 74.3L220.9 78.2L227.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="282" y="8" size="68" /><g data-at="in+0.09" data-fx="pop" data-hide="1"><circle cx="306" cy="74" r="14" fill="var(--green)" /><path d="M300.4 74.3L304.9 78.2L311.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="366" y="8" size="68" /><g data-at="in+0.12" data-fx="pop" data-hide="1"><circle cx="390" cy="74" r="14" fill="var(--green)" /><path d="M384.4 74.3L388.9 78.2L395.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="450" y="8" size="68" /><g data-at="in+0.15" data-fx="pop" data-hide="1"><circle cx="474" cy="74" r="14" fill="var(--green)" /><path d="M468.4 74.3L472.9 78.2L479.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="534" y="8" size="68" /><g data-at="in+0.18" data-fx="pop" data-hide="1"><circle cx="558" cy="74" r="14" fill="var(--green)" /><path d="M552.4 74.3L556.9 78.2L563.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="618" y="8" size="68" /><g data-at="in+0.21" data-fx="pop" data-hide="1"><circle cx="642" cy="74" r="14" fill="var(--green)" /><path d="M636.4 74.3L640.9 78.2L647.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="702" y="8" size="68" /><g data-at="in+0.24" data-fx="pop" data-hide="1"><circle cx="726" cy="74" r="14" fill="var(--green)" /><path d="M720.4 74.3L724.9 78.2L731.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="786" y="8" size="68" /><g data-at="in+0.27" data-fx="pop" data-hide="1"><circle cx="810" cy="74" r="14" fill="var(--green)" /><path d="M804.4 74.3L808.9 78.2L815.9 70.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="30" y="116" size="68" /><g data-at="in+0.30" data-fx="pop" data-hide="1"><circle cx="54" cy="182" r="14" fill="var(--green)" /><path d="M48.4 182.3L52.9 186.2L59.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="116" size="68" /><g data-at="in+0.33" data-fx="pop" data-hide="1"><circle cx="138" cy="182" r="14" fill="var(--green)" /><path d="M132.4 182.3L136.9 186.2L143.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="198" y="116" size="68" /><g data-at="in+0.36" data-fx="pop" data-hide="1"><circle cx="222" cy="182" r="14" fill="var(--green)" /><path d="M216.4 182.3L220.9 186.2L227.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="282" y="116" size="68" /><g data-at="in+0.39" data-fx="pop" data-hide="1"><circle cx="306" cy="182" r="14" fill="var(--green)" /><path d="M300.4 182.3L304.9 186.2L311.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="366" y="116" size="68" /><g data-at="in+0.42" data-fx="pop" data-hide="1"><circle cx="390" cy="182" r="14" fill="var(--green)" /><path d="M384.4 182.3L388.9 186.2L395.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="450" y="116" size="68" /><g data-at="in+0.45" data-fx="pop" data-hide="1"><circle cx="474" cy="182" r="14" fill="var(--green)" /><path d="M468.4 182.3L472.9 186.2L479.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="534" y="116" size="68" /><g data-at="in+0.48" data-fx="pop" data-hide="1"><circle cx="558" cy="182" r="14" fill="var(--green)" /><path d="M552.4 182.3L556.9 186.2L563.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="618" y="116" size="68" /><g data-at="in+0.51" data-fx="pop" data-hide="1"><circle cx="642" cy="182" r="14" fill="var(--green)" /><path d="M636.4 182.3L640.9 186.2L647.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="702" y="116" size="68" /><g data-at="in+0.54" data-fx="pop" data-hide="1"><circle cx="726" cy="182" r="14" fill="var(--green)" /><path d="M720.4 182.3L724.9 186.2L731.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="786" y="116" size="68" /><g data-at="in+0.57" data-fx="pop" data-hide="1"><circle cx="810" cy="182" r="14" fill="var(--green)" /><path d="M804.4 182.3L808.9 186.2L815.9 178.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="30" y="224" size="68" /><g data-at="in+0.60" data-fx="pop" data-hide="1"><circle cx="54" cy="290" r="14" fill="var(--green)" /><path d="M48.4 290.3L52.9 294.2L59.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="224" size="68" /><g data-at="in+0.63" data-fx="pop" data-hide="1"><circle cx="138" cy="290" r="14" fill="var(--green)" /><path d="M132.4 290.3L136.9 294.2L143.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="198" y="224" size="68" /><g data-at="in+0.66" data-fx="pop" data-hide="1"><circle cx="222" cy="290" r="14" fill="var(--green)" /><path d="M216.4 290.3L220.9 294.2L227.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="282" y="224" size="68" /><g data-at="in+0.69" data-fx="pop" data-hide="1"><circle cx="306" cy="290" r="14" fill="var(--green)" /><path d="M300.4 290.3L304.9 294.2L311.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="366" y="224" size="68" /><g data-at="in+0.72" data-fx="pop" data-hide="1"><circle cx="390" cy="290" r="14" fill="var(--green)" /><path d="M384.4 290.3L388.9 294.2L395.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="450" y="224" size="68" /><g data-at="in+0.75" data-fx="pop" data-hide="1"><circle cx="474" cy="290" r="14" fill="var(--green)" /><path d="M468.4 290.3L472.9 294.2L479.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><rect x="502" y="218" width="64" height="84" rx="8" fill="var(--marker)" data-at="gone" data-fx="fade" data-hide="1" /><icon name="file-text" x="618" y="224" size="68" /><g data-at="in+0.81" data-fx="pop" data-hide="1"><circle cx="642" cy="290" r="14" fill="var(--green)" /><path d="M636.4 290.3L640.9 294.2L647.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="702" y="224" size="68" /><g data-at="in+0.84" data-fx="pop" data-hide="1"><circle cx="726" cy="290" r="14" fill="var(--green)" /><path d="M720.4 290.3L724.9 294.2L731.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="786" y="224" size="68" /><g data-at="in+0.87" data-fx="pop" data-hide="1"><circle cx="810" cy="290" r="14" fill="var(--green)" /><path d="M804.4 290.3L808.9 294.2L815.9 286.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="30" y="332" size="68" /><g data-at="in+0.90" data-fx="pop" data-hide="1"><circle cx="54" cy="398" r="14" fill="var(--green)" /><path d="M48.4 398.3L52.9 402.2L59.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="114" y="332" size="68" /><g data-at="in+0.93" data-fx="pop" data-hide="1"><circle cx="138" cy="398" r="14" fill="var(--green)" /><path d="M132.4 398.3L136.9 402.2L143.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="198" y="332" size="68" /><g data-at="in+0.96" data-fx="pop" data-hide="1"><circle cx="222" cy="398" r="14" fill="var(--green)" /><path d="M216.4 398.3L220.9 402.2L227.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="282" y="332" size="68" /><g data-at="in+0.99" data-fx="pop" data-hide="1"><circle cx="306" cy="398" r="14" fill="var(--green)" /><path d="M300.4 398.3L304.9 402.2L311.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="366" y="332" size="68" /><g data-at="in+1.02" data-fx="pop" data-hide="1"><circle cx="390" cy="398" r="14" fill="var(--green)" /><path d="M384.4 398.3L388.9 402.2L395.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="450" y="332" size="68" /><g data-at="in+1.05" data-fx="pop" data-hide="1"><circle cx="474" cy="398" r="14" fill="var(--green)" /><path d="M468.4 398.3L472.9 402.2L479.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="534" y="332" size="68" /><g data-at="in+1.08" data-fx="pop" data-hide="1"><circle cx="558" cy="398" r="14" fill="var(--green)" /><path d="M552.4 398.3L556.9 402.2L563.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="618" y="332" size="68" /><g data-at="in+1.11" data-fx="pop" data-hide="1"><circle cx="642" cy="398" r="14" fill="var(--green)" /><path d="M636.4 398.3L640.9 402.2L647.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="702" y="332" size="68" /><g data-at="in+1.14" data-fx="pop" data-hide="1"><circle cx="726" cy="398" r="14" fill="var(--green)" /><path d="M720.4 398.3L724.9 402.2L731.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g><icon name="file-text" x="786" y="332" size="68" /><g data-at="in+1.17" data-fx="pop" data-hide="1"><circle cx="810" cy="398" r="14" fill="var(--green)" /><path d="M804.4 398.3L808.9 402.2L815.9 394.1" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" /></g>
[right]
note @m1 39 files, and 39 checks ;; @m2 Every one of them passed
note @m3 Nothing counts to 40 ;; @m4 So nothing can tell you that one is missing
image report 1:1 w=280
--- @log
# It happened twice, and customers noticed first
svg h=340
<rect x="0" y="150" width="1257" height="64" style="fill:var(--building)" data-at="none" data-fx="grow" /><rect x="1261" y="150" width="419" height="64" fill="var(--marker)" data-at="al" data-fx="grow" data-hide="1" /><text data-at="none" data-fx="fade" x="24" y="194">Nothing watches for a missing file: 273 days</text><text data-at="al" data-fx="fade" x="1284.5479452054794" y="194" font-weight="500">A new alert</text><text data-at="al" data-fx="fade" x="1260.5479452054794" y="262" class="ax">October 1</text><text x="0" y="262" class="ax">January 1</text><g data-at="feb" data-fx="fade"><path d="M221 96V150" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><circle cx="221" cy="96" r="11" fill="var(--text)" /><text x="212.93150684931504" y="34" font-weight="500">February 18</text><text x="248.93150684931504" y="84">A bank has an outage</text></g><text data-at="f4" data-fx="fade" x="212.93150684931504" y="320">First complaint: 4 days later</text><g data-at="jul" data-fx="fade"><path d="M865 96V150" stroke="var(--text)" stroke-width="4" fill="none" aria-hidden="true" /><circle cx="865" cy="96" r="11" fill="var(--text)" /><text x="857.3150684931506" y="34" font-weight="500">July 8</text><text x="893.3150684931506" y="84">A bank changes its address</text></g><text data-at="j6" data-fx="fade" x="857.3150684931506" y="320">First complaint: 6 days later</text>
note @cu 455 customers had a day missing ;; @cm And nothing at Polar told anybody
```

But a sample isn't your only evidence. You also read Polar's log of incidents, and that's where you find February 18. Think about what the check does. [in] A file arrives, and the check looks inside it. [m1] 39 files, 39 checks, [m2] and they all pass. [gone] The 40th file can't fail the check, because it isn't there. [m3] Does anything count to 40? You ask the data manager, and the answer's no. [m4] Nothing at Polar knows how many files to expect.

[log] And it wasn't just once. [feb] In February, one bank had an outage, and no file went out. [f4] Customers started to complain four days later. [jul] In July, another bank changed the address that it sends to, [j6] and that time it took six days. [cu] In all, 455 customers had a day missing from their books, [cm] and they told Polar, instead of the other way round. [none] So for 273 days, nothing watched for a missing file. [al] On October 1, Polar added an alert that does.

## A clean test, and a qualified opinion (design)

```screen
# Did the check fail? No, and that's the problem
[left 64]
table
- @v1 Did the check work? | <@v1a Every night
- @v2 Would it ever see a missing file? | <@v2a No
- @v3 Do customers compare with the bank? | <@v3a Once a month
- (hl@v4) @v5 When does Polar promise the data? | <@v3b By 6 a.m. the next day
[right]
image sql-table-join 1:1 w=390
--- @rep
# No exceptions, and still a qualified opinion
doc In the report, for criterion PI1.2
- @e1 Result of testing the import check | No exceptions noted
- (hl@e2h) Opinion on the design | @e2 Qualified
- (hl@e3h) Opinion on how the controls operated | @e3 Qualified
note @e4 The description has to change, too ;; @e5 Add both incidents, and the new alert
```

So is it a bad day, or bad design? [v1] Did the check work? [v1a] Yes, every night. [v2] And if it works perfectly, forever, would it ever see a file that didn't come? [v2a] No. So that's a design deficiency. There's a control missing. Now, management has an answer to that. [v3] Customers are supposed to compare their books with the bank. It's right there in the description, [v3a] once a month. Does that save the design? [pause 1.2] [v5] Look at the promise. [v3b] It's six o'clock the next morning. [v4] A check that comes a month later can't keep it.

[rep] So here's how it ends. The criterion is {PI1.2|P I one point two}, which is about inputs that are complete and accurate, and for nine months, there was nothing to make sure that they were complete. [e1] The import check's result still says, "No exceptions noted," because it did what it was built to do. [e2] But the opinion on the design is qualified, [e2h] for that one criterion. [e3] And in a Type 2 report, so is the opinion on how the controls operated. [e3h] Why not adverse? Because the problem stays inside one criterion. [e4] And the description isn't finished, either. [e5] It needs both incidents, and the new alert.

## What would have caught it (seq)

```screen
# Number the files, and know when each one is due
svg h=500
<g><rect x="14" y="8" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="60" y="80" text-anchor="middle" font-weight="500">139</text></g><g><rect x="184" y="8" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="230" y="80" text-anchor="middle" font-weight="500">140</text></g><rect x="354" y="8" width="92" height="116" rx="8" fill="var(--marker)" data-at="g2" data-fx="fade" data-hide="1" /><g data-at="g1" data-fx="fade"><rect x="524" y="8" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="570" y="80" text-anchor="middle" font-weight="500">142</text></g><text data-at="g3" data-fx="fade" x="760" y="60" font-weight="500">142 waits, until somebody finds 141</text><text x="760" y="106" class="ax">A gap in the numbers</text><path class="gr" d="M0 160L1680 160" fill="none" /><g><rect x="14" y="192" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="60" y="264" text-anchor="middle" font-weight="500">139</text></g><g><rect x="184" y="192" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="230" y="264" text-anchor="middle" font-weight="500">140</text></g><g data-at="u1" data-fx="fade"><rect x="354" y="192" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="400" y="264" text-anchor="middle" font-weight="500">140</text></g><text data-at="u2" data-fx="fade" x="760" y="244" font-weight="500">140 came twice, so the second one is rejected</text><text x="760" y="290" class="ax">The same number again</text><path class="gr" d="M0 344L1680 344" fill="none" /><g><rect x="14" y="376" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="60" y="448" text-anchor="middle" font-weight="500">139</text></g><g><rect x="184" y="376" width="92" height="116" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="230" y="448" text-anchor="middle" font-weight="500">140</text></g><rect x="354" y="376" width="92" height="116" rx="8" fill="var(--marker)" data-at="n1" data-fx="fade" data-hide="1" /><rect x="524" y="376" width="92" height="116" rx="8" fill="var(--marker)" data-at="n1" data-fx="fade" data-hide="1" /><text data-at="n3" data-fx="fade" x="760" y="428" font-weight="500">A schedule says when 141 is due</text><text data-at="n2" data-fx="fade" x="760" y="474" class="ax">No next file, so no gap to see</text>
```

What would've caught it? One good control is to number the files. Each bank counts its own. [g1] So if 142 comes in right after 140, [g2] there's a gap, [g3] and 142 waits until somebody finds 141. [u1] It works on a file that comes twice, too. [u2] The second 140 gets rejected, so nobody's transactions are posted two times. But there's something it can't see. [n1] Say that a bank just stops sending, like the one in July. [n2] No next file ever comes, so there's no gap to notice. [n3] That's why you also need a schedule that says when each file's due, and an alert when it's late. The alert that Polar added does that part.

## A test that nobody ran (restore)

```screen
# Three criteria for availability
cards h=180
- @a1 ![soc-trust-boundary] :gauge: A1.1 ;; Is there enough capacity?
- @a2 ![disaster-hot-site] :database-backup: A1.2 ;; Are there backups, and a place to recover?
- @a3 ![signs-report] :circle-play: A1.3 ;; Did anybody try it?
small @rq Polar restores a database every quarter, checks it, and the director signs.
--- @qs
# One of the four restore tests has no record
svg h=330
<text x="0" y="40" font-weight="500">January to March</text><rect x="0" y="74" width="300" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="28" y="124" class="ax" style="font-family:'Source Serif 4',serif">Restore test</text><path class="gr" d="M28 160H272M28 190H220M28 272H272" fill="none" /><path transform="translate(40 262) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p1" data-fx="fade" /><text x="430" y="40" font-weight="500">April to June</text><rect x="430" y="74" width="300" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="458" y="124" class="ax" style="font-family:'Source Serif 4',serif">Restore test</text><path class="gr" d="M458 160H702M458 190H650M458 272H702" fill="none" /><rect x="430" y="74" width="300" height="230" rx="8" fill="var(--marker)" data-at="p2" data-fx="fade" data-hide="1" /><text data-at="p2" data-fx="fade" data-hide="1" x="580" y="204" text-anchor="middle" font-weight="500">No record</text><text x="860" y="40" font-weight="500">July to September</text><rect x="860" y="74" width="300" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="888" y="124" class="ax" style="font-family:'Source Serif 4',serif">Restore test</text><path class="gr" d="M888 160H1132M888 190H1080M888 272H1132" fill="none" /><path transform="translate(900 262) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p3" data-fx="fade" /><text x="1290" y="40" font-weight="500">October to December</text><rect x="1290" y="74" width="300" height="230" rx="8" fill="#ffffff" style="filter:drop-shadow(0 6px 17px rgb(28 30 33 / 14%))" /><text x="1318" y="124" class="ax" style="font-family:'Source Serif 4',serif">Restore test</text><path class="gr" d="M1318 160H1562M1318 190H1510M1318 272H1562" fill="none" /><path transform="translate(1330 262) scale(1.7)" d="M0 0c8 -26 16 -26 14 -4c-2 16 10 10 16 -6c4 -12 12 -8 8 4c-3 12 8 8 18 -4" fill="none" stroke="var(--text)" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" data-at="p3" data-fx="fade" />
note @wh They were moving to a new backup tool ;; @wi So the team counted a bigger test, on May 17, and never wrote it down
text @od One miss is too many for a quarterly control
```

Now the second control. This one's about availability, and there are three criteria for that. [a1] {A1.1|A one point one} asks if there's enough capacity. [a2] {A1.2|A one point two} asks if there are backups, and somewhere to recover. [a3] And {A1.3|A one point three} asks if anybody tried it. Did you test the recovery plan, and can you really restore from those backups? For that, [rq] Polar restores a database every quarter, checks it, and the director signs the record.

[qs] You pick two quarters. [p1] The first one's there, and it's signed. [p2] And the second one isn't. There's no record at all. So you look at the other two, [p3] and they're both fine. One missing in four. Why? [wh] That spring, they were moving to a new backup tool. [wi] They'd already done a bigger test in May, so the team counted that one, and nobody wrote it down. The control's good, and one quarter, it wasn't done. That's an operating deviation. And for a quarterly control, [od] one miss is too many. So this control did not operate effectively.

## A failed test, and a clean opinion (met)

```screen
# Something else tested the recovery that quarter
[left 52]
cap @dr The yearly exercise, on May 17
stack max=240 The promise: 4 hours
- @ex green 190 3 h 10 min ;; All 6 databases
- @lf gray 50 50 min ;; To spare
[right]
note @o1 Does it count? ;; @o2 In the description, tested by you, and it worked
note @o3 In time? ;; @o4 The same quarter, and a bigger test
image torn-report 1:1 w=280
--- @rr
# An exception, and still a clean opinion
doc In the report, for criterion A1.3
- @s1 Exception noted. For ==@s2 1 of the 4 quarters tested==, no restore test was performed.
- @s3 Opinion on how the controls operated | Unmodified
note @s4 The result does not explain it away ;; @s5 It never says that the yearly exercise made up for it
```

Is the criterion met anyway? You look at every control that Polar has for it, and there's a second one. [dr] Once a year, Polar runs a full exercise. On May 17, it restored all six of its databases from the backups. [ex] It took three hours and ten minutes. The promise is four hours, [lf] so it had 50 minutes to spare. [o1] Can that count? [o2] It's in the description, you tested it by itself, and it worked. [o3] And it came in time, [o4] in the very quarter with the missing test. So recovery was tested in every quarter, and {A1.3|A one point three} is met.

[rr] [s1] The report still says it. "Exception noted. [s2] For one of the four quarters tested, no restore test was performed." [s3] And the opinion is unmodified. [s4] But the result doesn't explain it away. [s5] It doesn't say that the exercise made up for it. That the criterion was met only shows in the opinion.

## The two of them together (recap)

```screen
# The test result and the opinion are two different things
[left 70]
table  | <The bank file | <The restore test
- @z1 The test found | <No exceptions | <1 missing in 4
- @z2 The kind of problem | <Bad design | <A bad day
- @z3 Anything else in time? | <No | <Yes, the exercise
- (hl@z5) @z4 The opinion | <Qualified | <Unmodified
[right]
image servers 1:1 w=350
```

Put the two side by side. [z1] The import check had a clean test. The restore had one missing. [z2] One's bad design, and the other's a bad day. [z3] Then the question that decides it. Did anything else do the job, in time? For the bank files, no. For the restore, yes. [z4] So the clean test ended in a qualified opinion, [z5] and the failed test ended in a clean one. You don't get the opinion from the test results. You get it by asking whether the criterion was met.

## One from the book (question)

Here's one from the chapters. This time it's Bear, and it keeps an eye on how full its servers are. You only have to say which criterion that's about. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Is it about room, or about recovery?
[left 38]
note @k1 They compare use with a forecast ;; @k2 And add more when it passes 75%
note @k3 Nothing has failed ;; @k4 They want room before they need it
image alarm-watch 1:1 w=260
[right]
answers
- @ok A1.1, monitoring and managing processing capacity
- @x1 A1.2, backup processes and recovery infrastructure ;; For when something has failed
- @x3 A1.3, testing of recovery plan procedures ;; Nobody is trying out a recovery
- @x4 Processing integrity, complete and timely processing ;; Another category
```

What are they doing? [k1] Every month, they compare how much they're using with the forecast, [k2] and when it passes 75 percent, they add more. [x4] Processing integrity is tempting, because a full server makes everything late. But that's another category, and it asks if the work came out complete, right, and on time. [x1] {A1.2|A one point two} is about backups, and somewhere to recover, [k3] and nothing's failed here. [x3] {A1.3|A one point three} is trying out the recovery, and nobody's doing that. [k4] They want to have the room before they need it. [ok] So it's {A1.1|A one point one}, managing capacity.

## Where to go next (outro)

So a clean test can hide a hole, and a failed one can still end well. Always ask what the control never looks at. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you sort findings like these. [next] In the next video, 25 people leave Polar, and one month goes very wrong. [date] See you there.
