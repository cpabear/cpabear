---
number: 2.9
title: What a client tells you: // confidentiality and privilege
subtitle: Which drawers of the CPA's cabinet open, and for whom
bear: lantern
links: Legal Duties and Responsibilities: the chapter, its practice questions, and a simulation
---

## Everyone wants to look inside (hook)

```screen
# Four requests for one client's files
[left 44]
image cabinet-guard 4:3 ;; A bear accountant guards a tall filing cabinet from an insurance agent, a tax examiner, and two detectives
[right]
table Who wants it | What they want
- @a Insurance agent | The tax return
- @b The IRS | The worksheets
- @c The IRS | The advice memo
- @d Criminal investigators | The advice memo
```

Hugo is a CPA, and today, he's worried about his filing cabinet. It has the files of Polar Inc., which makes ice cream, and everybody wants to look inside. [a] An insurance agent wants a copy of Polar's tax return. [b] The IRS wants the worksheets that Hugo used to prepare it. [c] It also wants a memo, where Hugo told Polar what he really thought about a big deduction. [d] And then the criminal investigators call. They want that memo, too. [title] In this video, you'll see which drawers open, which ones stay shut, and how Polar can talk to a CPA without anybody listening.

## Two words that sound the same (words)

```screen
# Confidential is not the same as privileged
table | Confidential | Privileged
- @a Whose is it? | @a1 Hugo's duty | @a2 Polar's right
- @b How much is covered? | @b1 Almost everything | @b2 Very little
- @c Can a summons open it? | @c1 Yes | @c2 No
```

First, two words that sound the same, and aren't. [a] Confidential is about [a1] what Hugo has to do. He can't go around talking about his clients. Privileged is about [a2] what Polar can do. It can refuse to hand something over, even in court. [b] Almost everything in that cabinet is confidential. [b1] That covers a lot. [b2] But very little of it is privileged, because federal law has no general privilege for what you tell your accountant. That surprises people, because they think it works the way it does with a lawyer. [c] And here's why it matters. If the IRS sends a valid summons, [c1] confidential isn't enough to say no. [c2] Privileged is.

## The insurance agent (agent)

```screen
# The top drawer needs Polar's written consent
svg h=640
<path d="M40 16H540V616H40ZM40 216H540M40 416H540" fill="none" stroke="var(--text)" stroke-width="5" stroke-linejoin="round" /><path d="M20 12H560M74 632H124M456 632H506" fill="none" stroke="var(--text)" stroke-width="14" stroke-linecap="round" />
<path d="M543 116H576M543 316H576M543 516H576" fill="none" stroke="var(--text)" stroke-width="12" />
<text x="290" y="128" text-anchor="middle">Polar's tax return</text>
<text x="290" y="328" text-anchor="middle">Hugo's worksheets</text>
<text x="290" y="528" text-anchor="middle">The advice memo</text>
<g data-at="yes!"><path d="M572 126V50H622V64H668V126ZM620 126V64M682 126V42H732V56H776V126" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M545 100H800V196H545Z" fill="var(--tint)" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /><path d="M803 148H836" fill="none" stroke="var(--green)" stroke-width="12" /></g>
<text data-at="ask" x="910" y="106" font-weight="500">The insurance agent</text>
<text data-at="shut!" x="910" y="158" class="ax">Shut, until Polar consents in writing</text>
--- @ex
# When does Hugo need Polar's consent?
table The reason to share | Written consent?
- @e1 To file the return | Not needed
- @e2 Others in the firm work on it | Not needed
- @e3 A court orders it | Not needed
- @e4 A favor for the agent | ==@e4 Needed==
note @f If the files are stolen ;; 500 customers or more, unencrypted: ==@f2 tell the FTC within 30 days==
```

