---
uid: reg-legal-duties-and-responsibilities
description: "A CPA's liability to clients and third parties, negligence and fraud, and confidentiality. Free REG chapter with practice questions."
---

# Legal Duties and Responsibilities

## Introduction {/* #introduction */}

<Picture name="edith" />

When a CPA agrees to prepare a return or give tax advice, the engagement creates legal duties beyond the tax rules themselves. A client who is harmed by poor work can sue under **contract** or **tort** law, and in some states so can third parties who relied on the work. Separate rules protect what the client tells the CPA: confidentiality duties, privacy laws, and a limited privilege for tax advice. The REG blueprint frames these topics from the tax return preparer's point of view, and so does this chapter. (Liability under the federal securities laws is not in the REG blueprint, so it is not covered here.)

---

## Liability to Clients {/* #liability-to-clients */}

A client can base a claim on three theories. They differ in what the client must prove and in the damages available.

### Breach of Contract {/* #breach-of-contract */}

The engagement letter defines what the CPA promised to do. A client may sue if the CPA fails to do it, for example by missing a filing deadline or failing to perform agreed services. The client must prove the contract, the CPA's breach, and resulting **damages**.

> **Example:** Polar Co. engages a CPA firm to file its corporate return by the April 15 due date. The firm misses the deadline, and Polar Co. owes \$25,000 of late-filing penalties. Polar Co. can recover the penalties as damages. It generally cannot recover the tax itself, which it owed anyway.

<MultipleChoice id="MCQ-REG-00080">

For a \$6,000 fee, a CPA firm agreed to prepare Grizzly Inc.'s return and file it by the due date. Grizzly gave the firm the \$80,000 of tax correctly shown on the return to send with it. The firm filed the return and paid the tax three months late, and the IRS assessed \$12,000 of penalties. What amount of damages can Grizzly most likely recover for breach of contract?

- \$6,000
  > This refunds the fee. Contract damages put Grizzly where it would have been had the firm performed, and Grizzly would have paid the fee either way. The loss the breach caused is the penalties.
- [o] \$12,000
  > Grizzly owes the penalties only because the firm missed the deadline, so they are the damages the breach caused.
- \$80,000
  > This is the tax itself. Grizzly owed it whether or not the return was filed on time, so the breach did not cause it.
- \$92,000
  > This adds the tax to the penalties. Only the penalties resulted from the breach; the \$80,000 of tax was owed anyway.

To recover for breach of contract, Grizzly must prove the contract, the firm's breach, and resulting damages. The engagement required filing by the due date, and the firm missed it by three months. Damages are the loss the breach caused: the \$12,000 of penalties. The \$80,000 of tax was owed whether or not the firm performed, and Grizzly would have paid the \$6,000 fee in any event, so neither is recoverable.

```drawing
id: FIG-REG-00767
# Grizzly recovers only what the late filing cost it
text: A bar. What Grizzly paid: $12,000 (penalties), $80,000 (tax, owed in any event) and $6,000. The $6,000 is the fee, which Grizzly would have paid in any event too.
stack max=98000 What Grizzly paid
- green 12000 __$12,000__ ;; Penalties
- gray 80000 $80,000 ;; Tax, owed in any event
- gray 6000 $6,000
small The $6,000 is the fee, which Grizzly would have paid in any event too.
```

</MultipleChoice>

### Negligence {/* #negligence */}

<Picture name="dominoes" />

Negligence is the most common claim against tax preparers. The client must prove four elements:

1. **Duty:** the CPA owed the client a duty to perform with the skill and care of a reasonably competent tax practitioner.
2. **Breach:** the CPA failed to meet that standard.
3. **Causation:** the failure was the proximate cause of the client's loss.
4. **Damages:** the client suffered an actual loss.

The standard is reasonable competence, not perfection. Evidence that the CPA ignored Circular 230, professional standards, or the firm's own procedures helps show a breach.

> **Example:** Kodiak Partners' CPA fails to make a time-sensitive election that the facts clearly called for. As a result, the partners lose deductions and pay \$12,000 more tax than they would have. The CPA may be liable in negligence for that extra tax, because the partners would not have owed it if the work had been done properly.

```drawing
id: FIG-REG-00026
# Kodiak Partners needs all four elements
text: Four questions in order. The CPA owed the partners a duty as clients, breached it by missing the election, and so cost them deductions. The damages are the $12,000 of extra tax. A no to any question ends the claim. If all four are yes, the CPA may be liable for the $12,000.
slide: reg/2.7/parts
fork
- Did the CPA owe a duty? ;; The partners were its clients | No > No claim
- Did the CPA breach it? ;; It missed the election | No > No claim
- Did that cause the harm? ;; The partners lost deductions | No > No claim
- Was there an actual loss? ;; $12,000 of extra tax | No > No claim
- (end) The CPA may be liable for it
```

<RealExample logos="pwc" title="An auditor found negligent">

<Picture name="failed-bank" />

