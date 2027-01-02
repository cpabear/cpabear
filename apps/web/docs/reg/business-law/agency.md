---
uid: reg-agency
description: "Agency law: how an agency forms, actual and apparent authority, duties, liability, and termination. Free REG chapter with practice questions."
---

# Agency

## Introduction {/* #introduction */}

<Picture name="lawyer" />

Businesses act through people. A corporation signs contracts through its officers, a partnership through its partners, and a sole proprietor through employees. **Agency** is the body of law that decides when one person's acts bind another. An agency relationship exists when one party, the **principal**, authorizes another, the **agent**, to act on the principal's behalf and subject to the principal's control. On the exam, agency questions usually ask whether an agent had authority, who is liable to a third party, or what duties the parties owe each other. This chapter takes those questions in order, then covers independent contractors and how an agency ends.

---

## Formation of an Agency {/* #formation-of-an-agency */}

Most agencies are created by **agreement**, which may be oral or written. No consideration is required, so a friend who agrees to run an errand for free can be an agent. The principal must have legal capacity to enter the contracts the agent will make, but the agent need not: a minor can serve as an agent.

<Picture name="deed" />

An agency can also arise without an agreement:

- **Ratification:** the principal later approves an act that was unauthorized when it was done.
- **Estoppel:** the principal's conduct leads a third party to reasonably believe an agency exists, and the principal is not allowed to deny it.
- **Operation of law:** a court or statute recognizes an agency, for example in an emergency.

An agency agreement generally does not need to be in writing. The exception is the **equal dignities rule**: if the contract the agent will sign must be in writing under the Statute of Frauds (a sale of land, for example), the agent's authority must also be in writing. A written grant of authority is called a **power of attorney**.

<MultipleChoice id="MCQ-REG-00098">

Bear Co.'s president orally asks Lee to sell a parcel of Bear's land, and Lee agrees to do so without pay. In Bear's name, Lee signs a written contract to sell the land to Polar Co., but Bear refuses to perform. Which of the following is correct?

- Polar can enforce the contract, because Lee signed a written contract for the sale.
  > Lee's signature satisfies the Statute of Frauds only if Lee had authority to sign for Bear. Under the equal dignities rule, authority to sign a contract for land must itself be in writing.
- Polar can enforce the contract, because an agency agreement need not be in writing.
  > This is the general rule, but the equal dignities rule is the exception: when the agent's contract must be in writing, as a sale of land must, so must the agent's authority.
- Bear is not bound, because Lee received no consideration for acting as its agent.
  > An agency needs no consideration. A friend or volunteer who agrees to act for a principal is an agent, so Lee's lack of pay is not why Bear escapes the contract.
- [o] Bear is not bound, because Lee's authority to sell land was not in writing.
  > A contract to sell land falls within the Statute of Frauds, so the equal dignities rule requires the agent's authority to be in writing. Bear gave Lee only oral authority.

An agency agreement generally needs neither a writing nor consideration, so Lee became Bear's agent when Lee agreed to help. The equal dignities rule is the exception: when the contract the agent will sign must be in writing under the Statute of Frauds, the agent's authority must also be in writing. A sale of land is such a contract, and Bear's authorization was only oral, so Polar cannot enforce the contract against Bear unless Bear ratifies it in writing, which it has not done.

```drawing
id: FIG-REG-00483
# To sell land, the agent needs written authority too
text: Questions in order. Must the contract that Lee signs be in writing? If no: Oral authority is enough. Is Lee's own authority in writing? If yes: Bear is bound. Did Bear ratify the sale in writing? If yes: Bear is bound. At the end: Bear is not bound.
fork
- Must the contract that Lee signs be in writing? | No > Oral authority is enough
- Is Lee's own authority in writing? | Yes > Bear is bound
- Did Bear ratify the sale in writing? | Yes > Bear is bound
- (end) Bear is not bound
```

</MultipleChoice>

---

## Types of Authority {/* #types-of-authority */}

A principal is bound by an agent's contract only if the agent acted with authority. There are three kinds.

### Actual Authority {/* #actual-authority */}

**Actual authority** is the authority the principal actually gives the agent.

| Type | Description | Example |
|---|---|---|
| **Express** | Stated in words, orally or in writing | Polar Co.'s board authorizes its CEO to sign contracts up to \$500,000 |
| **Implied** | Reasonably necessary to carry out the express authority, based on custom or the agent's position | The CEO's authority to hire the staff needed to perform an authorized contract |

### Apparent Authority {/* #apparent-authority */}

**Apparent authority** arises when the principal's words or conduct lead a **reasonable third party** to believe the agent has authority, even though the agent has none. The belief must come from the principal. An agent's own claims of authority never create apparent authority.

> **Example:** Kodiak Inc. has always let its sales manager sign contracts with vendors. It secretly revokes that authority but does not tell the vendors. When the sales manager signs a new contract, Kodiak Inc. is bound, because the vendor reasonably relied on the authority Kodiak Inc. appeared to give.

```drawing
id: FIG-REG-00032
# The vendor never heard that the authority was gone
text: Kodiak Inc. told its sales manager that the authority to sign was revoked, so the manager has no actual authority. To the vendor, Kodiak showed nothing new, so the manager still has apparent authority, and the new contract binds Kodiak.
slide: reg/3.1/people/2
svg h=600
<path d="M676 176L330 346" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round" />
<path d="M904 176L1250 346" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<path d="M380 438H1200" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" />
<g><picture name="factory" x="790" y="212" width="230" height="208" /><text x="934" y="68" font-weight="500">Kodiak Inc.</text><text x="934" y="112" class="ax">The principal</text></g>
<g><picture name="signing" x="200" y="512" width="230" height="200" /><text x="200" y="556" text-anchor="middle" font-weight="500">Sales manager</text><text x="200" y="596" text-anchor="middle" class="ax">The agent</text></g>
<g><picture name="salesperson" x="1380" y="512" width="230" height="200" /><text x="1380" y="556" text-anchor="middle" font-weight="500">Vendor</text><text x="1380" y="596" text-anchor="middle" class="ax">The third party</text></g>
<text x="790" y="496" text-anchor="middle">The new contract</text>
<text x="452" y="214" text-anchor="end">"Your authority is revoked"</text>
<text x="452" y="258" text-anchor="end" class="ax">No actual authority</text>
<text x="1128" y="214">Nothing new</text>
<text x="1128" y="258" class="ax">Apparent authority</text>
[phone]
svg h=750
<path d="M330 200L196 420" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round" />
<path d="M490 200L624 420" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" />
<path d="M270 540H550" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" />
<g><picture name="factory" x="410" y="195" width="210" height="190" /><text x="540" y="90" font-weight="500">Kodiak Inc.</text><text x="540" y="134" class="ax">The principal</text></g>
<g><picture name="signing" x="140" y="626" width="210" height="184" /><text x="140" y="676" text-anchor="middle" font-weight="500">Sales manager</text><text x="140" y="720" text-anchor="middle" class="ax">The agent</text></g>
<g><picture name="salesperson" x="680" y="626" width="210" height="184" /><text x="680" y="676" text-anchor="middle" font-weight="500">Vendor</text><text x="680" y="720" text-anchor="middle" class="ax">The third party</text></g>
<text x="410" y="592" text-anchor="middle">The contract</text>
<text x="0" y="230">"Your authority</text><text x="0" y="274">is revoked"</text>
<text x="0" y="326" class="ax">No actual</text><text x="0" y="370" class="ax">authority</text>
<text x="820" y="230" text-anchor="end">Nothing new</text>
<text x="820" y="282" text-anchor="end" class="ax">Apparent</text><text x="820" y="326" text-anchor="end" class="ax">authority</text>
```

<RealExample logos="csx" title="An email address is not authority">

<Picture name="railcars" />