Let's start with the easy one. [ask] The insurance agent says, "Polar wants a quote. They told you on the phone that it's fine." And they did. [shut] It still isn't enough. Hugo needs Polar's consent, and he needs it in writing. [yes] Once Polar signs, the drawer opens. If he sends the return without it, he can owe a penalty, and it can even be a crime. [ex] There are a few times when he doesn't have to ask. [e1] He can use the information to file the return, of course. [e2] Other people in his firm can see it, if they work on it. [e3] And he can answer a court order. [e4] A favor for an insurance agent isn't on that list. [f] He has to keep the files safe, too. If somebody steals a laptop with 500 customers or more on it, and it isn't encrypted, [f2] he has 30 days to tell the {FTC|F T C}.

## The IRS asks nicely (civil)

```screen
# In a civil exam, advice stays shut
svg h=640
<path d="M40 16H540V616H40ZM40 216H540M40 416H540" fill="none" stroke="var(--text)" stroke-width="5" stroke-linejoin="round" /><path d="M20 12H560M74 632H124M456 632H506" fill="none" stroke="var(--text)" stroke-width="14" stroke-linecap="round" />
<path d="M543 116H576M543 316H576M543 516H576" fill="none" stroke="var(--text)" stroke-width="12" />
<text x="290" y="128" text-anchor="middle">Polar's tax return</text>
<text x="290" y="328" text-anchor="middle">Hugo's worksheets</text>
<text x="290" y="528" text-anchor="middle">The advice memo</text>
<g data-at="o!"><path d="M572 326V250H622V264H668V326ZM620 326V264M682 326V242H732V256H776V326" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M545 300H800V396H545Z" fill="var(--tint)" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /><path d="M803 348H836" fill="none" stroke="var(--green)" stroke-width="12" /></g>
<text data-at="w" x="910" y="306" font-weight="500">The IRS, in a civil exam</text>
<text data-at="o!" x="910" y="358" style="fill:var(--green-text)">Open: it's return preparation</text>
<text data-at="m" x="910" y="506" font-weight="500">The IRS, in a civil exam</text>
<text data-at="s!" x="910" y="558" class="ax">Shut: it's tax advice</text>
--- @small
# What the CPA's privilege covers is small
table Does it cover this? |
- @k1 Tax advice, in a civil matter | Yes
- @k2 Preparing a return | No
- @k3 Writing that promotes a tax shelter | No
```

Now the IRS. It's a normal exam of Polar's return, so this is a civil matter, not a criminal one. [w] The examiner asks for the worksheets first. [o] That drawer opens. Hugo made those to prepare the return, and preparing a return was never protected. [m] Then the examiner asks for the memo. [s] That one stays shut. It's tax advice, and there's a special rule for that. It's called the tax practitioner privilege, and it gives tax advice from a CPA the same protection that it would get from an attorney. So Polar can say no. [small] But look at how small it is. [k1] It's for tax advice, in a civil tax matter, with the IRS or in federal court. [k2] It doesn't cover preparing a return. [k3] And it doesn't cover anything in writing that promotes a tax shelter.

## The IRS stops being nice (criminal)