The same four elements decide a claim against an auditor. Colonial Bank failed in August 2009, after a fraud by its largest customer and some of the bank's own employees that its auditor, PwC, had missed for years. The FDIC, which had taken over the bank, sued PwC in the bank's place. In December 2017, a federal judge found PwC negligent, and in July 2018 the judge [ordered it to pay \$625 million](https://www.housingwire.com/wp-content/uploads/media/files/Editorial/Documents/FDIC-TBW-Colonial-decision.pdf). PwC [settled for \$335 million](https://www.fdic.gov/news/press-releases/2019/pr19019.html) in March 2019, before any appeal was decided.

</RealExample>

<MultipleChoice id="MCQ-REG-00081">

Panda Industries' CPA negligently left a \$30,000 deduction off Panda's return. Panda filed an amended return, received the full refund with interest, and incurred no other cost. Which of the following elements of a negligence claim against the CPA will Panda most likely be unable to prove?

- A duty owed to Panda
  > The engagement created a duty to perform with the skill and care of a reasonably competent tax practitioner.
- A breach of that duty
  > Leaving a deduction that the facts clearly supported off the return falls short of reasonable competence, so the breach can be shown.
- Proximate cause
  > Causation links the breach to a loss. The CPA's error would have caused any loss here; the problem is that no loss resulted.
- [o] Actual damages
  > The amended return recovered the full refund with interest, and Panda incurred no other cost, so it suffered no actual loss to recover.

Negligence requires duty, breach, causation, and damages. The CPA owed Panda a duty of reasonable care and breached it by omitting a clearly available deduction. But negligence law compensates actual losses, and the amended return made Panda whole: it received the refund with interest and incurred no other cost. Without damages, the claim fails, even though the CPA's work fell below the standard.

</MultipleChoice>

### Fraud and Constructive Fraud {/* #fraud-and-constructive-fraud */}

**Fraud** requires proof that the CPA made a **material misrepresentation** of fact, **knowing it was false** (scienter) or with reckless disregard for the truth, with **intent** that the client rely on it, that the client **justifiably relied**, and that the client suffered **damages**. **Constructive fraud** replaces knowledge with **gross negligence**: a reckless disregard of professional duties that is treated like fraud even though there was no intent to deceive.

Fraud carries two consequences that ordinary negligence does not. The client may recover **punitive damages**, and contract terms that limit the CPA's liability generally do not protect against fraud.

<MultipleChoice id="MCQ-REG-00082">

Polar Co.'s engagement letter with its CPA limits the CPA's liability for any claim to the \$8,000 fee. To keep the engagement, the CPA told Polar that an aggressive tax position was "certain to be upheld," knowing that was false. Polar relied on the statement and took the position. When the IRS disallowed it, Polar incurred \$90,000 of penalties and costs of contesting the IRS's challenge. Polar proves fraud. Which of the following best describes what Polar may recover?

- Only the \$8,000 fee, because the engagement letter caps the CPA's liability
  > Contract terms that limit a CPA's liability generally do not protect against fraud.
- Its \$90,000 of losses, but no punitive damages, because the claim arose from a contract
  > Fraud is a tort, and it allows punitive damages even though the relationship began with an engagement letter.
- [o] Its \$90,000 of losses, plus any punitive damages a court awards
  > A client who proves fraud recovers its actual losses, the liability cap does not apply, and a court may add punitive damages.
- Punitive damages only, because fraud voids the engagement and its fee
  > Punitive damages are added to the client's actual losses, not substituted for them.

Fraud requires a material misrepresentation, made with knowledge of its falsity or reckless disregard for the truth, intended to induce reliance, justifiable reliance, and damages. Polar proved each element. Fraud carries two consequences that negligence does not: contract terms limiting the CPA's liability generally do not apply, and a court may award punitive damages on top of the client's actual losses. Polar therefore recovers its \$90,000 of losses and may also receive punitive damages.

```drawing
id: FIG-REG-00769
# Fraud takes the $8,000 limit away
text: A table. The $8,000 limit, If it were negligence: Applies; Fraud, as proved: Does not apply. Punitive damages, If it were negligence: No; Fraud, as proved: If a court awards them. Polar's losses recovered, If it were negligence: Up to $8,000; Fraud, as proved: $90,000.
table | If it were negligence | Fraud, as proved
- The $8,000 limit | Applies | __Does not apply__
- Punitive damages | No | If a court awards them
- (total) Polar's losses recovered | Up to $8,000 | $90,000
[phone]
table | Negligence | Fraud
- The $8,000 limit | Applies | __Does not__
- Punitive damages | No | Possible
- (total) Losses recovered | Up to $8,000 | $90,000
```

</MultipleChoice>

### Defenses {/* #defenses */}

<Picture name="shield" />

A CPA sued by a client typically argues one or more of the following:

- **No breach:** the work met the standard of a reasonably competent practitioner.
- **No causation:** the loss came from something other than the CPA's work.
- **The client's own fault:** the client withheld information or supplied false information. Depending on the state, this reduces or bars recovery (comparative or contributory negligence).
- **In pari delicto ("in equal fault"):** when senior management of a client company orchestrated the fraud itself, courts may bar the company from recovering against the accountant. In the Colonial Bank litigation, for example, *in pari delicto* barred claims brought by the bank's parent company, even while the FDIC could still sue as receiver for the failed bank.
- **Statute of limitations:** the claim was filed too late.

The client's own fault can matter as much as the CPA's. Say that a client sends its CPA the wrong sales numbers, the CPA uses them without a question, and the mistake costs the client \$40,000. A court finds the CPA 70% at fault and the client 30%. Under comparative negligence, the rule in most states, the client recovers 70% of its loss. Under contributory negligence, which a few states keep, any fault of its own ends the claim.

```drawing
id: FIG-REG-00027
# The same fault, under two rules
text: The client's loss is $40,000, and 30% of the fault is its own. Under comparative negligence, it recovers $28,000. Under contributory negligence, it recovers nothing.
slide: reg/2.7/fault/2
stack max=40000 Comparative: most states
- green 28000 $28,000 ;; The CPA's 70%
- (hatch) 12000 $12,000 ;; The client's 30%
stack max=40000 Contributory: a few states
- (hatch) 40000 $0 ;; Any fault of its own ends the claim
```

<MultipleChoice id="MCQ-REG-00083">

In Grizzly Inc.'s negligence suit against its CPA over \$40,000 of penalties, the court finds that the CPA negligently failed to follow up on an obvious gap in Grizzly's sales records and that Grizzly's controller negligently withheld invoices the CPA had asked for. The state follows contributory negligence. What is the most likely result?

- [o] Grizzly recovers nothing, because its own negligence contributed.
  > Under contributory negligence, a client whose own negligence contributed to its loss is barred from recovering at all.
- Grizzly recovers \$40,000 reduced by its percentage of fault.
  > This is the comparative negligence rule, which reduces recovery by the client's share of fault. This state follows contributory negligence instead.
- Grizzly recovers the full \$40,000, because the CPA was also negligent.
  > The CPA's negligence would make it liable if Grizzly were blameless. Under contributory negligence, Grizzly's own fault bars the claim.
- Grizzly recovers only the fee it paid the CPA for the return.
  > Negligence damages are the client's actual loss, not a refund of the fee, and here the client's own negligence bars even that.

A client's own fault is a defense to a negligence claim, and its effect depends on the state. Under contributory negligence, any negligence by the client that contributed to the loss bars recovery entirely. Under comparative negligence, followed by most states, the client's recovery is reduced by its share of fault. Grizzly withheld the invoices the CPA requested, and the state follows contributory negligence, so Grizzly recovers nothing even though the CPA was also negligent.

</MultipleChoice>

### The Scope of the Engagement {/* #the-scope-of-the-engagement */}

<Picture name="contract" />

A CPA's duty to a client reaches as far as the work the CPA agreed to do, which is why a written **engagement letter** matters. It states the services, the returns and periods covered, what the client must provide, and what the CPA will not do. A CPA engaged only to prepare tax returns has not agreed to audit the client's books, so the CPA generally has no duty to search for errors or theft beyond what the return work involves.

That limit has an important exception. A CPA who **notices signs of a problem** during the work, such as missing invoices or unexplained payments, must tell the client, even if investigating them is outside the engagement. In *1136 Tenants' Corp. v. Max Rothenberg & Co.*, a New York case from the early 1970s, accountants with no written engagement letter said they had been hired only to write up the client's books. The court held them liable for failing to tell the client about missing invoices they had noted in their working papers, which would have exposed the managing agent's theft. They had charged \$600 a year, and with interest [the judgment came to more than \$237,000](https://static.case.law/ad2d/36/html/0804-02.html). The case shows both points: without a letter, a court decides the scope of the engagement from the evidence, and even a limited engagement carries a duty to report what the CPA sees.

<Picture name="pocket" />

What the CPA owes for staying silent follows from causation. Say that a bookkeeper has already stolen \$30,000 when, in May, the CPA who prepares the client's return notices large checks with no invoices. The CPA tells nobody, and the bookkeeper takes another \$24,000 before the client finds out in November. A warning in May would have stopped only the second amount, so that is the loss the silence caused.

```drawing
id: FIG-REG-00028
# What a warning in May would have stopped
text: The bookkeeper stole $30,000 before the CPA saw the checks in May, and another $24,000 before the client found out in November. The CPA's silence caused only the $24,000.
slide: reg/2.7/duty/4
timeline 0..12
- span gray 0..5 $30,000 stolen
- 5 w=420 May ;; The CPA sees the checks
- span green 5..11 __$24,000__ stolen
- 11 w=330 November ;; The client finds out
```

<MultipleChoice id="MCQ-REG-00084">

Under a signed engagement letter that excludes any audit or verification, a CPA prepares Polar Co.'s return from a trial balance prepared by Polar's bookkeeper. Nothing in the trial balance or in Polar's answers suggests a problem. The bookkeeper had embezzled \$70,000, and Polar sues the CPA for negligence. What is the most likely result?

- [o] Not liable, because detecting theft was outside the engagement and nothing hinted at it
  > The CPA agreed only to prepare the return from the trial balance, and nothing she saw suggested a problem, so she had no duty to search for the theft.
- Liable, because a CPA must detect any material fraud in a client's records
  > A CPA's duty is defined by the engagement. A CPA hired only to prepare a return has not undertaken to audit the books or to search for fraud.
- Liable, because the theft passed through accounts on the return she prepared
  > Preparing a return from a client's trial balance is not an audit of the accounts behind it. The CPA may rely on the client's information unless something suggests a problem.
- Not liable, because a signed engagement letter bars every negligence claim the client could bring
  > An engagement letter defines the CPA's duties; it does not excuse negligence in performing them. The CPA wins here because the theft was outside those duties.

A CPA's duty to a client is defined by the engagement, and Polar's signed letter limited it to preparing the return from the bookkeeper's trial balance, with no audit or verification. A CPA in a limited engagement must report signs of a problem she actually notices, but nothing in the trial balance or Polar's answers suggested one. The CPA therefore breached no duty, and Polar's negligence claim fails.

```drawing
id: FIG-REG-00771
# Two ways the CPA could have been liable, and neither fits
text: Questions in order. Did the CPA agree to look for theft? If yes: The CPA has to look. Did anything hint at theft? If yes: The CPA has to tell Polar. At the end: No duty was breached.
fork
- Did the CPA agree to look for theft? | Yes > The CPA has to look
- Did anything hint at theft? | Yes > The CPA has to tell Polar
- (end) No duty was breached
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00085">

A CPA engaged only to prepare Kodiak Inc.'s return noticed several large checks to an unfamiliar payee with no supporting invoices. She noted them in her working papers but did not tell Kodiak. The office manager who wrote the checks kept stealing for six more months, and Kodiak sues the CPA for negligence. What is the most likely result?

- Not liable, because she was engaged only to prepare the return
  > A limited engagement does not let a CPA ignore what she actually sees. Once she noticed the unexplained checks, she had a duty to tell Kodiak.
- Not liable, because she recorded the checks in her working papers
  > Noting a problem in the working papers does not tell the client about it. In *1136 Tenants*, the accountants had noted the missing invoices too.
- [o] Liable for the losses that a timely warning to Kodiak would have prevented
  > A CPA who notices signs of a problem must tell the client, and her silence caused the thefts that a warning would have stopped.
- Liable for every theft by the office manager, including those before the engagement began
  > Negligence damages are the losses the CPA's breach caused. Thefts that happened before she could have warned Kodiak, including those before the engagement, were not caused by her silence.

A CPA engaged only to prepare a return has no general duty to search for theft, but one who notices signs of a problem during the work must tell the client. The CPA saw large, unexplained checks with no invoices and said nothing, which falls below the standard of a reasonably competent practitioner. Her breach caused the losses that a prompt warning would have prevented, the thefts over the following months, but not the thefts that had already happened.

```drawing
id: FIG-REG-00772
# She answers for the thefts after she saw the checks
text: A timeline. She sees the checks: And says nothing to Kodiak. Six months later: The thefts end. A period: Thefts before: not hers. A period: Thefts after: she is liable.
timeline 0..10
- 4 w=420 She sees the checks ;; And says nothing to Kodiak
- 9.4 w=330 Six months later ;; The thefts end
- span gray 0.4..4 Thefts before: not hers
- span green 4..9.4 Thefts after: __she is liable__
```

</MultipleChoice>

---

## Liability to Third Parties {/* #liability-to-third-parties */}

A lender, investor, or buyer who relies on a CPA's work may also suffer a loss. Because the third party has no contract with the CPA, courts limit who can sue for **negligence**. Three approaches have developed:

| Approach | Who Can Sue the CPA for Negligence |
|---|---|
| **Ultramares (privity or near privity)** | Only a third party meeting all three modern near-privity prongs: the CPA knew the work was for a particular purpose, knew the specific party intended to rely, and engaged in **linking conduct** showing the CPA understood that reliance. The narrowest approach |
| **Restatement (Second) of Torts (foreseen users)** | A person or limited group the CPA knew would receive and rely on the work, even if the CPA did not know their identity, in the transaction the CPA knew about or a substantially similar one. The majority approach |
| **Foreseeable users** | Anyone the CPA could reasonably foresee would rely on the work. The broadest approach, followed by few states |

> **Example:** Kodiak Inc. tells its CPA that it will give its tax returns and financial statements to "a bank" to support a loan application, though it has not chosen the bank. First National Bank lends in reliance on the returns, which contain a negligent error. Under the Restatement approach, the bank is a foreseen user and may sue. Under Ultramares, it may not, because the CPA did not know the bank's identity or engage in conduct linking the CPA to that bank.

```drawing
id: FIG-REG-00029
# Each approach lets in more people
text: Three circles, one inside the other. The smallest is Ultramares, for a reader the CPA knew and dealt with. The Restatement adds a group the CPA knew about, such as "a bank", so First National Bank is inside it. The largest takes in anyone the CPA could have foreseen.
slide: reg/2.8/rings/2
svg h=600
<g><circle cx="300" cy="298" r="290" fill="none" stroke="var(--quiet)" stroke-width="4" /><path d="M500 88H680" fill="none" stroke="var(--line)" stroke-width="3" /></g>
<g><circle cx="300" cy="386" r="202" fill="var(--page)" stroke="var(--text)" stroke-width="4" /><path d="M484 303H680" fill="none" stroke="var(--line)" stroke-width="3" /></g>
<g><circle cx="300" cy="476" r="112" fill="var(--tint)" stroke="var(--green)" stroke-width="5" /><path d="M412 476H680" fill="none" stroke="var(--line)" stroke-width="3" /></g>
<g><text x="300" y="490" text-anchor="middle">Known</text><text x="710" y="470" font-weight="500">Ultramares</text><text class="ax" x="710" y="520">A bank the CPA knew and dealt with</text></g>
<g><text x="300" y="290" text-anchor="middle">Foreseen</text><text x="710" y="298" font-weight="500">The Restatement</text><text class="ax" x="710" y="348">"A bank": First National Bank is inside</text></g>
<g><text x="300" y="110" text-anchor="middle">Foreseeable</text><text x="710" y="82" font-weight="500">Foreseeable users</text><text class="ax" x="710" y="132">A lender nobody had mentioned</text></g>
[phone]
svg h=900 w=820
<g><circle cx="410" cy="450" r="405" fill="none" stroke="var(--quiet)" stroke-width="4" /><text x="410" y="110" text-anchor="middle" font-weight="500">Foreseeable users</text><text class="ax" x="410" y="156" text-anchor="middle">A lender nobody</text><text class="ax" x="410" y="200" text-anchor="middle">had mentioned</text></g>
<g><circle cx="410" cy="553" r="302" fill="var(--page)" stroke="var(--text)" stroke-width="4" /><text x="410" y="338" text-anchor="middle" font-weight="500">The Restatement</text><text class="ax" x="410" y="384" text-anchor="middle">"A bank": First National</text><text class="ax" x="410" y="428" text-anchor="middle">Bank is inside</text></g>
<g><circle cx="410" cy="656" r="190" fill="var(--tint)" stroke="var(--green)" stroke-width="5" /><text x="410" y="636" text-anchor="middle" font-weight="500">Ultramares</text><text class="ax" x="410" y="682" text-anchor="middle">A bank the CPA</text><text class="ax" x="410" y="726" text-anchor="middle">dealt with</text></g>
```

<Picture name="rubber" />

The narrowest approach has its name from a New York case. A rubber importer needed loans, and its accountants, Touche, certified its balance sheet and gave it 32 signed copies to show to others. The importer was in fact broke. Ultramares, a lender that had relied on the balance sheet, lost its money and sued. In 1931, New York's highest court [ruled that a stranger to the accountants could not sue them for ordinary negligence](https://static.case.law/ny/255/html/0170-01.html). To allow it, the court said, could bring "a liability in an indeterminate amount for an indeterminate time to an indeterminate class." Later New York decisions (notably *Credit Alliance*) restated this near-privity test into three prongs: awareness of the particular purpose, a known party intended to rely, and some **linking conduct** by the CPA showing the CPA understood that reliance. Sending the lender a copy, or meeting with the lender to go over the numbers, is linking conduct. Knowing the lender's name is not enough by itself. The claim for fraud, though, could go on.

:::info[Real-world example: Bily v. Arthur Young & Co. (1992)]

Osborne Computer Corp. made the first portable personal computer for the mass market. In February 1983, its auditor, Arthur Young, gave a clean opinion on statements that showed a small profit, and in September the company filed for bankruptcy. Investors sued the auditor for ordinary negligence, and a jury awarded them about \$4.3 million. The California Supreme Court [took the award back](https://static.case.law/cal-4th/3/html/0370-01.html). It rejected open-ended foreseeable-user liability, holding that an auditor owes "no general duty of care" to non-clients for general negligence. Instead, the court limited third-party claims for negligent misrepresentation to the Restatement's intended-user group while leaving intentional fraud claims open to relying third parties.

:::

Three practical limits govern how the **Restatement (Second) of Torts** and **fraud** rules work on exam questions:

- **Timing:** under the Restatement, only what the CPA knew **before delivering the work** counts. Learning later that the client gave copies to another lender does not turn that lender into a foreseen user.
- **Substantially similar transaction:** the Restatement covers only the transaction the CPA knew about or a substantially similar one. If the CPA knew the client would use the statements to seek an \$80,000 bank loan and the bank instead lends \$90,000, the loan is substantially similar and covered. If an investor uses those same statements to buy the whole business, the transaction is fundamentally different and outside the Restatement.
- **Reliance still matters for fraud:** for **fraud** or constructive fraud, privity and foreseen-user limits fall away, so a CPA who commits fraud is liable to any third party who reasonably relied on the work and was harmed. Even for fraud, however, a third party who **never read or relied on the CPA's work** has no claim.

:::tip[Exam Tip]

The **Restatement (foreseen users)** approach is the majority rule and the one most often tested. Read the facts for what the CPA knew before issuing the work: a specific named user, a known class of users, or only the general public.

:::

One mistake can cost a CPA very different amounts, depending on the state. Say that Stella, the CPA of Panda Industries, carelessly leaves a large debt out of its financial statements. Three companies that were never her clients rely on them and lose money:

- **Kodiak Bank loses \$80,000 on a loan.** Panda told Stella that the statements were for Kodiak Bank's loan, and she sent the bank a copy herself.
- **Grizzly Inc. loses \$40,000 on shares.** Panda told Stella that "a few investors" would use the statements to buy shares, but it gave no names.
- **Koala Inc. loses \$15,000 on goods that it sold on credit.** Nobody had mentioned a supplier to Stella.

| Can It Recover for Negligence? | Kodiak Bank | Grizzly Inc. | Koala Inc. |
|---|---|---|---|
| Ultramares | Yes | No: not known by name, no linking conduct | No |
| Restatement | Yes | Yes: one of a limited group she knew about | No |
| Foreseeable users | Yes | Yes | Yes: suppliers often read a customer's statements |

So Stella owes \$80,000 in one state, \$120,000 in another, and \$135,000 in a third.

```drawing
id: FIG-REG-01413
# One careless mistake, three different bills
text: What Stella owes third parties for the same mistake. Under Ultramares, $80,000, to the bank alone. Under the Restatement, $120,000, to the bank and the investor. Where all foreseeable users can sue, $135,000, to the bank, the investor, and the supplier.
slide: reg/2.8/wide/2
columns h=340
- Ultramares // The bank | $80,000
- Restatement // And the investor | $120,000
- Foreseeable users // And the supplier | $135,000
```

If Stella had seen the debt and hidden it, that would be fraud, and the approach would no longer matter: all three relied on the statements, so she would owe all three, \$135,000, in any state.

<MultipleChoice id="MCQ-REG-00086">

Panda Industries tells its CPA that it will give its tax returns to Polar Bank to support a loan application. After the returns are finished, it also gives copies to a vendor unknown to the CPA. Both lose money relying on a negligent error in the returns. Under the Restatement (Second) of Torts approach, which of them can recover from the CPA for negligence?

- Neither Polar Bank nor the vendor
  > This is too narrow. The CPA knew Panda would give the returns to Polar Bank for the loan, which makes the bank a foreseen user. The bank would likely recover even under the narrower Ultramares approach.
- The vendor only
  > This reverses the result. The vendor is the user the CPA never knew about, and Polar Bank is the one the CPA knew would rely.
- Both Polar Bank and the vendor
  > This is the result under the foreseeable users approach, which few states follow. The Restatement limits recovery to the persons or limited group the CPA knew would rely on the work.
- [o] Polar Bank only
  > The CPA knew the returns would go to Polar Bank to support the loan, so the bank is a foreseen user. The vendor was not a user the CPA knew about.

Under the majority Restatement approach, a CPA is liable for negligence to the client and to the persons or limited group the CPA knew would receive and rely on the work. Panda told the CPA about Polar Bank before the work was done, so the bank can recover, and it would likely recover even under Ultramares, because the CPA knew both the bank's identity and its purpose. The vendor was unknown to the CPA, so it could recover only in a state following the foreseeable users approach, or if the CPA had committed fraud.

```drawing
id: FIG-REG-00773
# The vendor can recover under the broadest approach only
text: A table. Ultramares, Polar Bank: Likely; The vendor: No. The Restatement, as here, Polar Bank: Yes; The vendor: No. Foreseeable users, Polar Bank: Yes; The vendor: Yes.
table Approach | Polar Bank | The vendor
- Ultramares | Likely | No
- The Restatement, as here | __Yes__ | No
- Foreseeable users | Yes | Yes
```

</MultipleChoice>

---

## Confidentiality and Privacy {/* #confidentiality-and-privacy */}

### Duties to Protect Client Information {/* #duties-to-protect-client-information */}

Tax return information is protected by statute. A preparer may not disclose or use a client's return information without the client's **written consent**, except in situations the regulations allow, such as filing the return, responding to a court order, or sharing it with others in the firm who work on the return. Unauthorized disclosure or use brings a civil penalty and, if knowing or reckless, can be a federal crime (see [preparer penalties](./ethics-and-responsibilities-in-tax-practice.md#other-penalties)).

The rule covers **use** as well as disclosure, so a preparer can break it without telling anybody. A preparer who looks through clients' returns to find buyers for an insurance policy is using the information for something other than the return, and needs each client's written consent first. Consent also comes first when the work goes **abroad**: sending a client's return information to a worker outside the United States takes the client's written consent, even when the worker belongs to the same firm and only types in the numbers.

> **Example:** A preparer gives the returns of 8 clients to an insurance company without consent. At \$250 for each disclosure, the civil penalty is \$2,000. For 60 clients it would come to \$15,000, but the penalty stops at \$10,000 for the year. If the preparer acted knowingly or recklessly, it is also a misdemeanor, with a fine of up to \$1,000, up to a year in prison, or both.

<Picture name="confidential-envelope-lock" />

Federal privacy law adds an obligation to **safeguard** client data. Tax preparers are treated as financial institutions under the Gramm-Leach-Bliley Act, so they must protect the security and confidentiality of client information and maintain a written information security plan. Under the Federal Trade Commission's Safeguards Rule, a preparer must also notify the FTC within 30 days of discovering a breach that exposes unencrypted information about 500 or more customers.

The AICPA Code of Professional Conduct also bars members from disclosing confidential client information without consent. Its exceptions let a CPA comply with a valid subpoena or summons, respond to an ethics investigation, take part in a peer review, and comply with applicable laws and professional standards. A letter from somebody's lawyer that only asks for papers is not a subpoena, so it has to wait for the client's consent. When a subpoena is valid, the CPA hands over what it asks for and nothing more.

<Picture name="phonecall" />

Breaking this duty can also cost the CPA a lawsuit. In 1978, the accounting firm Alexander Grant learned that a client, an Ohio payroll company called Consolidata Services, was \$150,000 short of cash. Some of the payroll company's customers were the firm's clients too, and the firm wanted to warn them. The company refused, and the firm called them anyway and advised them to send no more money. Ten days later, the payroll company closed. An Ohio appeals court [held the firm liable to it](https://static.case.law/ohio-app-3d/19/html/0007-01.html) in 1983, and ordered a new trial only on the amount. Confidentiality, it said, "is not a mere ethical duty, it is a legal duty as well." The firm had not told its clients the secret itself, but the advice was based on it, which the court found to be no better.

**When a business is for sale.** The Code lets a possible buyer of a **CPA's own practice** review its client files without each client's consent, as long as the CPA takes precautions, such as a written confidentiality agreement with the buyer. That exception does not reach the sale of a **client's** business. If Polar Inc. wants to buy Kodiak Corp. and asks Kodiak's CPA for three years of working papers, a promise from Polar to keep them confidential is not enough. The CPA needs Kodiak's consent.

<Picture name="robot" />

**Outside help and AI tools.** Before a CPA lets another company see confidential client information, as with outside software or an AI tool, the CPA tells the client. Then the CPA either has a contract that requires the provider to keep the information confidential, and reasonable assurance that the provider can do so, or gets the client's specific consent. A firm's AI tool under a contract like that can be used. A free public chatbot that may keep what people type into it cannot, unless the client consents.

| Who Wants to See the Client's File | Does the CPA Need the Client's Consent? |
|---|---|
| A court, with a valid subpoena | No |
| A CPA from another firm, for a peer review | No |
| The AICPA or the state board, in an ethics inquiry | No |
| A possible buyer of the CPA's own practice | No, with precautions such as a confidentiality agreement |
| A possible buyer of the client | Yes |
| The client's bank, a reporter, or a relative of the owner | Yes |
| A company whose software or AI tool the CPA uses | No, if the client was told and a contract protects the information; otherwise yes |

<RealExample logos="h-r-block" title="H&R Block (2026)">

Privacy duties extend to the technology a tax preparer uses online. In July 2026, H&R Block [agreed to pay \$515,000](https://lacounty.gov/2026/07/23/la-county-settles-consumer-protection-lawsuit-against-hr-block/) (including about \$368,000 for customers) to settle with Los Angeles County, which said that advertising trackers on the company's website had sent customers' tax return information to advertising companies without the customers' consent. Because the case settled, no court decided whether the company violated the law, but the dispute illustrates how digital tracking tools can trigger tax-data disclosure risks.

</RealExample>

<MultipleChoice id="MCQ-REG-00087">

A laptop stolen from Polar Tax Services, a tax return preparation firm, held unencrypted names, Social Security numbers, and return information for 650 of its clients. Polar discovers the theft the next morning. Under the Federal Trade Commission's Safeguards Rule, which of the following must Polar do?

- Nothing, because the Safeguards Rule applies to banks, not to tax preparers
  > Tax preparers are treated as financial institutions under the Gramm-Leach-Bliley Act, so the Safeguards Rule applies to Polar.
- [o] Notify the FTC no later than 30 days after discovering the breach
  > A breach that exposes unencrypted information about 500 or more customers must be reported to the FTC within 30 days of discovery, and 650 clients is over that number.
- Notify the FTC, but only if 1,000 or more clients were affected
  > The threshold is 500 customers, not 1,000. The breach affected 650 clients, so notice is required.
- Notify the IRS Office of Professional Responsibility within 10 days
  > OPR enforces Circular 230 and does not receive notices under the Safeguards Rule. The rule requires notice to the FTC.

Under the Gramm-Leach-Bliley Act, tax preparers are financial institutions, so they must safeguard client information and keep a written information security plan. The FTC's Safeguards Rule adds a notice requirement: a firm that discovers a breach exposing unencrypted information about at least 500 customers must notify the FTC as soon as possible, and no later than 30 days after discovery. Polar's breach involves 650 clients, so it must notify the FTC within 30 days.

</MultipleChoice>

### Privileged Communications {/* #privileged-communications */}

**Confidential** and **privileged** are not the same thing, and the exam tests the distinction often. Most of what a client tells a CPA is confidential, but not privileged:

| Feature | Confidential | Privileged |
|---|---|---|
| **Whose duty or right** | The CPA's duty not to share client information without consent | The client's legal right to prevent disclosure, even in court |
| **Response to a summons or court order** | Yields to a valid IRS summons, subpoena, or court order | Blocks a summons, subpoena, or court order if the privilege applies |
| **Breadth for CPAs** | Broad: covers virtually all client data and return information | Narrow: federal law recognizes no general accountant-client privilege |

A **privilege** lets a client refuse to disclose a communication, even in litigation. Federal law recognizes **no general accountant-client privilege**. What exists is narrower:

- **Federally authorized tax practitioner privilege (Section 7525).** Tax advice from a CPA, enrolled agent, or attorney is protected to the same extent it would be if it came from an attorney. It applies only in **noncriminal** tax matters before the IRS and in **noncriminal** federal tax proceedings in federal court. It does **not** cover return preparation, and it does **not** cover written communications that promote participation in a tax shelter.
- **Attorney-client privilege.** When an attorney engages a CPA to help the attorney give legal advice, the attorney-client privilege may extend to the CPA's work.
- **State privileges.** Many states have an accountant-client privilege, but it generally does not apply in federal tax matters.

> **Example:** Cub Entertainment asks its CPA how to treat a disputed deduction, and the CPA answers in a memo. In a later IRS examination, the memo is protected by the tax practitioner privilege. The worksheets the CPA used to prepare the return are not, and if the IRS opens a criminal investigation, the tax practitioner privilege does not apply at all.

```drawing
id: FIG-REG-00030
# What the IRS can see in an examination
text: The memo to Cub Entertainment is tax advice, so the tax practitioner privilege protects it in a noncriminal examination. The worksheets were for preparing the return, so the IRS can see them. In a criminal investigation, the tax practitioner privilege protects neither.
slide: reg/2.9/civil
buckets h=210
- ![letter] The memo
  - Tax advice
  - __Protected__, unless it is a criminal matter
- ![tax-return] The worksheets
  - Return preparation
  - Not protected
```

<RealExample logos="valero" title="Tax papers that were not privileged">

<Picture name="refinery" />

Those limits have decided real disputes. The oil refiner Valero claimed \$105 million of losses in 2002, from a plan that it had worked out with its accountants, Arthur Andersen. The IRS ordered Andersen to hand over its papers, and Valero said that they were privileged. In 2009, a federal appeals court [let the IRS have the papers still in dispute](https://static.case.law/f3d/569/html/0626-01.html). The privilege, it explained, does not reach return preparation, accounting work, or written advice that promotes a tax shelter.

</RealExample>

<MultipleChoice id="MCQ-REG-00088">

Grizzly Inc. asks its CPA whether a planned sale of one of its divisions can be structured to defer the gain, and the CPA answers in a letter of tax advice. The CPA later prepares Grizzly's federal return reporting the sale. Which of the following is most likely protected by the federally authorized tax practitioner privilege?

- [o] The CPA's letter, requested by the IRS in a civil examination
  > Tax advice from a CPA is protected in a noncriminal tax matter before the IRS to the same extent as advice from an attorney.
- The CPA's letter, requested by prosecutors in a criminal tax case
  > The tax practitioner privilege applies only in noncriminal matters. It gives no protection once the matter is a criminal prosecution.
- The CPA's letter, requested by a state revenue department in a state audit
  > The tax practitioner privilege covers federal tax matters before the IRS and noncriminal federal tax proceedings. Any protection in a state audit would come from state law.
- The CPA's return preparation workpapers, requested by the IRS in a civil examination
  > The privilege covers tax advice, not return preparation. Information gathered to prepare a return is meant to be reported to the IRS.

Federal law has no general accountant-client privilege. The federally authorized tax practitioner privilege protects tax advice from a CPA or other authorized practitioner to the same extent as if it came from an attorney, but only in noncriminal tax matters before the IRS and noncriminal federal tax proceedings in federal court. It does not reach return preparation, criminal cases, or written communications promoting a tax shelter. Only the advice letter, sought in a civil IRS examination, is protected.

```drawing
id: FIG-REG-00775
# Two things have to be right: the paper and the case
text: A table. The IRS, in a civil examination, The advice letter: Protected; The return workpapers: Not protected. Prosecutors, in a criminal case, The advice letter: Not protected; The return workpapers: Not protected. A state, in its own audit, The advice letter: Up to state law; The return workpapers: Up to state law.
table Who asks for it | The advice letter | The return workpapers
- The IRS, in a civil examination | __Protected__ | Not protected
- Prosecutors, in a criminal case | Not protected | Not protected
- A state, in its own audit | Up to state law | Up to state law
[phone]
table Protected from | The letter | Workpapers
- The IRS, in a civil case | __Yes__ | No
- Prosecutors | No | No
- A state | State law | State law
```

</MultipleChoice>

#### Privilege Through the Client's Attorney {/* #privilege-through-the-clients-attorney */}

The attorney-client privilege can reach an accountant's work in one setting, often called a **Kovel arrangement** after [*United States v. Kovel*](https://static.case.law/f2d/296/html/0918-01.html), a 1961 federal appeals case. An attorney who needs help understanding a client's finances may engage an accountant to interpret them, much as the attorney might hire a translator for a client who speaks another language. Communications made in confidence **for the purpose of obtaining legal advice from the attorney** are then privileged, even though an accountant takes part in them.

```drawing
id: FIG-REG-00031
# A CPA who works for the attorney
text: The client asks an attorney for legal advice, and the attorney engages a CPA to help give it. What the three say in confidence for that purpose is privileged, even in a criminal matter.
slide: reg/2.9/kovel/2
svg w=1800 h=440
<g><picture name="office" x="220" y="310" width="300" height="270" /><text x="220" y="376" text-anchor="middle" font-weight="500">The client</text><text class="ax" x="220" y="426" text-anchor="middle">Needs legal advice</text></g>
<road y="190" from="410" to="710" class="green" />
<g><picture name="lawyer" x="900" y="310" width="280" height="270" /><text x="900" y="376" text-anchor="middle" font-weight="500">The attorney</text><text class="ax" x="900" y="426" text-anchor="middle">Gives the advice</text></g>
<road y="190" from="1090" to="1390" class="green" />
<g><picture name="laptop" x="1580" y="310" width="280" height="270" /><text x="1580" y="376" text-anchor="middle" font-weight="500">The CPA</text><text class="ax" x="1580" y="426" text-anchor="middle">Helps the attorney</text></g>
[phone]
cards
- ![office] The client ;; Needs // legal advice
- ![lawyer] The attorney ;; Gives // the advice
- ![laptop] The CPA ;; Helps // the attorney
```

<Picture name="explains-books" />

Three points decide whether the privilege applies:

- **Who engages the CPA.** The attorney engages the CPA, usually in a separate engagement letter, and the CPA works at the attorney's direction.
- **What the CPA does.** The CPA helps the attorney give legal advice. If what the client wants is accounting work or the CPA's own advice, such as preparing a return, no privilege applies.
- **Where it applies.** The attorney-client privilege applies in **criminal** matters as well as civil ones. That is its great advantage over the tax practitioner privilege, which ends when a matter becomes criminal.

This is why a taxpayer who may face a criminal tax investigation is usually advised to hire an attorney first and let the attorney engage a CPA. The CPA who prepares the taxpayer's returns stays outside the arrangement, because return preparation is not legal advice.

<MultipleChoice id="MCQ-REG-00089">

The IRS's Criminal Investigation division is investigating Grizzly Inc. for possible tax evasion, and prosecutors seek four sets of communications. Which of the following is most likely protected from disclosure?

- A tax advice memo its own CPA wrote two years ago about a disputed deduction
  > The tax practitioner privilege protects tax advice only in noncriminal matters, so it gives the memo no protection in a criminal investigation.
- The workpapers its CPA used to prepare the returns under investigation
  > Return preparation is not legal advice, and information gathered for a return is meant to be reported to the IRS. No privilege covers it.
- Its letters to its CPA, in a state that has an accountant-client privilege
  > State accountant-client privileges generally do not apply in federal tax matters, criminal or civil.
- [o] Its statements to a CPA its attorney engaged to help the attorney advise it
  > Under a Kovel arrangement, the attorney-client privilege covers confidential communications with an accountant who helps the attorney give legal advice, and that privilege applies in criminal matters.

Federal law has no general accountant-client privilege, and the tax practitioner privilege ends when a matter becomes criminal. The attorney-client privilege, which does apply in criminal matters, can extend to an accountant whom the attorney engages to help the attorney give legal advice. Grizzly's statements to the CPA its attorney engaged are therefore the most likely to be protected. Return preparation workpapers are not privileged, and a state privilege does not apply in a federal case.

```drawing
id: FIG-REG-00776
# In a criminal case, the CPA has to work for the attorney
text: Grizzly: Its attorney: Gives the legal advice; A CPA helping the attorney: Protected; Its own CPA: Not protected.
tree
- Grizzly
  - Its attorney ;; Gives the legal advice
    - A CPA helping the attorney ;; __Protected__
  - Its own CPA ;; Not protected
```

</MultipleChoice>

### Working Papers {/* #working-papers */}

**Working papers** the CPA prepares during an engagement belong to the **CPA**, not the client. The CPA must still keep them confidential and may not release them to others without the client's consent, except as the law requires. The client's own **records**, such as ledgers, source documents, and returns already filed, must be returned on request even if fees are unpaid (with narrow Circular 230 exceptions for an unpaid return the CPA prepared or a state-law lien; see [Which Papers Belong to the Client](./ethics-and-responsibilities-in-tax-practice.md#which-papers-belong-to-the-client)).

> **Example:** Bear Co. moves to another CPA while it still owes Nora, its old one, \$4,000 for this year's return, and asks for everything in her folder. The bank statements and invoices came from Bear, so they go back. So does last year's return, which was filed and paid for. This year's finished return can wait for the \$4,000, because that is its own fee. If Bear had paid for the return and owed the \$4,000 for other work, the return would go back too. Nora's checklists and her own notes are working papers, and she keeps them. Keeping them does not free her to share them: even after Bear has left, she may not show them to a company that wants to buy it without Bear's consent, and she may not refuse a valid subpoena because she owns them.

One more kind of paper falls between the two: entries and schedules that the CPA made and that the client's own books are incomplete without, such as adjusting entries. Under the AICPA Code, the client gets those on request, unless the fee for that work is unpaid (see [Client Records Requests](../../aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct.md#client-records-requests)).

<MultipleChoice id="MCQ-REG-00090">

Kodiak Corp. ends its engagement with its CPA and asks for its files but still owes \$6,000 of fees. The CPA holds the ledger, bank statements, and invoices Kodiak supplied and the CPA's own working papers, including analyses prepared from those records. What must the CPA do?

- Return the working papers too, because Kodiak paid for the engagement
  > Working papers the CPA prepares belong to the CPA, not the client, even though the client paid for the engagement.
- Keep everything until Kodiak pays the \$6,000 of fees it owes
  > A client's own records must be returned on request even if fees are unpaid. The CPA must pursue the fees some other way.
- [o] Return Kodiak's records and keep its own working papers
  > Kodiak's ledger and source documents are its own records, which must be returned even though fees are unpaid. The working papers belong to the CPA.
- Return the working papers too, because they hold Kodiak's confidential data
  > Confidentiality and ownership are different duties. The CPA must keep the working papers confidential, but they still belong to the CPA.

Working papers a CPA prepares during an engagement belong to the CPA, who must keep them confidential and may not release them to others without the client's consent, except as the law requires. The client's own records, such as ledgers, bank statements, and invoices, must be returned on request even if fees are unpaid. The CPA returns Kodiak's general ledger, bank statements, and invoices and keeps the working papers; the unpaid \$6,000 is not a reason to hold Kodiak's records.

</MultipleChoice>

#### IRS Summonses for Working Papers {/* #irs-summonses-for-working-papers */}

<Picture name="investigators" />

Owning the working papers does not let a CPA keep them from the IRS. The IRS may **summon** books, records, papers, and testimony from anyone who holds information relevant to a taxpayer's liability, including the taxpayer's CPA, and the AICPA Code's exception for a valid subpoena or summons lets the CPA comply without breaching confidentiality. Two Supreme Court cases close off the arguments clients most often raise:

- **No accountant work-product privilege.** In [*United States v. Arthur Young & Co.*](https://static.case.law/us/465/html/0805-01.html) (1984), the Court held that an independent auditor's **tax accrual workpapers**, the analysis supporting the reserve for income taxes in the client's financial statements, are not protected by any work-product privilege for accountants, so the IRS may summon them. The client was the oil company Amerada Hess, which had told its auditor not to hand them over. An auditor, the Court said, has "a public responsibility transcending any employment relationship with the client."
- **The Fifth Amendment is personal.** In [*Couch v. United States*](https://static.case.law/us/409/html/0322-01.html) (1973), the Court held that a taxpayer cannot use the privilege against self-incrimination to stop the IRS from summoning records the taxpayer had given an accountant. The privilege protects a person from being compelled to testify against himself. It does not travel with the documents, and a summons to the accountant compels nothing from the taxpayer.

<Picture name="cabinet-guard" />

Privileges that do exist still apply: tax advice protected by the tax practitioner privilege in a noncriminal matter, or communications covered by a Kovel arrangement, can be withheld even when the IRS issues a summons.

**Attorney work-product doctrine.** Separate from the attorney-client privilege, federal law provides qualified protection for documents and tangible materials prepared **in anticipation of litigation** by or for a party or its representative, including an attorney (or a CPA working to help prepare for litigation). Routine financial-statement audit workpapers, such as the tax accrual workpapers in *Arthur Young*, are prepared to comply with accounting and securities reporting rules rather than because of anticipated litigation, so they generally do not qualify for attorney work-product protection.

> **Example:** During an examination of Panda Industries, the IRS summons the tax accrual workpapers that Panda's audit firm prepared. Panda objects that the workpapers point the IRS to its weakest tax positions. The firm must still produce them.

<MultipleChoice id="MCQ-REG-00091">

The IRS is examining Polar Co.'s current-year return and serves a summons on Polar's independent auditor for the tax accrual workpapers the auditor prepared while auditing Polar's financial statements. Polar objects, because the workpapers analyze its most uncertain tax positions. Which of the following is correct?

- [o] The auditor must produce them, because no accountant work-product privilege protects them
  > In *United States v. Arthur Young & Co.*, the Supreme Court held that tax accrual workpapers are not protected by any accountant work-product privilege and may be summoned.
- The auditor may refuse, because working papers belong to the auditor, not the client
  > Owning the working papers does not let the CPA keep them from the IRS. A summons reaches records held by anyone with information relevant to a tax liability.
- The auditor may refuse, because the AICPA Code bars disclosure without Polar's consent
  > The AICPA Code lets a member comply with a valid subpoena or summons without the client's consent.
- The auditor may refuse, because the tax practitioner privilege protects all of a CPA's work for a client in a civil examination
  > The tax practitioner privilege protects tax advice given to a client, not everything a CPA prepares. An auditor's workpapers supporting the financial statements are not that kind of advice.

The IRS may summon records and testimony from anyone holding information relevant to a tax liability, including the taxpayer's auditor. In *United States v. Arthur Young & Co.* (1984), the Supreme Court held that no work-product privilege protects an independent auditor's tax accrual workpapers. The auditor's ownership of the workpapers does not matter, and the AICPA Code's confidentiality rule yields to a valid summons. That the workpapers point to Polar's most uncertain positions is not a ground for refusing.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00092">

The IRS is investigating whether Derek, a sole proprietor, underreported his income. Derek gave his CPA his bank statements and sales records to prepare his returns, and the CPA still holds them. The IRS serves a summons on the CPA for the records, and Derek objects that producing them would incriminate him. Which of the following is correct?

- The CPA may refuse, because the Fifth Amendment protects Derek's records wherever they are
  > The privilege against self-incrimination protects the person, not the documents. A summons to the CPA compels nothing from Derek.
- [o] The CPA must produce them, because the Fifth Amendment privilege is personal
  > In *Couch v. United States*, the Supreme Court held that a taxpayer cannot use the Fifth Amendment to stop the IRS from summoning records the taxpayer gave an accountant.
- The CPA must produce them, but only after the government charges Derek with a crime
  > A summons does not depend on a criminal charge. The IRS may summon records relevant to a tax liability while it investigates.
- The CPA may refuse, because records given to a CPA are covered by the tax practitioner privilege
  > The tax practitioner privilege protects tax advice in noncriminal matters. Bank statements and sales records gathered to prepare returns are not advice.

The Fifth Amendment privilege against self-incrimination is personal: it protects a person from being compelled to testify against himself, not documents in someone else's hands. In *Couch v. United States* (1973), the Supreme Court held that a taxpayer could not invoke it to block an IRS summons to the accountant who held the taxpayer's records. A summons to Derek's CPA compels nothing from Derek, and the tax practitioner privilege does not cover records gathered to prepare a return, so the CPA must produce them.

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Breach of contract | Client proves contract, breach, and damages |
| Negligence | Duty, breach, causation, damages; standard is a reasonably competent practitioner |
| Fraud | Requires scienter; punitive damages possible |
| Constructive fraud | Gross negligence treated like fraud |
| Third parties (negligence) | Ultramares (near privity plus linking conduct), Restatement (majority; timing and similar-transaction limits), foreseeable users (broad) |
| Third parties (fraud) | Liable to any third party who reasonably relied and was harmed |
| Return information | Disclosure or use needs written client consent (\$250 each time, up to \$10,000 a year; a misdemeanor if knowing or reckless) |
| Confidential client information | No disclosure without consent, except for a valid subpoena or summons, a peer review, an ethics inquiry, the law and professional standards, or the sale of the CPA's own practice with precautions |
| Confidential vs. privileged | Confidential is the CPA's duty (yields to a summons); privilege is the client's right (blocks a summons) |
| Privilege | No general federal accountant-client privilege; the tax practitioner privilege covers tax advice in noncriminal matters only |
| Attorney work product | Qualified protection for materials prepared in anticipation of litigation; does not cover routine audit workpapers |
| Working papers | Owned by the CPA; client records must be returned |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00093">

After researching an unsettled question, finding authorities on both sides, and explaining the risk, Panda Industries' CPA took a reasonable position on its return. The Tax Court later rejected the position in another case, and Panda owed \$25,000 of additional tax plus interest. What is the most likely result if Panda sues the CPA for negligence?

- Liable for the tax and interest, because she owed Panda a duty of care
  > A duty is only the first element. Panda must also prove a breach, and a reasonable judgment on an unsettled question meets the standard of care.
- Liable for the tax, because the courts later rejected the position she took
  > The standard is reasonable competence when the work was done, not perfection judged with hindsight. The tax itself was owed in any event.
- Liable for the interest only, because Panda would have owed the tax anyway
  > This limits the damages but still assumes a breach. Without a breach, nothing is recoverable.
- [o] Not liable, because a reasonable call on an unsettled issue is not a breach
  > The CPA met the standard of a reasonably competent practitioner. Being wrong on an unsettled question, after careful research and a clear warning, is not negligence.

Negligence requires duty, breach, causation, and damages, and the standard is reasonable competence, not perfection. The CPA researched the question, found authority on both sides, explained the risk to Panda, and took a reasonable position. A later decision rejecting the position does not turn that judgment into a breach. Without a breach, Panda recovers nothing, and the \$25,000 of tax was owed whatever the CPA did.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00094">

Kodiak Partners sues its CPA for negligence after the IRS assesses \$60,000 of penalties on its return. The court finds that the CPA was negligent and that Kodiak was also negligent, because it gave the CPA an incorrect basis figure, and it assigns 25% of the fault to Kodiak. The state follows comparative negligence. What amount can Kodiak recover?

- \$0
  > This applies contributory negligence, under which any fault by the client bars recovery. This state follows comparative negligence.
- \$15,000
  > This is Kodiak's own 25% share of the loss. Under comparative negligence, Kodiak recovers the part of the loss attributable to the CPA, not its own share.
- [o] \$45,000
  > Comparative negligence reduces the client's recovery by its share of fault: \$60,000 × (100% - 25%).
- \$60,000
  > This ignores Kodiak's own negligence. Under comparative negligence, the client's share of fault reduces what it recovers.

A client's own fault is a defense to a negligence claim, and its effect depends on the state. Under comparative negligence, followed by most states, the client's recovery is reduced by its share of fault. Kodiak bears 25% of the fault for the \$60,000 loss, so it recovers \$60,000 × 75% = \$45,000. Under contributory negligence, it would recover nothing.

```drawing
id: FIG-REG-00780
# Kodiak bears its own quarter of the loss
text: A bar. The loss of $60,000: $45,000 (the CPA's 75%) and $15,000 (Kodiak's 25%).
stack max=60000 The loss of $60,000
- green 45000 __$45,000__ ;; The CPA's 75%
- (hatch) 15000 $15,000 ;; Kodiak's 25%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00095">

Polar Co.'s CPA prepared its return with gross negligence, ignoring obvious signs that its business income was overstated. A lender unknown to the CPA relied on the return in making a loan and lost money. The state follows the Ultramares approach. Which of the following is correct?

- The lender cannot recover, because it was not in privity with the CPA
  > Ultramares limits negligence claims by third parties, but those limits fall away for fraud and constructive fraud.
- [o] The lender may recover for constructive fraud, because the CPA was grossly negligent
  > Constructive fraud is gross negligence treated like fraud, and a CPA who commits it is liable to any third party who reasonably relied on the work and was harmed.
- The lender may recover for ordinary negligence, because its reliance was foreseeable
  > Liability to all foreseeable users is the broadest approach, followed by few states. Under Ultramares, an unknown lender cannot recover for ordinary negligence.
- The lender may recover only by proving that the CPA intended to deceive it
  > Knowledge of falsity and intent are elements of actual fraud. Constructive fraud replaces knowledge with gross negligence.

Under Ultramares, the narrowest approach, a third party may sue a CPA for negligence only if the CPA knew it would rely on the work for a particular purpose, so the unknown lender has no negligence claim. But those limits do not apply to fraud or constructive fraud. Constructive fraud is gross negligence, a reckless disregard of professional duties, treated like fraud even without an intent to deceive. The CPA ignored obvious signs of overstatement, so the lender, which relied on the return and lost money, may recover for constructive fraud.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00096">

Bear Co. is negotiating to sell its business. The buyer asks Bear's CPA for copies of the working papers from the CPA's preparation of Bear's last three tax returns. Bear has not consented and does not want the buyer to see them. Which of the following is correct?

- [o] The CPA owns the papers but needs Bear's consent to give them to the buyer
  > Working papers belong to the CPA, but the CPA must keep them confidential and may not release them to others without the client's consent, except as the law requires.
- The CPA may give the buyer copies, because the working papers belong to the CPA
  > Ownership does not carry a right to disclose. The working papers hold Bear's confidential return information.
- The CPA must give the working papers to Bear, because Bear paid for the engagement
  > Working papers the CPA prepares belong to the CPA, not the client, even though the client paid for the work.
- The CPA may give the buyer copies, if the buyer signs a confidentiality agreement
  > The consent that matters is the client's. A promise from the buyer does not replace Bear's written consent.

Working papers a CPA prepares during an engagement belong to the CPA, not the client, but the CPA must keep them confidential and may not release them without the client's consent, except as the law requires. Because they contain Bear's return information, giving them to the buyer without Bear's written consent would also expose the CPA to a civil unauthorized-disclosure penalty and possible criminal misdemeanor prosecution. The CPA may release them only if Bear consents.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00097">

During a civil IRS examination of Bear Co.'s current-year return, the IRS asks for four written communications from Bear's CPA to Bear. Which of the following is **not** protected by the federally authorized tax practitioner privilege?

- A memo advising Bear whether a payment to a supplier was deductible
  > This is tax advice from a CPA in a noncriminal matter before the IRS, which the tax practitioner privilege protects.
- A letter advising Bear how to treat a disputed bonus for tax purposes
  > Advice on the tax treatment of an item is the core of what the tax practitioner privilege protects in a civil examination.
- [o] A letter urging Bear to invest in a tax shelter the CPA promotes
  > The tax practitioner privilege does not cover written communications that promote participation in a tax shelter.
- An email advising Bear on the tax effects of a planned equipment lease
  > Tax planning advice is protected by the tax practitioner privilege in a noncriminal matter, whatever form the written communication takes.

The federally authorized tax practitioner privilege protects tax advice from a CPA or other authorized practitioner to the same extent as advice from an attorney, but only in noncriminal tax matters before the IRS and noncriminal federal tax proceedings. It does not cover return preparation or written communications that promote participation in a tax shelter. The three advice communications are protected in this civil examination; the letter promoting the CPA's tax shelter is not.

</MultipleChoice>