What a supposed agent shows about itself can look convincing and still not count. In 2003, the railroad CSX let a man have old rail cars for scrap after he emailed from an address at recoveryexpress.com and said that he was with that company. His check bounced, and CSX sued Recovery Express for the \$115,757.36. In 2006, a [federal court in Massachusetts](https://static.case.law/f-supp-2d/415/html/0006-01.html) ruled for Recovery Express: on its own, an email address with a company's name does not create apparent authority, and neither does a business card. At most, things like these show where someone works, and not what that person may sign.

</RealExample>

The belief also has to be **reasonable**. A third party who knows about a limit on the agent's authority, because the principal told it or for any other reason, has not been misled, so there is no apparent authority beyond the limit. The same is true when the contract is far outside what an agent in that position usually does. A vendor may believe that a sales manager can order supplies. It may not simply believe that the same manager can sell the company's factory, and it should ask the principal first.

<Picture name="singer" />

The agent's position matters because a third party may count on the usual authority of someone who holds it. The Edison company once put on recitals to sell its phonographs, and it put one man in charge of booking the singers. He hired a singer for a whole tour. The company later said that he could promise her only the recitals that record dealers would book and pay for. In 1917, a [federal court in New York](https://static.case.law/f/239/html/0405-01.html) and then an [appeals court](https://static.case.law/f/242/html/0923-01.html) sided with the singer, and her verdict of \$6,885.45 stood. Nothing about the recitals had hinted at such a limit, and a limit that the company kept to itself did not bind her.

<RealExample logos="mcdonalds" title="The signs said McDonald's, and the contract did not">

How things look to the customer can matter more than what two companies wrote to each other. A customer in Oregon bit into a sapphire in a Big Mac. A separate company ran the restaurant, and its franchise agreement with McDonald's said that it was not McDonald's agent. But the signs, the uniforms, and the menu all said McDonald's. In 1997, the [Oregon Court of Appeals](https://static.case.law/or-app/150/html/0274-01.html) let the customer's claim against McDonald's go to a jury, which could find that McDonald's had held the restaurant out as its own. The court did not decide that McDonald's was liable.

</RealExample>

<MultipleChoice id="MCQ-REG-00099">

Lee, a Polar Co. warehouse clerk with no authority to buy, tells Kodiak Inc. that he is Polar's purchasing manager, shows a business card he printed himself, and signs an order for supplies in Polar's name. Kodiak has never dealt with Polar. Which of the following is correct?

- Polar is bound, because Kodiak believed Lee's claims of authority.
  > A third party's belief creates apparent authority only when it comes from the principal's words or conduct. An agent's own claims, and a card the agent printed, never do.
- [o] Polar is not bound, because Polar never held Lee out as its agent.
  > Lee had no actual authority, and apparent authority must rest on something the principal said or did. Polar never held Lee out to Kodiak as its buyer.
- Polar is bound, because Lee was Polar's employee when he signed the order.
  > Employment makes an employer liable for an employee's torts within the scope of employment. It does not give every employee authority to make contracts for the employer.
- Polar is bound, because Polar never told Kodiak that Lee lacked authority.
  > This misapplies the notice rule for ending an agency. Notice is needed to cut off apparent authority that the principal created; Polar never created any, so it had nothing to withdraw.

Polar is bound only if Lee had actual or apparent authority. He had no express authority, and buying supplies is not reasonably necessary to a warehouse clerk's job, so he had no implied authority either. Apparent authority arises only from the principal's words or conduct toward the third party, and Polar said and did nothing to Kodiak. Lee's own claims and his self-printed card cannot create it. Polar is not bound unless it ratifies the order, and Kodiak's remedy is against Lee, who is personally liable for breaching his implied promise that he had authority.

```drawing
id: FIG-REG-00484
# Authority has to come from Polar, not from Lee
text: A table. Express, What it comes from: Polar's words to Lee; Lee: None. Implied, What it comes from: What a clerk's job needs; Lee: None. Apparent, What it comes from: Polar's signals to Kodiak; Lee: None. Lee's own words and card are not signals from Polar.
table Authority | What it comes from | Lee
- Express | Polar's words to Lee | None
- Implied | What a clerk's job needs | None
- Apparent | Polar's signals to Kodiak | None
small Lee's own words and card are not signals from Polar.
[phone]
table Authority | Comes from | Lee
- Express | Polar's orders | None
- Implied | A clerk's job | None
- Apparent | Polar's signals | None
small Lee's own words and card are not signals from Polar.
```

</MultipleChoice>

#### An Impostor in the Store {/* #an-impostor-in-the-store */}

The rule that apparent authority must come from the principal has one hard case. Suppose that a stranger walks onto a store's sales floor, acts as a salesperson, and takes a customer's money. The store said and did nothing to make him look like its agent, so he has no apparent authority. But if the store's own **lack of care** let him pose as its salesperson, and a customer who used ordinary care was fooled, the store may not escape by pointing to his lack of authority. This is **agency by estoppel**: the store is liable for the customer's loss because of what it failed to do.

<Picture name="sofa-showroom" />

In August 1956, a shopper in a New Jersey furniture store was helped by a tall man in a light gray suit. He took her order for bedroom furniture and \$168.50 in cash, and the furniture never came. The store had no record of the sale and said that he did not work there. In 1957, an [appeals court](https://static.case.law/nj-super/47/html/0224-01.html) took away the judgment she had won, because apparent authority cannot be proved "by the mere proof that a mountebank in fact exercised it" (a mountebank is a con artist). It allowed her a new trial, though, to show that the store's lack of care had made the trick possible. The court did not say that the store had been careless.

<MultipleChoice id="MCQ-REG-01340">

Kodiak Inc. leaves its appliance showroom unstaffed over lunch, although it knows that impostors have cheated customers of nearby stores. One day, a stranger in a suit greets Lee, a careful customer, and takes \$900 for a refrigerator that never comes. On which theory is Lee most likely to recover the \$900 from Kodiak?

- [o] Agency by estoppel, because Kodiak's lack of care made it possible
  > Kodiak knew of the danger and left the showroom to anyone who walked in, and Lee used ordinary care. In that case, a store may not escape by pointing to the impostor's lack of authority.
- Apparent authority, because the stranger acted like a salesperson
  > Apparent authority must come from the principal's words or conduct. Kodiak did nothing to hold the stranger out as its salesperson, and the stranger's own acting does not count.
- Ratification, because Kodiak allowed the stranger into its showroom
  > Ratification is a principal's approval of an act that somebody has already done in its name, with knowledge of the material facts. Kodiak approved nothing, and it kept no benefit of the sale.
- Respondeat superior, because the loss took place in Kodiak's showroom
  > Respondeat superior covers the torts of employees within the scope of employment. The stranger never worked for Kodiak, wherever the loss took place.

The stranger had no authority of any kind: Kodiak gave none, and it did nothing that made the stranger look like its agent. But a store whose own lack of care lets an impostor pose as its salesperson is liable to a customer who used ordinary care and was fooled. This is agency by estoppel. Kodiak knew that impostors were working nearby and still left its showroom unstaffed, so Lee can argue that Kodiak must bear the \$900 loss.

```drawing
id: FIG-REG-00485
# No authority of any kind, and yet Kodiak may pay
text: Questions in order. Did Kodiak give the stranger authority? If yes: Actual authority. Did Kodiak present the stranger as its agent? If yes: Apparent authority. Did Kodiak's own carelessness let it happen? If no: Kodiak is not liable. Was Lee careful? If no: Kodiak is not liable. At the end: Agency by estoppel.
fork
- Did Kodiak give the stranger authority? | Yes > Actual authority
- Did Kodiak present the stranger as its agent? | Yes > Apparent authority
- Did Kodiak's own carelessness let it happen? | No > Kodiak is not liable
- Was Lee careful? | No > Kodiak is not liable
- (end) __Agency by estoppel__
```

</MultipleChoice>

### Ratification {/* #ratification */}

A principal can ratify an unauthorized act, which binds the principal as if the act had been authorized from the start. Ratification requires that:

1. The agent purported to act on the principal's behalf.
2. The principal knew all the **material facts** when ratifying.
3. The principal ratifies the **entire** transaction. Partial ratification is not allowed.
4. The principal had **capacity** to authorize the act, both when it was done and when it was ratified.

Ratification may be express or implied from conduct, such as accepting the benefits of the contract. A principal who ratified without knowing the material facts may rescind the ratification.

<MultipleChoice id="MCQ-REG-00100">

Bear Co.'s purchasing agent, who may spend up to \$10,000, contracts in Bear's name to buy a forklift from Polar Co. for \$18,000. Bear's president learns all the terms, but Bear uses the forklift for two months before refusing to pay. Which of the following is correct?

- [o] Bear must pay \$18,000, because it ratified the contract by using the forklift.
  > With full knowledge of the terms, Bear accepted the benefits of the contract. That conduct ratifies the whole contract, which then binds Bear as if the agent had been authorized from the start.
- Bear must pay only \$10,000, the amount the agent was authorized to spend.
  > A principal must ratify the entire transaction or none of it. Having kept the benefits of the \$18,000 contract, Bear cannot hold itself to only the part the agent was authorized to make.
- Bear owes nothing, because a ratification must be express and cannot be inferred.
  > Ratification may be implied from conduct. Keeping and using the forklift for two months after learning the terms is the classic implied ratification.
- Bear owes nothing, because the agent acted beyond the actual authority Bear gave him.
  > The agent's lack of authority is what made the contract unauthorized in the first place. Ratification cures it, so Bear cannot rely on the agent's limit after ratifying.

The agent had actual authority only for purchases up to \$10,000, so the \$18,000 contract did not bind Bear when it was signed. But the agent purported to act for Bear, and Bear later ratified: its president knew all the material facts and, instead of objecting, put the forklift to use for two months. Ratification may be implied from accepting the benefits of a contract, and it covers the entire transaction, so Bear is bound to pay the full \$18,000.

</MultipleChoice>

#### Timing and Effect of Ratification {/* #timing-and-effect-of-ratification */}

<Picture name="torn-contract" />

Ratification works as if the agent had been authorized from the start, but the law limits it to protect the third party. Until the principal ratifies, no one with authority has agreed to the contract, so the third party is not bound yet either. The third party may **withdraw** at any time before ratification, and a principal who tries to ratify after that comes too late. Ratification is also ineffective after a change in circumstances that would make binding the third party unfair, such as the destruction of the subject matter, unless the third party chooses to go ahead.

Once ratification takes effect, it binds both sides: the principal is bound to the third party, and the third party is bound to the principal, whether or not it still wants the deal. Ratification also generally **releases the agent**. The agent is no longer liable to the third party for breaching the implied promise of authority, because the principal is now bound, and no longer liable to the principal for exceeding its authority, because the principal has adopted the act as its own.

> **Example:** Without authority, Bear Co.'s agent signs a contract in Bear's name to buy 500 tents from Kodiak Inc. for \$40,000. On May 3, before Bear has decided anything, Kodiak tells Bear it is withdrawing because it has found a better buyer. Bear's attempt to ratify on May 5 comes too late, and there is no contract. If Bear had ratified on May 2, Kodiak would have been bound, and the agent would have owed nothing to either party.

```drawing
id: FIG-REG-00033
# Kodiak withdraws before Bear Co. ratifies
text: A timeline. The agent signs without authority, and until Bear Co. ratifies, nobody is bound. Kodiak withdraws on May 3, so when Bear tries to ratify on May 5, there is nothing left to ratify.
slide: reg/3.1/timing
timeline 0..10
- 1 The agent signs
- 6 May 3 ;; Kodiak withdraws
- 9 May 5 ;; Bear ratifies // __=yellow too late__
- span gray 1..6 Nobody is bound yet
```

<MultipleChoice id="MCQ-REG-00101">

Without authority, an agent signs a contract in Panda Industries' name to buy a truck from Polar Co. On June 10, Polar notifies Panda that it is withdrawing. On June 12, Panda's president, knowing all the terms, notifies Polar that Panda ratifies the contract. Which of the following is correct?

- Panda may enforce the contract, because ratification relates back to the date of the agent's act.
  > Ratification relates back only when it is effective. A third party may withdraw before the principal ratifies, and Polar withdrew two days before Panda acted.
- [o] No contract exists, because Polar withdrew before Panda ratified.
  > Until ratification, the third party is not bound and may withdraw. Polar's June 10 notice came before Panda's June 12 ratification, so there was nothing left to ratify.
- Panda may enforce the contract, because Panda knew all the material facts when it ratified.
  > Knowing the material facts is a requirement for ratification, but it is not enough. The ratification must also come before the third party withdraws.
- No contract exists, because an act done without any authority cannot be ratified.
  > Ratification exists precisely to let a principal adopt an act that was unauthorized when it was done. The problem here is the timing, not the lack of authority.

The agent had no authority, so the contract did not bind Panda when it was signed, and Polar was not bound either. A principal may ratify an unauthorized act, but the ratification must come before the third party withdraws. Polar withdrew on June 10, and Panda's ratification on June 12 came too late, even though Panda knew all the terms. No contract exists.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00102">

Without authority, Bear Co.'s sales agent contracts in its name to sell snowboards to Kodiak Inc. Bear's president learns all the terms and notifies Kodiak that Bear ratifies the contract. A month later, Kodiak first objects that the agent had no authority. Which of the following is correct?

- Kodiak is not bound, because the agent lacked authority when he signed.
  > Ratification cures the lack of authority. Once Bear ratified, the contract binds as if the agent had been authorized from the start.
- Kodiak is not bound, because ratification binds only the principal.
  > Ratification binds the third party as well as the principal. Kodiak could have withdrawn before Bear ratified, but not after.
- [o] Kodiak is bound, because Bear ratified before Kodiak withdrew.
  > Bear knew all the material facts and ratified the whole contract while Kodiak was still in the deal, so the contract binds both Bear and Kodiak.
- Kodiak is bound, and it may also hold the agent liable for lacking authority.
  > Ratification generally releases the agent from liability to the third party for breaching the implied promise of authority, because the principal is now bound.

The agent purported to act for Bear, and Bear's president ratified with full knowledge of the terms before Kodiak tried to withdraw. An effective ratification binds the principal and the third party as if the agent had been authorized from the start, so Kodiak must take and pay for the snowboards. Ratification also generally releases the agent, so Kodiak has no claim against him.

```drawing
id: FIG-REG-00488
# Kodiak's chance to withdraw closed a month ago
text: A timeline. The agent signs: Without authority. Bear ratifies: Knowing all the terms. Kodiak objects: A month too late. A period: Kodiak may withdraw. A period: Both are bound.
timeline 0..10
- 1 w=320 The agent signs ;; Without authority
- 4 w=320 Bear ratifies ;; Knowing all the terms
- 9 w=320 Kodiak objects ;; A month too late
- span gray 1..4 Kodiak may withdraw
- span green 4..10 Both are bound
```

</MultipleChoice>

---

## Duties Between Principal and Agent {/* #duties-between-principal-and-agent */}

### The Agent's Duties {/* #the-agents-duties */}

An agent is a **fiduciary** of the principal and owes these duties:

| Duty | Description |
|---|---|
| **Loyalty** | Act solely in the principal's interest; no self-dealing, secret profits, or competing with the principal |
| **Obedience** | Follow the principal's reasonable and lawful instructions |
| **Care** | Use the skill and care a reasonable agent would use in similar circumstances |
| **Accounting** | Keep the principal's property separate and account for all money and property received |
| **Notification** | Tell the principal all material facts that relate to the agency |

> **Example:** Grizzly Partners hires an agent to buy a commercial building. The agent learns that the seller will accept far less than the price Grizzly authorized. The duty of **notification** requires the agent to tell Grizzly, and the duty of **loyalty** forbids the agent from buying at the lower price and pocketing the difference.

<MultipleChoice id="MCQ-REG-00103">

Grizzly Partners authorizes an agent to sell a piece of its equipment for at least \$40,000 and agrees to pay her a \$1,000 fee. A buyer offers \$48,000. The agent tells Grizzly that the best offer is \$43,000, sells the equipment to the buyer for \$48,000, sends Grizzly \$43,000, and keeps the other \$5,000. The buyer knows nothing of the arrangement. Which of the following is correct?

- The agent may keep the \$5,000, because Grizzly received more than its minimum price.
  > The \$40,000 minimum limits the agent's authority to sell; it does not cap what Grizzly is entitled to. Everything the agent receives from the sale belongs to the principal.
- [o] The agent must pay over the \$5,000, because it is a secret profit.
  > The duties of loyalty and accounting require an agent to turn over all money received in the agency. A profit made at the principal's expense without its knowledge belongs to the principal.
- The agent must pay over the \$5,000, but only if Grizzly shows it was harmed.
  > A principal recovers an agent's secret profit without proving a separate loss. In any case, Grizzly was harmed: it received \$5,000 less than the buyer paid.
- Grizzly may cancel the sale and recover the equipment from the buyer.
  > The sale was within the agent's actual authority, so it binds Grizzly, and the buyer acted in good faith. Grizzly's remedy is against the agent, not the buyer.

An agent is a fiduciary. The duty of loyalty forbids secret profits, the duty of notification required the agent to report the real \$48,000 offer, and the duty of accounting requires her to account for all money she receives for Grizzly. The sale itself was authorized, because the price exceeded the \$40,000 minimum, so the buyer keeps the equipment. The agent must pay Grizzly the \$5,000 she kept, whether or not Grizzly can show any other loss.

```drawing
id: FIG-REG-00489
# Everything the buyer paid belongs to Grizzly
text: Bars to compare. What the buyer paid: $48,000: $43,000 (sent to Grizzly) and $5,000 (kept). The least Grizzly would take: $40,000: $40,000 (so the sale itself was authorized).
stack max=48000 What the buyer paid: $48,000
- gray 43000 $43,000 ;; Sent to Grizzly
- green 5000 __$5,000__ ;; Kept
stack max=48000 The least Grizzly would take: $40,000
- gray 40000 $40,000 ;; So the sale itself was authorized
```

</MultipleChoice>

### The Principal's Duties {/* #the-principals-duties */}

| Duty | Description |
|---|---|
| **Compensation** | Pay the agreed compensation, or the reasonable value of the services if none was agreed |
| **Reimbursement** | Repay authorized expenses the agent incurs |
| **Indemnification** | Cover losses the agent suffers while acting within the scope of authority |
| **Cooperation** | Not interfere unreasonably with the agent's performance |

#### Reimbursement and Indemnification {/* #reimbursement-and-indemnification */}

<Picture name="receipts" />

The duties to reimburse and indemnify keep an agent from paying for the principal's business out of its own pocket. **Reimbursement** covers expenses the agent pays while acting within its actual authority, such as travel to meet a customer. **Indemnification** covers losses and liabilities the agent incurs in carrying out authorized acts. The most common example is a contract on which the agent is personally liable because the principal was undisclosed or partially disclosed: if the third party collects from the agent, the principal must repay the agent.

Neither duty covers losses the agent brings on itself. The principal owes nothing for expenses it did not authorize, for losses caused by the agent's own negligence, or for acts the agent knew were unauthorized or illegal. When the roles are reversed, so is the duty: if the principal has to pay a third party because of the agent's own wrong, such as an employee's negligent driving under respondeat superior, the agent must indemnify the principal.

> **Example:** Honey Security authorizes an agent to lease office space for it without revealing its identity. When Honey Security falls behind on the rent, the landlord collects \$9,000 from the agent. The agent also spent \$400 on authorized travel to find the space and paid a \$150 fine for parking illegally on one visit. Honey Security owes the agent \$9,400: \$9,000 to indemnify her and \$400 to reimburse her. The fine was for her own violation, so she bears it.

```drawing
id: FIG-REG-00034
# The rent ends up with Honey Security
text: The agent pays the landlord $9,000 of rent, because she is personally liable on the lease. Honey Security pays the agent $9,400, which is the $9,000 and her $400 of travel. She pays the $150 fine herself.
slide: reg/3.2/pay/3
svg h=380
<g><picture name="office" x="200" y="255" width="250" height="230" /><text x="200" y="310" text-anchor="middle" font-weight="500">Honey Security</text><text x="200" y="356" text-anchor="middle" class="ax">The principal</text></g>
<g><picture name="cara" x="800" y="255" width="250" height="230" /><text x="800" y="310" text-anchor="middle" font-weight="500">Agent</text><text x="800" y="356" text-anchor="middle" class="ax">Pays her own $150 fine</text></g>
<g><picture name="landlord" x="1400" y="255" width="300" height="230" /><text x="1400" y="310" text-anchor="middle" font-weight="500">Landlord</text></g>
<road y="150" from="950" to="1220" />
<road y="150" from="350" to="650" class="green" />
<text x="1085" y="100" text-anchor="middle">$9,000 of rent</text>
<text x="500" y="100" text-anchor="middle">$9,000 + $400</text>
[phone]
svg h=900
<g><picture name="landlord" x="130" y="205" width="250" height="200" /><text x="300" y="100" font-weight="500">Landlord</text></g>
<path d="M130 340V240M106 264L130 236L154 264" fill="none" stroke="var(--quiet)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><text x="184" y="302">$9,000 of rent</text>
<g><picture name="cara" x="130" y="548" width="220" height="190" /><text x="300" y="440" font-weight="500">Agent</text><text x="300" y="486" class="ax">Pays her own $150 fine</text></g>
<path d="M130 680V580M106 604L130 576L154 604" fill="none" stroke="var(--green)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><text x="184" y="642">$9,000 + $400</text>
<g><picture name="office" x="130" y="890" width="220" height="200" /><text x="300" y="780" font-weight="500">Honey Security</text><text x="300" y="826" class="ax">The principal</text></g>
```

<MultipleChoice id="MCQ-REG-00104">

An agent authorized to spend up to \$50,000 buys \$45,000 of equipment for Grizzly Partners in her own name, without mentioning Grizzly. Grizzly fails to pay, and the seller collects from her. She also paid \$1,200 of authorized travel costs and \$3,000 to repair a rental van she damaged by careless driving. Grizzly has already paid her \$2,000 fee. What amount must Grizzly pay the agent?

- \$1,200
  > This reimburses the travel but leaves the agent to bear the \$45,000. She was personally liable to the seller because Grizzly was undisclosed, but as between the two of them, Grizzly must indemnify her for an authorized purchase.
- \$45,000
  > This indemnifies the agent for the purchase but leaves out the \$1,200 of authorized travel costs, which the principal must reimburse.
- [o] \$46,200
  > Grizzly must indemnify the agent for the \$45,000 she paid on the authorized purchase and reimburse her \$1,200 of authorized travel costs.
- \$49,200
  > This also charges Grizzly for the \$3,000 van repair. A principal need not indemnify an agent for a loss caused by the agent's own negligence.

The purchase was within the agent's actual authority, so Grizzly, an undisclosed principal, is bound, and the agent was also personally liable to the seller. When the seller collected from the agent, Grizzly's duty to indemnify required it to repay her the \$45,000. Its duty to reimburse covers the \$1,200 of authorized travel costs. The \$3,000 van repair resulted from the agent's own careless driving, so she bears it, and the \$2,000 fee has already been paid. Grizzly owes \$45,000 + \$1,200 = \$46,200.

```drawing
id: FIG-REG-00490
# Grizzly covers what she did for it, not her carelessness
text: A table. Equipment, bought with authority, Amount: $45,000; Grizzly owes: $45,000. Travel, authorized, Amount: 1,200; Grizzly owes: 1,200. Van repair, her own carelessness, Amount: 3,000; Grizzly owes: 0. Fee, already paid, Amount: 2,000; Grizzly owes: 0. Total, Grizzly owes: $46,200.
table The agent's claim | Amount | Grizzly owes
- Equipment, bought with authority | $45,000 | $45,000
- Travel, authorized | 1,200 | 1,200
- Van repair, her own carelessness | 3,000 | __0__
- Fee, already paid | 2,000 | 0
- (total) Total | | $46,200
[phone]
table Her claim | Amount | Owed
- Equipment | $45,000 | $45,000
- Travel | 1,200 | 1,200
- Careless driving | 3,000 | __0__
- Fee, already paid | 2,000 | 0
- (total) Total | | $46,200
```

</MultipleChoice>

---

## Liability to Third Parties {/* #liability-to-third-parties */}

### Contracts {/* #contracts */}

Who is liable on a contract the agent signs depends on what the third party knew about the principal.

| Type of Principal | What the Third Party Knows | Principal Liable? | Agent Liable? |
|---|---|---|---|
| **Disclosed** | That there is a principal, and who it is | Yes, if the agent had authority | Generally no |
| **Partially disclosed** | That there is a principal, but not who | Yes, if the agent had authority | Yes |
| **Undisclosed** | Nothing; believes the agent acts for itself | Yes, if the agent had actual authority | Yes |

<Picture name="search" />

With an undisclosed principal, the third party thought it was dealing with the agent personally, so the agent is always liable. Under the traditional rule, once the principal is discovered, the third party may choose to hold either the principal or the agent liable, but not both. (The Restatement (Third) of Agency drops the choice: each stays liable until the third party has been paid.) An undisclosed principal cannot be bound by apparent authority, because the third party never knew there was a principal to rely on.

An agent who signs a contract without any authority, actual or apparent, is personally liable to the third party for breaching the implied promise that the agent had authority.

> **Example:** Honey Security authorizes an agent to lease office space without revealing that Honey Security is the real tenant. The landlord believes the agent is leasing for himself. Honey Security is an **undisclosed principal**, so both Honey Security and the agent are liable on the lease, and the landlord may elect which one to pursue.

What the agent writes on the lease can tell the landlord more, or nothing at all:

```drawing
id: FIG-REG-00035
# Three ways to sign the same lease
text: Three signed leases. Signed for Honey Security, the lease names a disclosed principal. Signed for "a client", it has a partially disclosed principal. Signed by the agent alone, it has an undisclosed principal. The agent is personally liable on the second and the third.
slide: reg/3.2/names/2
cards h=200
- ![contract] For Honey Security ;; Disclosed
- ![contract] For "a client" ;; Partially disclosed, so // __the agent is liable too__
- ![contract] The agent's name alone ;; Undisclosed, so // __the agent is liable too__
```

<RealExample logos="disney" title="A land buyer who kept its name quiet">

<Picture name="swamp" />

A buyer may have good reasons to stay hidden. In 1964 and 1965, Disney bought [more than 27,440 acres near Orlando](https://d23.com/we-say-its-disney/) in the names of new companies. Its lawyer, who called himself Bob Price, told people only that he represented a large corporate client. The land cost about \$180 an acre on average. Soon after Disney announced its plans, it says, [a nearby acre sold for \$131,000](https://thewaltdisneycompany.com/origins-disney-parks-expansion-florida-project-press-conference/). In this chapter's terms, a principal is partially disclosed to a seller who hears of a client but not its name, and undisclosed to a seller who hears of none.

</RealExample>

<MultipleChoice id="MCQ-REG-00105">

Grizzly Partners authorizes an agent to buy a used forklift for up to \$30,000. The agent tells the seller, Polar Co., that she is buying for a client who wants to remain anonymous, and she signs a \$28,000 purchase contract as "agent for a client." Grizzly later refuses to pay. Who is liable to Polar Co. on the contract?

- Grizzly Partners only
  > This is the rule for a disclosed principal. Polar knew there was a principal but not who it was, so the agent is liable too.
- The agent only
  > The agent acted within her actual authority (a \$28,000 purchase under a \$30,000 limit), so the principal is bound as well.
- [o] Both Grizzly Partners and the agent
  > Grizzly is a partially disclosed principal bound by its agent's authorized contract, and the agent is liable because Polar could not look to a principal it could identify.
- Neither, because Polar never learned who the principal was
  > Not knowing the principal's identity does not void the contract. It is the reason the agent becomes liable alongside the principal.

Grizzly is a partially disclosed principal: Polar knew the agent was acting for someone but not for whom. A principal is liable on a contract its agent makes with authority, and the agent had express authority to buy for up to \$30,000. Because Polar could not identify the principal, it relied on the agent's credit as well, so the agent is also liable. Polar can sue either one, though it can collect the \$28,000 only once.

```drawing
id: FIG-REG-00491
# Polar knew of a client, but not which one
text: Questions in order. Did Polar know there was a principal? If no: Undisclosed: both are liable. Did Polar know who it was? If yes: Disclosed: only Grizzly is liable. At the end: Partially disclosed: both are liable.
fork
- Did Polar know there was a principal? | No > Undisclosed: both are liable
- Did Polar know who it was? | Yes > Disclosed: only Grizzly is liable
- (end) Partially disclosed: both are liable
```

</MultipleChoice>

#### When the Hidden Principal Enforces the Contract {/* #when-the-hidden-principal-enforces-the-contract */}

A contract made for an undisclosed principal works in both directions. The third party may hold the principal to it, and the **principal may enforce it** against the third party. So may the agent, who is a party to it. It is no defense that the third party would have refused to deal with the principal, because it has a contract with the very person it meant to deal with. The answer may differ if the agent lied. A third party that asks, and is told falsely that nobody stands behind the agent, may be able to cancel the contract for fraud.

<Picture name="secret-buyer" />

A paving company once needed asphalt blocks that a competitor sold, and it suspected that the competitor would not quote it a price. So another man ordered the blocks in his own name. They turned out to be bad, and the paving company sued. The seller answered that it would never have sold to a competitor. In 1914, [New York's highest court](https://static.case.law/ny/211/html/0068-01.html) let the paving company sue all the same: the seller had never asked who the blocks were for, and nobody had said anything false. The man who ordered them was bound as well. As between him and the seller, the court said, "he is liable as principal to the same extent as if he had not been acting for another."

An agent who goes past a limit that the hidden principal set generally binds only itself, because the third party has heard of no principal to rely on. The answer can differ when the principal has put the agent in charge of its business. In 1987, a [New Mexico court](https://static.case.law/nm/106/html/0237-01.html) made a hidden principal pay for about \$25,000 of fuel, which its agent had bought for the trucking business that it ran for the principal. For purchases that are usual in such a business, the court said, the principal is liable even if it had forbidden them.

<MultipleChoice id="MCQ-REG-01341">

With authority from Bear Co., Ivy contracts in her own name to buy 500 sacks of cocoa from Polar Co. Ivy does not mention Bear, and Polar does not ask. Polar, which never sells to Bear because they compete, learns of Bear's role and will not deliver. Who may enforce the contract against Polar?

- Neither Bear nor Ivy, because Polar would not have sold to Bear
  > Polar has a contract with Ivy, the very person it meant to deal with. That it would have refused Bear is no defense when nobody told it anything false.
- Ivy only, because Polar knew of no other party to the contract
  > Ivy may enforce it, but so may Bear. An undisclosed principal is bound by the contract that its agent makes with actual authority, and it may hold the third party to it as well.
- Bear only, because Ivy was acting for Bear and not for herself
  > Bear may enforce it, but Ivy is a party too. She contracted in her own name, which makes her liable on the contract and lets her enforce it.
- [o] Either Bear or Ivy, because Ivy had authority and told no lie
  > A contract made for an undisclosed principal works in both directions. Polar could hold Bear or Ivy to it, and either of them may hold Polar to it.

Bear is an undisclosed principal, and Ivy had actual authority to buy the cocoa. The contract binds Bear, and Bear may enforce it against Polar. Ivy, who is a party to it, may enforce it too. Polar's wish not to deal with a competitor does not matter, because it got a contract with the person it chose. The answer could change if Polar had asked and Ivy had falsely said that she was buying for herself: Polar might then cancel the contract for fraud.

</MultipleChoice>

#### When Nobody Is Bound {/* #when-nobody-is-bound */}

<Picture name="chair-shop" />

An agent who signs without authority is usually liable for breaching the implied promise that it had authority, which is called the **implied warranty of authority**. That promise protects a third party who was misled. A third party who **knows** that the agent lacks authority was not misled, so the agent is not liable to it (a [Wisconsin court](https://static.case.law/wis/255/html/0634-01.html) quotes this rule from the Restatement of Agency). For the same reason the agent has no apparent authority. Unless the principal ratifies, neither the principal nor the agent is bound.

> **Example:** Grizzly Inc. sends Ida to buy chairs for its new hotel and tells the chair shop in writing that she may spend no more than \$5,000. The shop sells her \$9,000 of chairs anyway, and she signs for Grizzly. Ida had no actual authority for this order, and the shop knew it, so neither Grizzly nor Ida owes the \$9,000. If the shop had never heard of the limit, it could have relied on the authority that Grizzly gave her the appearance of having, and Grizzly alone would have owed the price.

So when the agent of a disclosed principal had no actual authority, and the principal does not ratify, two more questions settle who is bound:

```drawing
id: FIG-REG-00036
# The agent had no actual authority. Who is bound?
text: Two questions in order. If the third party knew that there was no authority, nobody is bound. If it did not know, and the principal made it look as if the agent had authority, the principal is bound. Otherwise, only the agent is liable.
fork
- Did the third party know // that there was none? | Yes > Nobody
- Did the principal make it look // as if there were authority? | Yes > The principal
- (end) Only the agent
```

<MultipleChoice id="MCQ-REG-01342">

Panda Industries writes to Grizzly Supply that Sam, its buyer, may order no more than \$10,000 of tools. Grizzly reads the letter but accepts an \$18,000 order that Sam signs in Panda's name. Panda promptly rejects the order. Who, if anyone, is liable to Grizzly?

- Panda only, because Sam signed the order in its name
  > A signature in Panda's name binds Panda only if Sam had authority. The order was over his limit, and Grizzly, which knew the limit, could not reasonably rely on any apparent authority.
- Sam only, because he implied that he had authority to sign
  > An agent without authority is usually liable for breaching the implied promise that he had it. That promise protects a third party who was misled, and Grizzly knew the truth.
- Both Panda and Sam, because Sam was still Panda's buyer
  > Sam's job gave him authority for orders up to \$10,000 and no more. Being Panda's buyer does not bind Panda, or Sam himself, on an order that Grizzly knew he could not make.
- [o] Neither of them, because Grizzly knew of Sam's limit
  > Grizzly was not misled. So Sam had no apparent authority to bind Panda, and he broke no promise to Grizzly that he had authority.

Sam had no actual authority for an \$18,000 order. He had no apparent authority either, because Panda's own letter told Grizzly where his authority stopped, so Panda is not bound, and it did not ratify the order. An agent who lacks authority is usually liable to the third party for breaching the implied promise of authority, but not to one who knew that the authority was missing. Grizzly knew, so nobody is liable to it.

```drawing
id: FIG-REG-00493
# Grizzly knew exactly where Sam's authority stopped
text: Bars to compare. The letter that Grizzly read: up to $10,000: $10,000 (Sam's authority). The order that Grizzly accepted: $18,000: $10,000 and $8,000 (over the limit, and Grizzly knew).
stack max=18000 The letter that Grizzly read: up to $10,000
- gray 10000 $10,000 ;; Sam's authority
stack max=18000 The order that Grizzly accepted: $18,000
- gray 10000 $10,000
- green 8000 $8,000 ;; Over the limit, and __Grizzly knew__
```

</MultipleChoice>

### Torts {/* #torts */}

<Picture name="max" />

A principal is liable for the **torts** of an **employee** committed within the **scope of employment** under the doctrine of **respondeat superior** (vicarious liability). Courts look at whether the act was the kind the employee was hired to do, whether it happened substantially within working hours and places, and whether it was meant, at least in part, to serve the employer. A minor side trip on the job (a **detour**) stays within the scope of employment, but a substantial departure for purely personal reasons (a **frolic**) does not. The employer is liable even if it told the employee not to act that way. The employee remains personally liable too. An employer is generally not liable for an employee's crimes unless it authorized or took part in them.

> **Example:** A Bear Co. delivery driver stops for coffee on the route and rear-ends another car. The stop is a detour, so Bear Co. is liable. If the driver instead takes the van on a weekend trip to visit family and causes the same accident, the trip is a frolic, and only the driver is liable.

```drawing
id: FIG-REG-00037
# A detour is still the job, and a frolic is not
text: A map of two trips by a Bear Co. driver. On the way to a customer, a short stop for coffee is a detour, so Bear Co. and the driver are both liable for an accident. A weekend trip to visit family is a frolic, so only the driver is liable.
slide: reg/3.2/route/2
svg h=560
<g><picture name="warehouse" x="110" y="405" width="190" height="160" /><picture name="store" x="1480" y="405" width="210" height="180" /></g>
<g><text x="110" y="462" text-anchor="middle">Bear Co.</text><text x="1480" y="462" text-anchor="middle">The customer</text></g>
<road y="350" from="220" to="1350" around="350" />
<g><picture name="delivery-truck" x="350" y="396" width="160" height="130" /></g>
<g><path d="M520 376V462Q520 482 540 482H710Q730 482 730 462V376" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><picture name="hot-coffee" x="625" y="476" width="116" height="116" /></g>
<text x="520" y="546" font-weight="500">Detour</text><text x="664" y="546">Bear Co. and the driver are liable</text>
<g><path d="M880 324V110Q880 90 900 90H1010" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><picture name="house" x="1150" y="195" width="240" height="190" /></g>
<text x="850" y="126" text-anchor="end" font-weight="500">Frolic</text><text x="850" y="176" text-anchor="end">Only the driver is liable</text>
[phone]
svg h=640
<g><picture name="warehouse" x="85" y="415" width="170" height="146" /><picture name="store" x="725" y="415" width="180" height="156" /></g>
<g><text x="85" y="464" text-anchor="middle">Bear Co.</text><text x="820" y="464" text-anchor="end">The customer</text></g>
<road y="350" from="190" to="620" />
<g><path d="M250 376V462Q250 482 270 482H400Q420 482 420 462V376" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><picture name="hot-coffee" x="335" y="473" width="110" height="110" /></g>
<text x="250" y="548" font-weight="500">Detour</text><text x="250" y="596">Bear Co. and the driver are liable</text>
<g><path d="M500 324V110Q500 90 520 90H580" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><picture name="house" x="700" y="185" width="220" height="180" /></g>
<text x="470" y="126" text-anchor="end" font-weight="500">Frolic</text><text x="470" y="174" text-anchor="end">Only the driver is liable</text>
```

<RealExample logos="walgreens" title="An expense account, a motel, and a fire">

<Picture name="motel" />

How far the job reaches is often for a jury to decide. In 1973, a Walgreens district manager worked about 17 hours, went back to his motel room, and filled out his expense account, probably while smoking. A fire started in or beside the wastebasket and did \$330,360 of damage to the motel. In 1979, the [Minnesota Supreme Court](https://static.case.law/nw2d/277/html/0011-01.html) held Walgreens liable for his share of it, 60%. Even at that hour, in a motel room, it was reasonable for the jury to find that filling out an expense account was part of his job.

</RealExample>

<MultipleChoice id="MCQ-REG-00106">

Polar Co. forbids its sales staff to speed. A Polar salesperson, driving to a customer meeting during work hours, stops at a pharmacy along her route. Back on the road, she speeds and hits a pedestrian. Who is liable to the pedestrian?

- The salesperson only, because Polar prohibited speeding
  > An employer is liable for torts within the scope of employment even when it told the employee not to act that way. Polar's rule gives it a claim against the salesperson, not a defense against the pedestrian.
- The salesperson only, because the pharmacy stop took her outside the scope of employment
  > A short stop along the route is a detour, not a frolic, and she was back on her way to the customer when the accident happened.
- Polar only, because the accident happened within the scope of her employment
  > Respondeat superior makes the employer liable as well, not instead. The employee who commits a tort remains personally liable for it.
- [o] Both Polar and the salesperson
  > She was driving to a customer meeting during work hours, so Polar is vicariously liable, and she is liable for her own negligence.

Under respondeat superior, an employer is liable for an employee's torts committed within the scope of employment. Driving to a customer meeting during work hours is the kind of work the salesperson was hired to do, and the pharmacy stop was a minor detour that ended when she resumed her route. Polar's ban on speeding does not take the accident outside the scope of employment. The salesperson remains liable too, so the pedestrian may sue either one, and Polar may seek reimbursement from her.

```drawing
id: FIG-REG-00494
# A stop along the way does not end the job
text: A timeline. Leaves for the meeting. Stops at a pharmacy. Back on the road. Hits a pedestrian. A period: Polar's work. A period: A detour. A period: Polar's work.
timeline 0..10
- 0.5 w=300 Leaves for // the meeting
- 3 w=300 Stops at // a pharmacy
- 5.5 w=300 Back on // the road
- 8.5 w=300 __Hits a pedestrian__
- span green 0.5..3 Polar's work
- span gray 3..5.5 A detour
- span green 5.5..10 Polar's work
```

</MultipleChoice>

#### Coming Back from a Frolic {/* #coming-back-from-a-frolic */}

A frolic does not last forever. Once the employee **goes back to the employer's work**, a tort can be within the scope of employment again, even if the employee is late. Meaning to go back is not enough: the employee also has to be reasonably near the place and the hours of the job again (a [New Mexico court](https://static.case.law/nm/68/html/0104-01.html) quotes this rule from the Restatement of Agency). When reasonable people could disagree on whether the employee had left the job, or had come back to it, the question goes to the jury.

> **Example:** Nora drives a flower van for Bear Co. With one delivery left, she drives 40 miles the other way to see her brother's new boat, and she backs into a fence at the lake. That is a frolic, and only Nora is liable. Two hours later, she is back in town with the flowers, and she hits a mailbox near her last customer's house. She is at work again, so Bear Co. and Nora are both liable.

```drawing
id: FIG-REG-00038
# At 5:00, the frolic is over
text: A timeline of Nora's afternoon. At 3:00 she breaks the fence at the lake, on her own trip. At 5:00 she is back in town with the flowers, and from then on she is doing Bear Co.'s work. At 5:20 she hits a mailbox near her customer, so both are liable for it.
slide: reg/3.3/van/3
timeline 0..10
- 1 3:00 ;; The fence // at the lake
- 5 5:00 ;; Back in town, // with the flowers
- 9 5:20 ;; She hits a mailbox // near her customer
- span gray 0..5 Her own trip
- span green 5..10 __Bear Co.'s work__
```

<Picture name="gavel" />

In December 1985, a chef at Snowbird, a ski resort in Utah, was asked to look in on one of its restaurants before his shift. He skied there and inspected the kitchen, then took four more runs for himself, and then headed down to start work. On the way, he hit another skier, who was badly injured. The trial judge ruled for the resort. In 1991, the [Utah Supreme Court](https://static.case.law/p2d/808/html/1037-01.html) said that a jury had to decide. It could find that he had gone back to work by then, or that four runs had never been enough to count as leaving the job.

<MultipleChoice id="MCQ-REG-01343">

At noon, a Bear Co. repair technician leaves the day's route to watch a ball game 30 miles away. At 3:00 p.m., starting back to work, the technician carelessly dents a car in the ballpark's lot. At 4:00 p.m., on the next customer's street, the technician carelessly hits a cyclist. For which accident, if either, is Bear liable?

- The dented car only, because the technician meant to go back to work
  > Meaning to go back is not enough. In the ballpark's lot, 30 miles from the route, the technician was not yet reasonably near the place of the job.
- [o] The cyclist only, because the technician was back at work by then
  > On the next customer's street, the technician was doing Bear's work again and was near the place and the hours of the job. The frolic was over, so Bear is liable.
- Both accidents, because both of them happened during working hours
  > Working hours are only one part of the test. An afternoon at a ball game is a substantial departure for personal reasons, and it was not over in the ballpark's lot.
- Neither accident, because a frolic lasts until the end of the day
  > A frolic ends once the employee has gone back to the employer's work, even if the employee is hours late.

A trip of 30 miles to watch a ball game is a frolic, so it is outside the scope of employment. The employee comes back within it only by meaning to do the employer's work again and by being reasonably near the place and the hours of the job. In the ballpark's lot, the technician had only the intent, so the technician alone is liable for the dented car. On the next customer's street, both conditions were met, so Bear is liable for the cyclist's injury, and the technician is liable too.

```drawing
id: FIG-REG-00495
# Back at work takes the intent and the place
text: A table. Means to do Bear's work?, The parked car, 3:00: Yes; The cyclist, 4:00: Yes. Near the place of the job?, The parked car, 3:00: No, 30 miles away; The cyclist, 4:00: Yes, a customer's street. Who is liable?, The parked car, 3:00: The technician only; The cyclist, 4:00: Bear and the technician.
table | The parked car, 3:00 | The cyclist, 4:00
- Means to do Bear's work? | Yes | Yes
- Near the place of the job? | No, 30 miles away | Yes, a customer's street
- (total) Who is liable? | The technician only | __Bear and the technician__
[phone]
table | Car, 3:00 | Cyclist, 4:00
- Means to work? | Yes | Yes
- Near the job? | No | Yes
- (total) Bear liable? | No | __Yes__
```

</MultipleChoice>

#### Intentional Torts and Misrepresentations {/* #intentional-torts-and-misrepresentations */}

Respondeat superior is not limited to careless driving and other negligence. An employer is also liable for an employee's **intentional torts**, such as assault or false imprisonment, when they fall within the scope of employment. That is most likely when using force or confronting people is part of the job, or when the employee acted at least partly to serve the employer: a nightclub bouncer who uses too much force removing a patron, or a store guard who wrongly detains a shopper suspected of theft. The employer is not liable when the employee acts for purely personal reasons that have nothing to do with the work, such as hitting someone over a private quarrel, even during working hours. This is liability for damages only; it does not make the employer guilty of any crime the employee committed.

<RealExample logos="baltimore-orioles" title="A pitcher, some hecklers, and a thrown ball">

<Picture name="bullpen" />

In September 1975, a Baltimore Orioles pitcher warmed up at Fenway Park in Boston while fans in the bleachers heckled him for three innings. He turned and threw the ball toward them at more than 80 miles an hour, and it went through a wire fence and hit a fan. The trial judge ended the fan's claim for battery. In 1981, an [appeals court](https://static.case.law/f2d/643/html/0020-01.html) brought it back, against the pitcher and against the team. Under Massachusetts law, a jury could find that the heckling was interfering with his work at that very moment, and that the throw was his answer to it. If so, the team could be liable for an act that nobody had hired him to do. Paying somebody back for a past annoyance would have been his own affair. The court ordered a new trial, and did not decide who should pay.

</RealExample>

A separate rule covers **misrepresentations**. A principal is liable for an agent's false statements to a third party when the agent has actual or apparent authority to make statements on that subject, such as a sales agent's statements about the goods it is authorized to sell. Because this rule rests on authority rather than on control, it applies to agents who are not employees, and the principal is liable even if it never knew of the statement. If the statement was fraudulent, the third party may rescind the contract or recover damages, and the agent who made it is liable too.

> **Example:** Kodiak Inc.'s independent sales agent tells a buyer that a used truck has never been in an accident, knowing that it has. Kodiak is liable to the buyer for the fraud, because the agent was authorized to sell the truck and describe it.

<MultipleChoice id="MCQ-REG-00107">

Panda Industries tells Lee, its warehouse security guard, never to use force. While on duty, Lee strikes a stranger to stop him from climbing the warehouse fence and, a week later, punches a delivery driver over a personal gambling debt. For which injury, if either, is Panda liable?

- [o] The stranger's injury only, because Lee was protecting Panda's property
  > Stopping an intruder was the work Lee was hired to do, so that tort is within the scope of employment. The punch over a private gambling debt served only Lee.
- Both injuries, because Lee caused both of them while he was on duty
  > Being on duty is not enough. An attack motivated by a purely personal quarrel, unrelated to the work, is outside the scope of employment even during a shift.
- Neither injury, because Panda had told Lee never to use force
  > An employer's instruction does not take conduct outside the scope of employment. Lee struck the stranger while doing the job he was hired to do.
- Neither injury, because an employer is not liable for an employee's intentional torts
  > Respondeat superior covers intentional torts that fall within the scope of employment, such as force a guard uses while protecting the employer's property.

An employer is liable for an employee's intentional torts committed within the scope of employment, including force used in doing the job the employee was hired for, even against the employer's instructions. Lee struck the stranger to protect Panda's warehouse, so Panda is liable for that injury, along with Lee. Lee punched the driver over a private debt that had nothing to do with his work, so that tort was outside the scope of employment, and only Lee is liable for it.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00108">

Ivy, an independent sales agent, sells forklifts for Bear Co. on commission and sets her own hours. Without Bear's knowledge, she tells Polar Co. that a forklift's engine was rebuilt, knowing that it was not, and Polar buys the forklift. Which of the following is correct?

- Bear is not liable, because Ivy is an independent contractor.
  > The general rule that a principal is not liable for an independent contractor's torts does not apply to misrepresentations, which rest on the agent's authority, not on the principal's control.
- Bear is not liable, because it did not know of Ivy's statement.
  > A principal is liable for an agent's misrepresentations made within the agent's authority even if the principal never knew of them.
- Only Bear is liable, because Ivy acted for a disclosed principal.
  > This borrows the contract rule that an agent for a disclosed principal is generally not liable on the contract. An agent who commits fraud is personally liable for it.
- [o] Bear and Ivy are both liable for the misrepresentation.
  > Ivy had authority to sell and describe the forklift, so Bear is liable for her statement about it, and Ivy is liable for her own fraud.

A principal is liable for an agent's misrepresentations to a third party when the agent has actual or apparent authority to make statements on that subject. Ivy was authorized to sell Bear's forklifts, which includes describing their condition, so Bear is liable to Polar even though Ivy is an independent contractor and Bear knew nothing of the lie. Ivy is liable for her own fraud. Polar may rescind the purchase or recover damages.

</MultipleChoice>

---

## Employees and Independent Contractors {/* #employees-and-independent-contractors */}

Respondeat superior generally applies only to employees, so the line between an **employee** and an **independent contractor** matters. The central question is **control**: an employer controls how an employee does the work, while a client controls only the result an independent contractor delivers.

| Factor | Employee | Independent Contractor |
|---|---|---|
| **Control** | Employer controls how the work is done | Client controls only the result |
| **Tools and equipment** | Usually provided by the employer | Usually the contractor's own |
| **Schedule** | Set by the employer | Set by the contractor |
| **Payment** | Wages or salary | By the job or project |

The same distinction drives employment taxes, covered in [Government Regulation of Business](./government-regulation-of-business.md#worker-classification).

<Picture name="demolition" />

A principal is generally **not** liable for an independent contractor's torts. The exceptions are work that is **inherently dangerous**, a principal who retains **control** over how the work is done, and duties the law makes **nondelegable**.

> **Example:** Panda Industries hires Cub Demolition, an independent contractor, to knock down an old warehouse. Demolition is **inherently dangerous**, so Panda Industries may be liable for injuries caused by Cub Demolition's negligence despite its independent contractor status.

<MultipleChoice id="MCQ-REG-00109">

Bear Co. pays Cub Courier \$12 per package to deliver its products within two days. Cub uses its own vans, hires and trains its own drivers, and plans its own routes. While delivering a Bear package, a Cub driver runs a red light and injures a cyclist. Who is liable to the cyclist?

- The driver only
  > This leaves out Cub. The driver is Cub's employee and was making a delivery, the work Cub hired him to do, so Cub is liable under respondeat superior.
- Bear and Cub, but not the driver
  > An employee who commits a tort stays personally liable for it. Vicarious liability adds the employer as a defendant; it does not release the employee.
- [o] The driver and Cub, but not Bear
  > The driver is liable for his own negligence, and Cub for its employee's tort. Cub is Bear's independent contractor, and ordinary deliveries are not inherently dangerous work.
- The driver, Cub, and Bear
  > This treats Bear as if it employed Cub's driver. Bear set only the result it wanted (packages delivered within two days), not how Cub did the work, so Cub is an independent contractor.

The central test is control over how the work is done. Bear decided what it wanted (its packages delivered within two days) and paid by the package, but Cub supplied its own vans, chose and trained its own drivers, and planned its own routes, so Cub is an independent contractor. A principal is generally not liable for an independent contractor's torts, and none of the exceptions applies: delivering packages is not inherently dangerous, Bear kept no control over how the deliveries were made, and no nondelegable duty is involved. The driver is liable for his own negligence, and Cub, his employer, is liable under respondeat superior because he was making a delivery when the accident happened.

```drawing
id: FIG-REG-00498
# Bear chose the result, and Cub chose how to get there
text: A table. What to deliver, in two days, Bear: Yes. Which vans, Cub: Yes. Which drivers, and their training, Cub: Yes. Which routes, Cub: Yes. Liable to the cyclist?, Bear: No; Cub: Yes.
table Who decided? | Bear | Cub
- What to deliver, in two days | Yes |
- Which vans | | Yes
- Which drivers, and their training | | Yes
- Which routes | | Yes
- (total) Liable to the cyclist? | No | __Yes__
[phone]
table Who decided? | Bear | Cub
- What, and by when | Yes |
- Vans | | Yes
- Drivers | | Yes
- Routes | | Yes
- (total) Liable? | No | __Yes__
```

</MultipleChoice>

### Six Cases, and Who Pays {/* #six-cases-and-who-pays */}

In a question about who is liable, one fact usually decides, so it helps to ask how the answer would change if that fact did. The first three of these cases are about contracts, and the last three about torts.

- **Chairs for a hotel.** Grizzly Inc. lets Ida spend up to \$12,000 on chairs for its new hotel. She buys 60 for \$9,000 and signs for Grizzly. The shop knew who the principal was, and Ida had authority, so **only Grizzly** is liable. If her limit had been \$5,000, and Grizzly had told the shop so in writing, **nobody** would be liable for the price.
- **A painting for a client.** At the request of Panda Industries, Leo buys a painting for \$30,000. He signs as "agent for a client", and the gallery does not learn the name. The gallery had no way to judge whether that client pays its bills, so **both** Panda and Leo are liable. Had the contract named Panda, it alone would be.
- **Blocks for a secret buyer.** A man orders paving blocks for a company, in his own name, and never mentions it. **Both** are liable. If he had been buying the blocks for his own driveway, he alone would be, although the order would have looked the same to the seller. A principal that nobody knows about answers only for what the agent does on its behalf.
- **The pitcher and the fan.** An employee who hurts somebody on purpose is liable. **The employer can be liable too** when the act was his answer to something that was getting in the way of his work. If he only wanted to settle a private quarrel, he alone is liable.
- **A flower van by a lake.** A driver who takes the employer's van 40 miles the other way for a visit of her own is on a frolic, and **only she** is liable for the fence that she breaks there. Once she is back in town on her way to the customer, **both** are liable for the mailbox that she hits.
- **A bucket of paint.** Panda Industries hires a painting company to paint its office by Friday. The painters bring their own ladders and decide how to work, and one of their buckets falls on a parked car. They are independent contractors, so **only the painting company** is liable. If a manager from Panda had stood there all day and told them where to put the ladder, when to hurry, and where to hang the bucket, Panda would have kept control over how the work was done, and **both** could be liable.

```drawing
id: FIG-REG-00039
# One fact changes, and so does the answer
text: A table of the six cases, who pays in each, and who pays once one fact changes. The hotel chairs: Grizzly Inc., then nobody. The painting for a client: the client and Leo, then only the client. The blocks for a secret buyer: the company and the man, then only the man. The pitcher and the fan: he could, and the team too, then only the pitcher. The flower van: only the driver, then the driver and Bear Co. The bucket of paint: only the painters, then the painters and Panda Industries.
slide: reg/3.3/recap
table The case | Who pays? | One fact changes
- Chairs for a hotel | Grizzly Inc. | __Nobody__: the shop knew the limit
- A painting for a client | The client and Leo | __Only the client__: it was named
- Blocks for a secret buyer | The company and the man | __Only the man__: his own driveway
- The pitcher and the fan | He could, and the team, too | __Only the pitcher__: a private quarrel
- A flower van by a lake | Only the driver | __Both__: she was back at work
- A bucket of paint | Only the painters | __Both__: the client ran the job
[phone]
table The case | Who pays? | One fact changes
- Chairs | Grizzly Inc. | __Nobody__
- Painting | The client // and Leo | __The client__
- Blocks | The company // and the man | __The man__
- Pitcher | He could, and // the team, too | __The pitcher__
- Van | The driver | __Both__
- Paint | The painters | __Both__
```

<MultipleChoice id="MCQ-REG-01344">

Polar Co. hires Cub Roofing, an independent contractor, to replace its office roof for a flat price. A bundle of shingles that Cub's crew stacked near the edge falls on a car parked in the street. Which of the following additional facts would most likely make Polar liable to the car's owner, along with Cub?

- Polar chose the color of the shingles and the date to finish by.
  > Color and a finish date describe the result that Polar wanted. A client may choose the result without controlling how the contractor does the work.
- Polar had the right to refuse to pay for a roof that leaked.
  > A client may insist on a good roof before it pays. Judging the finished work is control over the result, not over how the crew works.
- [o] Polar's manager had told the crew where to stack the shingles.
  > This is control over how the work is done, and over the very step that caused the damage. A principal who keeps that control can be liable for the contractor's tort.
- Polar paid Cub half of the flat price before the work began.
  > When the price is paid says nothing about who controls the work. Payment by the job points to an independent contractor.

A principal is generally not liable for the torts of an independent contractor. One exception is a principal who keeps control over how the work is done. Choosing the color and the finish date, refusing to pay for a bad roof, and paying half in advance all concern the result or the price. Telling the crew where to stack the shingles is control over the work itself, so Polar could be liable to the car's owner together with Cub.

</MultipleChoice>

---

## Termination of an Agency {/* #termination-of-an-agency */}

### By the Parties {/* #by-the-parties */}

<Picture name="hourglass" />

An agency ends by **mutual agreement**, by **expiration** of its term, or when its **purpose is accomplished**. Either party may also end it unilaterally: the principal by **revocation**, or the agent by **renunciation**. A party always has the **power** to end the agency this way, but may not have the **right**. If ending it breaches a contract, the party who ended it owes damages. When the contract sets no term, either party may end the agency at any time, and neither owes damages for that alone.

> **Example:** On February 1, Bear Co. hires Dana as the buyer for its bakeries, for two years at \$5,000 a month, and the contract allows neither side to end it early without cause. On August 1, Bear fires Dana without cause, with 18 months left.
>
> - **Authority:** Dana's actual authority ends on August 1, because Bear always has the power to revoke it.
> - **Pay for the rest of the term:** 18 × \$5,000 = \$90,000
> - **Less what Dana earns instead:** Dana must make a reasonable effort to find similar work, and after six months finds a job at the same pay: 12 × \$5,000 = \$60,000
> - **Damages:** \$90,000 - \$60,000 = **\$30,000**
>
> If Dana had quit without cause instead, the agency would have ended too, and Dana would owe the damages. A court will not order anyone to keep working for someone else.

<MultipleChoice id="MCQ-REG-00110">

Bear Co. signs a contract appointing Morgan its exclusive sales agent for a 2-year term, and the contract allows Bear to end it early only for cause. Six months later, although Morgan has performed well, Bear notifies Morgan that her authority is revoked. Which of the following is correct?

- [o] Bear ended the agency, but it is liable to Morgan for breach of contract.
  > A principal always has the power to revoke an agent's authority, but Bear had no right to do so here. Revoking without cause before the term ended breached the contract.
- Bear did not end the agency, because the 2-year term had not yet expired.
  > A fixed term gives the agent a right to damages if the agency ends early. It does not take away the principal's power to end it.
- Bear did not end the agency, because Morgan never agreed to end it.
  > Mutual agreement is one way to end an agency, but either party can also end it alone, by revocation or renunciation.
- Bear ended the agency and owes Morgan nothing, because a principal may always revoke.
  > A principal always has the power to revoke, but not always the right. Revoking in breach of the contract makes Bear liable for Morgan's damages.

Either party to an agency has the power to end it at any time: the principal by revocation and the agent by renunciation. Whether the party also has the right to end it depends on their contract. Bear's revocation ended Morgan's authority, but the contract promised her a 2-year term ending early only for cause, and she gave no cause. Bear therefore owes Morgan damages for breach of contract.

```drawing
id: FIG-REG-00500
# Bear had the power to end it, but not the right
text: A timeline. Start: A 2-year term. 6 months: Bear revokes, with no cause. 2 years: The term ends. A period: Agency. A period: No authority, but Bear owes damages.
timeline 0..24
- 0 w=300 Start ;; A 2-year term
- 6 w=400 6 months ;; Bear revokes, with no cause
- 24 w=300 2 years ;; The term ends
- span gray 0..6 Agency
- span green 6..24 No authority, but Bear owes damages
```

</MultipleChoice>

### By Operation of Law {/* #by-operation-of-law */}

An agency ends automatically on the **death** or **incapacity** of either party, the **bankruptcy** of the principal, the **destruction** of the subject matter, or a change in law that makes the agency **illegal**.

An **agency coupled with an interest**, in which the agent holds a property interest in the subject matter (for example, a lender authorized to sell the collateral), is an exception. The principal cannot revoke it, and it survives the principal's death or incapacity. A **durable power of attorney** also survives the principal's incapacity, but not the principal's death.

A **commission** is not an interest in this sense. A lender with a security interest has a right in the property itself, and the power to sell protects that right. An agent who is promised 6% of the price if the property sells has only a right to be paid, so the principal can still revoke the authority.

| Does the agency go on when the principal... | Ordinary agency | Durable power of attorney | Coupled with an interest |
|---|---|---|---|
| Revokes it | No | No, while the principal has capacity to revoke | Yes |
| Loses capacity | No | Yes | Yes |
| Dies | No | No | Yes |

<MultipleChoice id="MCQ-REG-00111">

As part of a loan, Morgan gives Polar Bank a security interest in her equipment and written authority to sell it if she defaults. She later notifies the bank in writing that its authority is revoked, and she then defaults. May Polar Bank sell the equipment?

- [o] Yes, because the bank's authority is coupled with an interest.
  > The bank holds a security interest in the very equipment it is authorized to sell. An agency coupled with an interest cannot be revoked by the principal, so Morgan's notice had no effect.
- No, because a principal always has the power to revoke an agent's authority.
  > That is the general rule for an ordinary agency. An agency coupled with an interest is the exception: it exists to protect the agent's own interest, so the principal cannot end it.
- No, because the bank received actual notice that its authority was revoked.
  > Notice matters when an agency can be ended by the principal, to cut off apparent authority as to third parties. Here the revocation itself was ineffective, so notice changes nothing.
- No, because an agent may not act for its own benefit when it sells the principal's property.
  > The duty of loyalty forbids an ordinary agent from serving itself at the principal's expense. The point of an agency coupled with an interest is that the agent acts to protect its own interest.

An agency coupled with an interest exists when the agent holds a property interest in the subject matter of the agency, such as a lender authorized to sell its collateral. The principal cannot revoke it, and it survives the principal's death or incapacity. Polar Bank's power to sell rests on its security interest in Morgan's equipment, so her revocation did not end it, and the bank may sell the equipment after her default.

```drawing
id: FIG-REG-00501
# The bank's authority lasts as long as its interest
text: A timeline. The loan: Equipment as collateral. Morgan revokes: No effect. Morgan defaults. The bank may sell. A period: The bank's authority to sell.
timeline 0..10
- 0.5 w=320 The loan ;; Equipment as collateral
- 4 w=320 Morgan revokes ;; __No effect__
- 7 w=320 Morgan defaults
- 9.5 w=320 The bank // may sell
- span green 0.5..10 The bank's authority to sell
```

</MultipleChoice>

### Notice to Third Parties {/* #notice-to-third-parties */}

<Picture name="agency-closed-sign" />

When an agency is ended by act of the parties, the agent's **apparent authority** continues until third parties learn of the termination. To cut it off, the principal must give:

- **Actual notice** to third parties who dealt with the agent
- **Constructive notice**, such as a newspaper notice, to third parties who knew of the agency but had not dealt with the agent

Suppose Bear Co. fires its buyer on August 1, but a supplier that has dealt with the buyer for years gets no notice until August 20. An order that the buyer signs with that supplier on August 10 still binds Bear Co.:

```drawing
id: FIG-REG-00040
# Firing the buyer ends only the actual authority
text: A timeline of August. Bear Co. fires its buyer on August 1, which ends the actual authority. The apparent authority lasts until August 20, when the supplier gets actual notice, so the order that the buyer signs on August 10 binds Bear Co.
slide: reg/3.1/notice/2
timeline 0..10
- 2.6 August 1 ;; Bear Co. fires the buyer
- 5.4 August 10 ;; The buyer signs an order
- 8.2 August 20 ;; The supplier gets notice
- span row=2 gray 0..2.6 Actual authority
- span row=1 green 0..8.2 Apparent authority
```

When an agency ends by operation of law, such as the principal's death, authority ends immediately and no notice is required. That is the traditional rule. Under the Restatement (Third) of Agency, a principal's death ends the agent's actual authority only once the agent has notice of it.

> **Example:** Abe asks Ruby to sell his shares in a family business. Abe dies in the morning, and that afternoon Ruby, who has not heard, sells the shares to a buyer who has not heard either. Under the traditional rule, Ruby's authority ended when Abe died, so the sale does not bind his estate. Under the Restatement (Third), Ruby still had actual authority, so it does.

:::tip[Exam Tip]

When a fact pattern says the principal "revoked" an agent's authority, check whether the third party was told. Without notice, apparent authority survives and the principal is still bound.

:::

<MultipleChoice id="MCQ-REG-00112">

Bear Co.'s purchasing agent has bought supplies on credit from Kodiak Inc. for several years. Bear fires him and publishes a notice only in a trade journal, which Kodiak never sees. The former agent then orders \$12,000 of supplies from Kodiak in Bear's name and disappears with them. Which of the following is correct?

- Bear is not liable, because firing the agent ended all of the agent's authority.
  > Firing the agent ended actual authority, but apparent authority continues as to third parties who have not been told of the termination.
- Bear is not liable, because it published notice of the termination.
  > Published, or constructive, notice is enough only for third parties who knew of the agency but had not dealt with the agent. Kodiak had dealt with the agent for years.
- Bear is not liable, because the agent took the supplies for himself.
  > What the agent planned to do with the goods does not matter to Kodiak's claim. Kodiak reasonably relied on authority that Bear had held out and never withdrew as to Kodiak.
- [o] Bear is liable, because Kodiak was entitled to actual notice.
  > Kodiak had dealt with the agent, so the agent's apparent authority continued until Kodiak received actual notice of the termination. It never did.

When a principal ends an agency, the agent's actual authority ends at once, but apparent authority continues until third parties learn of the termination. A third party who dealt with the agent must receive actual notice; a published notice reaches only those who knew of the agency without having dealt with the agent. Kodiak had a long course of dealing with the agent and was never told, so Bear is bound to pay for the \$12,000 order. Bear's remedy is against the former agent.

```drawing
id: FIG-REG-00502
# An old supplier has to be told in person
text: Questions in order. Had Kodiak dealt with the agent before? If no: A published notice is enough. Was Kodiak itself told that he was fired? If yes: Bear is not liable. At the end: Bear is liable for the $12,000.
fork
- Had Kodiak dealt with the agent before? | No > A published notice is enough
- Was Kodiak itself told that he was fired? | Yes > Bear is not liable
- (end) Bear is liable for the $12,000
```

</MultipleChoice>

#### When the Third Party Was Never Told {/* #when-the-third-party-was-never-told */}

A principal that forgets to give notice can be bound long after the agency ends. A doctor in Nebraska had bought malpractice insurance from Aetna through a local agency. In August 1970, Aetna's contract with the agency was canceled, apparently without anyone telling the doctor. A year later, a patient made a claim against him. He called the agency that had sold him the policy and sent it the papers, and it passed them to the wrong insurance company. Aetna refused to defend him, since his policy required him to notify Aetna immediately. In 1975, [Nebraska's highest court](https://static.case.law/neb/195/html/0059-01.html) held that his notice to the former agency was notice to Aetna. Ending an agent's authority has no effect on third persons "until they receive notice of the termination."

<Picture name="newspaper" />

The kind of notice follows from what the principal can know. It knows who has dealt with its agent, so it must reach each of them, by a call, a letter, or an email. It cannot know everyone who has heard of the agent, so for them it only has to publish, and the notice works even if they never read it. A third party who had never heard of the agency needs no notice, because the principal never led that party to believe anything.

> **Example:** Bear Co. fires Dana, its buyer, on August 1. On August 3, it publishes a notice in the bakers' newspaper, which none of Dana's suppliers reads, and it tells no one directly. On August 10, Dana places three orders in Bear's name:
>
> | Supplier | Before August 1 | Notice it needed | Is Bear bound? |
> |---|---|---|---|
> | Kodiak Corp., \$14,000 | Had sold to Dana since February | Actual | Yes |
> | Panda Industries, \$8,000 | Saw Dana's name in an ad | Constructive | No |
> | Koala Inc., \$5,000 | Had never heard of Dana | None | No |
>
> Bear must pay Kodiak the \$14,000, and it can recover its loss from Dana, who had no actual authority to order. Dana is liable to Panda and Koala for \$8,000 + \$5,000 = \$13,000, for breaching the [implied warranty of authority](#when-nobody-is-bound). A supplier that knew Dana had been fired could hold neither of them liable.

```drawing
id: FIG-REG-01393
# One email would have saved Bear Co. $14,000
text: Two bars of the same length for the three orders, $27,000 in all. With the newspaper alone, Bear Co. pays $14,000, to Kodiak Corp., and nothing on the other $13,000. With an email to Kodiak Corp. on August 5 as well, Bear Co. pays nothing on all $27,000.
slide: reg/3.14/suppliers/5
stack max=27000 With the newspaper alone
- green 14000 __Bear Co. pays $14,000__ ;; Kodiak Corp.
- gray 13000 $13,000 ;; The other two
stack max=27000 With an email to Kodiak Corp. on August 5
- gray 27000 Bear Co. pays nothing ;; $27,000 of orders
```

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Formation | Agreement, ratification, estoppel, or operation of law; no consideration or writing required, except under the equal dignities rule |
| Actual authority | Express or implied; given by the principal |
| Apparent authority | Created by the principal's conduct toward a reasonable third party |
| Ratification | Principal with full knowledge approves the entire transaction |
| Agent's duties | Loyalty, obedience, care, accounting, notification |
| Disclosed principal | Principal liable; agent generally not |
| Undisclosed principal | Principal and agent both liable; third party elects one |
| Respondeat superior | Employer liable for employee torts within the scope of employment (a detour is within it, a frolic is not) |
| Independent contractors | Generally no vicarious liability, except for inherently dangerous or nondelegable work |
| Termination | By the parties (notice needed) or by operation of law (immediate); an agency coupled with an interest is irrevocable |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00113">

Bear Co. authorizes Sam, age 17, in writing to sell its snowboards at listed prices. In Bear's name, Sam contracts to sell 40 snowboards to Polar Co. at those prices. Bear refuses to perform because Sam is a minor. Which of the following is correct?

- [o] Bear is bound, because only the principal needs capacity to make the contract.
  > The contract is Bear's, not Sam's. The principal must have capacity to enter the contracts the agent makes, but the agent need not, so a minor can be an agent.
- Bear may avoid the contract, because Sam may disaffirm contracts he makes as a minor.
  > A minor's right to disaffirm protects the minor in his own contracts. Sam signed for Bear, a principal with full capacity, so the contract is Bear's and is not voidable.
- Bear may avoid the contract, because a minor lacks capacity to serve as an agent.
  > An agent needs no particular capacity. What matters is the principal's capacity, and Bear's is not in doubt.
- Bear is bound only if it ratifies the contract after Sam reaches 18.
  > This borrows the rule that a minor may ratify his own contract after reaching majority. Sam had express authority, so there is nothing for Bear to ratify.

An agent's acts bind the principal, so only the principal must have capacity to enter the contract; a minor can serve as an agent. Bear, a corporation with full capacity, gave Sam express written authority to sell at its listed prices, and Sam sold at those prices. The contract binds Bear and Polar, and Sam's age gives Bear no way out.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00114">

Panda Industries tells Lee, a store manager, not to order more than \$5,000 of goods from any supplier. He orders \$8,000 of goods from Kodiak Inc., which knows his position but not the limit. Store managers in the area customarily buy inventory. Which of the following is correct?

- Panda is not bound, because Lee exceeded the limit Panda set.
  > The limit ended Lee's actual authority above \$5,000, but Panda put Lee in a position whose holders customarily buy inventory. Kodiak reasonably relied on that, so Lee had apparent authority.
- Panda is bound for only the \$5,000 that Lee was authorized to spend.
  > Apparent authority covers the whole order a supplier would reasonably expect a store manager to place, so Panda is bound for all \$8,000.
- Panda is bound, and it has no claim against Lee for exceeding the limit.
  > Panda is bound to Kodiak, but Lee disobeyed a reasonable instruction. An agent who exceeds his actual authority is liable to the principal for any loss it causes.
- [o] Panda is bound, and Lee is liable to Panda for any loss he caused.
  > Kodiak can hold Panda to the order through Lee's apparent authority, and Lee's breach of the duty of obedience makes him liable to Panda.

Panda's express instruction limited Lee's actual authority, so he had no actual authority for an \$8,000 order. But by making Lee a store manager, a position whose holders customarily buy inventory, Panda led Kodiak reasonably to believe he had that authority, and Kodiak knew nothing of the private limit. Lee therefore had apparent authority, and Panda is bound for the full \$8,000. Between Panda and Lee, Lee breached his duty of obedience by ignoring a reasonable instruction, so he is liable to Panda for any loss that results.

```drawing
id: FIG-REG-00504
# Kodiak could see the job, but not the limit
text: Bars to compare. What Panda told Lee: no more than $5,000: $5,000 (actual authority) and $3,000 (Lee answers to Panda). What Kodiak saw: a store manager: $8,000 (apparent authority: Panda is bound).
stack max=8000 What Panda told Lee: no more than $5,000
- gray 5000 $5,000 ;; Actual authority
- (hatch) 3000 $3,000 ;; Lee answers to Panda
stack max=8000 What Kodiak saw: a store manager
- green 8000 $8,000 ;; Apparent authority: __Panda is bound__
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00115">

Bear Co. asks Dana, an equipment broker who works on commission, to find a buyer for its printing press, but they never discuss a fee. Dana spends \$800 on ads that Bear authorized and finds Polar Co., which buys the press for \$200,000. Dana asks for a 10% commission, but brokers in the area customarily charge 6%. What amount must Bear pay Dana?

- \$800
  > This treats Dana as a volunteer because no fee was set. An agency needs no agreed fee, but when none was agreed, the principal owes the reasonable value of the agent's services.
- \$12,000
  > This is the reasonable commission, 6% of \$200,000, but it leaves out the \$800 of authorized advertising, which Bear must reimburse.
- [o] \$12,800
  > Bear owes the reasonable value of Dana's services, the customary 6% commission of \$12,000, plus reimbursement of the \$800 she spent on authorized ads.
- \$20,800
  > This uses the 10% Dana asked for after the sale. Bear never agreed to it, so Bear owes the reasonable value of her services instead.

A principal must pay the agreed compensation or, when none was agreed, the reasonable value of the agent's services, and it must reimburse expenses the agent paid with authority. Dana is a professional broker who works for commissions, so she did not act for free. The reasonable value of her services is the customary 6% commission: 6% × \$200,000 = \$12,000. Bear also authorized the advertising, so it must reimburse the \$800. Bear owes \$12,000 + \$800 = \$12,800.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00116">

Polar Co. authorizes an agent to buy a printing press for no more than \$50,000. In his own name, and without mentioning Polar, the agent contracts to buy one from Kodiak Inc. for \$65,000. Polar refuses to take the press. Which of the following is correct?

- Polar and the agent are both liable, and Kodiak may elect which one to sue.
  > The third party's choice between an undisclosed principal and its agent arises only when the agent acted with actual authority. This agent exceeded his \$50,000 limit, so Polar is not bound.
- [o] Only the agent is liable, because he exceeded his actual authority.
  > An undisclosed principal is bound only by its agent's actual authority. The agent contracted in his own name, so he is liable, and Polar is not.
- Polar is liable, because the agent had apparent authority to buy a press.
  > Apparent authority rests on what the principal led the third party to believe. Kodiak never knew there was a principal, so an undisclosed principal cannot be bound this way.
- Polar is liable for \$50,000, and the agent for the other \$15,000.
  > The contract cannot be split into the part the agent was authorized to make and the rest. Polar is not bound at all, so the agent is liable for the whole contract.

With an undisclosed principal, the third party believes it is dealing with the agent alone, so the agent is always liable on the contract. The principal is also bound only if the agent had actual authority, because apparent authority depends on the third party's belief about a principal it never knew existed. Polar authorized purchases up to \$50,000, and the agent agreed to pay \$65,000, so Polar is not bound, and Kodiak's remedy is against the agent alone.

```drawing
id: FIG-REG-00506
# A hidden principal cannot look as if it gave authority
text: Questions in order. Did Kodiak know that there was a principal? If yes: Apparent authority is possible. Did Polar authorize $65,000? If yes: Polar and the agent are liable. At the end: Only the agent is liable.
fork
- Did Kodiak know that there was a principal? | Yes > Apparent authority is possible
- Did Polar authorize $65,000? | Yes > Polar and the agent are liable
- (end) Only the agent is liable
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00117">

A Bear Co. driver runs a stop sign while making deliveries and injures a cyclist. The cyclist wins a \$60,000 judgment against Bear and the driver. Bear, which had checked the driver's record and trained him, was not negligent itself and pays the judgment in full. What may Bear recover from the driver?

- Nothing, because respondeat superior places the loss on the employer.
  > Respondeat superior makes Bear liable to the cyclist, but it does not decide who bears the loss as between Bear and the driver. The driver's own negligence caused it.
- [o] All \$60,000, because the driver's own negligence caused the loss.
  > Bear's liability was purely vicarious. An agent whose own wrong makes the principal liable to a third party must indemnify the principal for the whole loss.
- Half of the \$60,000, because Bear and the driver were both liable.
  > Being liable to the cyclist is not the same as being at fault. Bear was liable only vicariously, so the driver must repay Bear in full, not split the loss.
- Nothing, because a principal must indemnify its agent for losses on the job.
  > This reverses the duty. A principal indemnifies an agent for losses from authorized acts, not for losses caused by the agent's own negligence.

Under respondeat superior, Bear is liable for its driver's negligence within the scope of employment, and the driver remains liable for his own tort, so the cyclist could collect from either. Between Bear and the driver, however, the loss falls on the one at fault. A principal owes no indemnity for an agent's own negligence; instead, the agent must indemnify the principal that had to pay for the agent's wrong. Bear may recover the full \$60,000 from the driver.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00118">

Polar Co.'s advertisements in an industry magazine named Jo as its purchasing agent. Polar fires Jo and publishes a notice in the same magazine. Two weeks later, Jo orders supplies in Polar's name from Grizzly Supply, which had never dealt with Jo and saw the advertisements but not the notice. Which of the following is correct?

- Polar is liable, because Grizzly never received actual notice.
  > Actual notice is required only for third parties who dealt with the agent. Grizzly knew of the agency but had never dealt with Jo, so constructive notice was enough.
- [o] Polar is not liable, because constructive notice was enough.
  > A published notice ends apparent authority as to third parties who knew of the agency without having dealt with the agent, such as Grizzly.
- Polar is liable, because Grizzly never read the published notice.
  > Constructive notice works whether or not the third party reads it. That is what makes it constructive.
- Polar is liable, because Grizzly relied on Polar's earlier advertisements.
  > The advertisements created apparent authority, but Polar withdrew it by publishing the notice before Jo placed the order. Grizzly could no longer rely on them.

Polar's advertisements gave Jo apparent authority as to everyone who saw them. When Polar fired Jo, his actual authority ended at once, but his apparent authority continued until third parties received the notice the law requires. Those who had dealt with the agent need actual notice; those who only knew of the agency, like Grizzly, are cut off by constructive notice, such as a notice in a trade publication, whether or not they read it. Polar published the notice before Jo placed the order, so Jo had no authority of any kind, and Grizzly must look to Jo.

```drawing
id: FIG-REG-00508
# The notice ended what the ads had started
text: A timeline. The ads: Grizzly sees them. Polar fires Jo: A notice in the magazine. Jo orders: Polar is not bound. A period: Apparent authority. A period: No authority of any kind.
timeline 0..10
- 0.5 w=320 The ads ;; Grizzly sees them
- 5 w=360 Polar fires Jo ;; A notice in the magazine
- 9 w=320 Jo orders ;; __Polar is not bound__
- span gray 0.5..5 Apparent authority
- span green 5..10 No authority of any kind
```

</MultipleChoice>