```screen
# In a criminal case, the same memo opens
svg h=640
<path d="M40 16H540V616H40ZM40 216H540M40 416H540" fill="none" stroke="var(--text)" stroke-width="5" stroke-linejoin="round" /><path d="M20 12H560M74 632H124M456 632H506" fill="none" stroke="var(--text)" stroke-width="14" stroke-linecap="round" />
<path d="M543 116H576M543 316H576M543 516H576" fill="none" stroke="var(--text)" stroke-width="12" />
<text x="290" y="128" text-anchor="middle">Polar's tax return</text>
<text x="290" y="328" text-anchor="middle">Hugo's worksheets</text>
<text x="290" y="528" text-anchor="middle">The advice memo</text>
<g><path d="M572 326V250H622V264H668V326ZM620 326V264M682 326V242H732V256H776V326" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M545 300H800V396H545Z" fill="var(--tint)" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /><path d="M803 348H836" fill="none" stroke="var(--green)" stroke-width="12" /></g>
<g data-at="o2!"><path d="M572 526V450H622V464H668V526ZM620 526V464M682 526V442H732V456H776V526" fill="none" stroke="var(--green)" stroke-width="4" stroke-linejoin="round" /><path d="M545 500H800V596H545Z" fill="var(--tint)" stroke="var(--green)" stroke-width="5" stroke-linejoin="round" /><path d="M803 548H836" fill="none" stroke="var(--green)" stroke-width="12" /></g>
<text x="910" y="306" font-weight="500">The IRS, two months ago</text>
<text x="910" y="358" class="ax">Open already</text>
<text data-at="crim2" x="910" y="506" font-weight="500">The criminal investigators</text>
<text data-at="o2!" x="910" y="558" style="fill:var(--green-text)">Open: the privilege is gone</text>
--- @try
# Polar tries two more ways to keep it shut
table Polar says | Does it work?
- @t1 "Our state protects it" | @t1b Not in a federal tax case
- @t2 "The Fifth Amendment protects us" | @t2b Not from a summons to Hugo
```

Two months later, the exam turns into a criminal investigation. [crim2] The investigators ask for the same memo. Same drawer, same piece of paper. [o2] And this time, it opens. That privilege is only for civil matters, so as soon as it's criminal, it's gone. [try] Polar tries two more things. [t1] It says, "Our state has an accountant privilege." Many states do. [t1b] But it generally doesn't count in a federal tax matter. [t2] Then the owner says, "What about the Fifth Amendment? You can't make me testify against myself." [t2b] That's true, but nobody's asking the owner to say anything. The summons goes to Hugo. The Supreme Court said so in 1973.

## The auditor's notes (young)

```screen
# In 1984, the Supreme Court opened an auditor's drawer
[left 54]
doc Summons ;; From the IRS, to the auditor
- @f All files on | One oil company
- (hl@n2) @n Including | Notes on its tax risk
- @p Protected? | No
[right]
table tight Who owns it? |
- @h Hugo's worksheets | Hugo
- @r Polar's receipts | Polar
```

Maybe Hugo can say, "But these are my own notes." An accounting firm tried that. It was called Arthur Young, and it audited an oil company. The IRS found some questionable payments, and it sent the auditor a summons. [f] It wanted all of the files on that company. [n] And that included the auditor's private notes [n2] on how much tax the company might still owe. The company said, "Don't give them up." It went to the Supreme Court, in 1984. [p] And there was no protection for them. An auditor works for the public, too, and not only for the client. So it didn't matter who owned the notes. [h] Hugo's worksheets do belong to Hugo. The IRS can still get them. [r] And Polar's own receipts belong to Polar, so he has to give them back when it asks, even if it never paid his bill.

## Call the attorney first (kovel)

```screen
# In a criminal case, the attorney hires the CPA
svg h=640
<g data-at="pol"><icon name="ice-cream-cone" x="230" y="20" size="96" /><text x="230" y="172" text-anchor="middle" font-weight="500">Polar</text></g>
<g data-at="att"><path d="M330 72H720" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round" /><icon name="scale" x="840" y="20" size="96" /><text x="840" y="172" text-anchor="middle" font-weight="500">Its attorney</text></g>
<g data-at="cpa"><path d="M960 72H1350" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round" /><icon name="calculator" x="1450" y="20" size="96" /><text x="1450" y="172" text-anchor="middle" font-weight="500">A new CPA</text></g>
<text data-at="hire!" x="1150" y="50" text-anchor="middle" class="ax">hires</text>
<g data-at="priv!"><path d="M150 216V250H1530V216" fill="none" stroke="var(--green)" stroke-width="6" stroke-linejoin="round" /><text x="840" y="316" text-anchor="middle" style="fill:var(--green-text)">Privileged, even in a criminal case</text></g>
<g data-at="hugo"><icon name="archive" x="840" y="420" size="96" /><text x="840" y="566" text-anchor="middle" font-weight="500">Hugo</text><text x="840" y="614" text-anchor="middle" class="ax">He prepared the returns, so he stays outside</text></g>
```

So how can Polar get help with its numbers, and keep it private? [pol] When the investigators call, it shouldn't call Hugo first. [att] It should call an attorney. The attorney can't read a balance sheet very well, [cpa] so the attorney hires a CPA to explain it, the way that you'd hire a translator. [priv] Now, what Polar tells that CPA is covered by the attorney's privilege, and that one works in criminal cases, too. It's called a Kovel arrangement, after a case from 1961. The order matters. [hire] The attorney hires the CPA, and the work has to help the attorney give legal advice. [hugo] It should be a new CPA, because Hugo prepared the returns, and that isn't legal advice. He stays outside.

## Open or shut? (try)

```screen
# Does Hugo's drawer open, or stay shut?
table Who's asking | For what | The drawer
- @a A lender, with a yes by phone | The tax return | @a2! Shut
- @b The IRS, in a civil exam | An email of tax advice | @b2! Shut
- @c The IRS, in a civil exam | The return worksheets | @c2! Open
- @d Polar, which owes Hugo $2,000 | Its own receipts | @d2! Open
countdown
```

Your turn. Here are four more requests for Hugo. [a] A lender wants the tax return, and Polar said yes on the phone. [b] The IRS, in a civil exam, wants an email where Hugo gave tax advice. [c] In the same exam, it wants the return worksheets. [d] And Polar wants its own receipts back, but it still owes Hugo $2,000. Open, or shut? [stop] Stop the video here, and work it out. [pause 8] [a2] The first one's shut, because it isn't in writing. [b2] The second is shut, because it's tax advice in a civil matter. [c2] The worksheets are open. [d2] And the receipts go back to Polar. Hugo can ask for his money some other way.

## All of it on one screen (recap)

```screen
# What opens the drawer?
recap
- @r1 Anybody else asks | @r1b Written consent
- @r2 IRS, civil, tax advice | @r2b Stays shut
- @r3 IRS, civil, return worksheets | @r3b Opens
- @r4 Criminal case | @r4b Both open
- @r5 A CPA hired by the attorney | @r5b Stays shut, even then
```

Here's the whole cabinet. [r1] If anybody else asks, [r1b] get written consent. [r2] If the IRS wants tax advice in a civil matter, [r2b] it stays shut. [r3] Return worksheets [r3b] open. [r4] In a criminal case, [r4b] both of them open. [r5] And if the attorney hired the CPA to help, [r5b] it stays shut, even then.

## Your turn (question)

Now one from the book. Grizzly is under a criminal investigation, and there are four sets of papers. Look for the only one that still has some protection. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Look for the attorney
[left 45]
table tight
- @k The case | Criminal
- @g The CPA's privilege | Gone
- @s The state's | No help
- (total) @l The attorney's | Still there
[right]
answers
- @x1 A tax advice memo its own CPA... ;; Only in civil matters
- @x2 The workpapers its CPA used... ;; Never protected
- @x3 Its letters to its CPA, in a state... ;; Not in a federal case
- @ok Its statements to a CPA its attorney... ;; The attorney's privilege
```

[k] It's a criminal case. [g] So the privilege for a CPA's tax advice is gone, [s] and the state's doesn't help. [l] That leaves the attorney's. [ok] It's the statements to the CPA that the attorney hired. Now the others. [x1] The advice memo would be safe in a civil exam, but not here. [x2] The workpapers were for preparing returns, and those are never protected. [x3] And the letters are protected by the state, but this is a federal investigation.

## Where to go next (outro)

So before a drawer opens, ask who wants it, what it is, and if the case is civil or criminal. [links] You'll find the chapter on cpabear.com, for free, with practice questions, and a simulation where you fix a memo about requests like these. [next] In the next video, somebody signs a contract for a company, and nobody at the company said yes. We'll see when it has to pay anyway. [date] See you there.
