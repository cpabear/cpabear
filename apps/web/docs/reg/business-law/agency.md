---
uid: reg-agency
description: "Agency law: how an agency forms, actual and apparent authority, duties, liability, and termination. Free REG chapter with practice questions."
---

# Agency

## Introduction {/* #introduction */}

Businesses act through people. A corporation signs contracts through its officers, a partnership through its partners, and a sole proprietor through employees. **Agency** is the body of law that decides when one person's acts bind another. An agency relationship exists when one party, the **principal**, authorizes another, the **agent**, to act on the principal's behalf and subject to the principal's control. On the exam, agency questions usually ask whether an agent had authority, who is liable to a third party, or what duties the parties owe each other. This chapter takes those questions in order, then covers independent contractors and how an agency ends.

---

## Formation of an Agency {/* #formation-of-an-agency */}

Most agencies are created by **agreement**, which may be oral or written. No consideration is required, so a friend who agrees to run an errand for free can be an agent. The principal must have legal capacity to enter the contracts the agent will make, but the agent need not: a minor can serve as an agent.

An agency can also arise without an agreement:

- **Ratification:** the principal later approves an act that was unauthorized when it was done.
- **Estoppel:** the principal's conduct leads a third party to reasonably believe an agency exists, and the principal is not allowed to deny it.
- **Operation of law:** a court or statute recognizes an agency, for example in an emergency.

An agency agreement generally does not need to be in writing. The exception is the **equal dignities rule**: if the contract the agent will sign must be in writing under the Statute of Frauds (a sale of land, for example), the agent's authority must also be in writing. A written grant of authority is called a **power of attorney**.

<MultipleChoice id="MCQ-REG-00098">

Bear Co.'s president orally asks Lee, a retired real estate broker, to sell a parcel of Bear's land for at least \$400,000, and Lee agrees to do it without pay. Lee signs a written contract in Bear's name to sell the land to Polar Co. for \$420,000. Bear then refuses to go through with the sale. Which of the following is correct?

- Polar can enforce the contract, because Lee signed a written contract for the sale.
  > Lee's signature satisfies the Statute of Frauds only if Lee had authority to sign for Bear. Under the equal dignities rule, authority to sign a contract for land must itself be in writing.
- Polar can enforce the contract, because an agency agreement need not be in writing.
  > This is the general rule, but the equal dignities rule is the exception: when the agent's contract must be in writing, as a sale of land must, so must the agent's authority.
- Bear is not bound, because Lee received no consideration for acting as its agent.
  > An agency needs no consideration. A friend or volunteer who agrees to act for a principal is an agent, so Lee's lack of pay is not why Bear escapes the contract.
- [o] Bear is not bound, because Lee's authority to sell land was not in writing.
  > A contract to sell land falls within the Statute of Frauds, so the equal dignities rule requires the agent's authority to be in writing. Bear gave Lee only oral authority.

An agency agreement generally needs neither a writing nor consideration, so Lee became Bear's agent when Lee agreed to help. The equal dignities rule is the exception: when the contract the agent will sign must be in writing under the Statute of Frauds, the agent's authority must also be in writing. A sale of land is such a contract, and Bear's authorization was only oral, so Polar cannot enforce the contract against Bear unless Bear ratifies it in writing, which it has not done.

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

<Logos of="csx" />

What a supposed agent shows about itself can look convincing and still not count. In 2003, the railroad CSX let a man have old rail cars for scrap after he emailed from an address at recoveryexpress.com and said that he was with that company. His check bounced, and CSX sued Recovery Express for the \$115,757.36. In 2006, a [federal court in Massachusetts](https://static.case.law/f-supp-2d/415/html/0006-01.html) ruled for Recovery Express: on its own, an email address with a company's name does not create apparent authority, and neither does a business card.

<MultipleChoice id="MCQ-REG-00099">

Lee works as a clerk in Polar Co.'s warehouse and has no authority to buy anything for Polar. Lee tells Kodiak Inc., a supplier that has never dealt with Polar, that he is Polar's new purchasing manager, and he hands Kodiak a business card with that title that he printed himself. Kodiak believes him, and Lee signs a \$9,000 purchase order for supplies in Polar's name. Polar has never told Kodiak anything about Lee. Which of the following is correct?

- Polar is bound, because Kodiak believed Lee's claims of authority.
  > A third party's belief creates apparent authority only when it comes from the principal's words or conduct. An agent's own claims, and a card the agent printed, never do.
- [o] Polar is not bound, because Polar never held Lee out as its agent.
  > Lee had no actual authority, and apparent authority must rest on something the principal said or did. Polar never held Lee out to Kodiak as its buyer.
- Polar is bound, because Lee was Polar's employee when he signed the order.
  > Employment makes an employer liable for an employee's torts within the scope of employment. It does not give every employee authority to make contracts for the employer.
- Polar is bound, because Polar never told Kodiak that Lee lacked authority.
  > This misapplies the notice rule for ending an agency. Notice is needed to cut off apparent authority that the principal created; Polar never created any, so it had nothing to withdraw.

Polar is bound only if Lee had actual or apparent authority. He had no express authority, and buying supplies is not reasonably necessary to a warehouse clerk's job, so he had no implied authority either. Apparent authority arises only from the principal's words or conduct toward the third party, and Polar said and did nothing to Kodiak. Lee's own claims and his self-printed card cannot create it. Polar is not bound unless it ratifies the order, and Kodiak's remedy is against Lee, who is personally liable for breaching his implied promise that he had authority.

</MultipleChoice>

### Ratification {/* #ratification */}

A principal can ratify an unauthorized act, which binds the principal as if the act had been authorized from the start. Ratification requires that:

1. The agent purported to act on the principal's behalf.
2. The principal knew all the **material facts** when ratifying.
3. The principal ratifies the **entire** transaction. Partial ratification is not allowed.
4. The principal had **capacity** to authorize the act, both when it was done and when it was ratified.

Ratification may be express or implied from conduct, such as accepting the benefits of the contract. A principal who ratified without knowing the material facts may rescind the ratification.

<MultipleChoice id="MCQ-REG-00100">

Bear Co. authorizes its purchasing agent to buy equipment costing up to \$10,000 without further approval. Acting in Bear's name, the agent signs a contract to buy a used forklift from Polar Co. for \$18,000. Bear's president learns all the terms of the deal, says nothing to Polar, and has the forklift put to work in Bear's warehouse for two months. Bear then tells Polar it will not pay, because the agent exceeded his authority. Which of the following is correct?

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

Ratification works as if the agent had been authorized from the start, but the law limits it to protect the third party. Until the principal ratifies, no one with authority has agreed to the contract, so the third party is not bound yet either. The third party may **withdraw** at any time before ratification, and a principal who tries to ratify after that comes too late. Ratification is also ineffective after a change in circumstances that would make binding the third party unfair, such as the destruction of the subject matter, unless the third party chooses to go ahead.

Once ratification takes effect, it binds both sides: the principal is bound to the third party, and the third party is bound to the principal, whether or not it still wants the deal. Ratification also generally **releases the agent**. The agent is no longer liable to the third party for breaching the implied promise of authority, because the principal is now bound, and no longer liable to the principal for exceeding its authority, because the principal has adopted the act as its own.

> **Example:** Without authority, Bear Co.'s agent signs a contract in Bear's name to buy 500 tents from Kodiak Inc. for \$40,000. On May 3, before Bear has decided anything, Kodiak tells Bear it is withdrawing because it has found a better buyer. Bear's attempt to ratify on May 5 comes too late, and there is no contract. If Bear had ratified on May 2, Kodiak would have been bound, and the agent would have owed nothing to either party.

```drawing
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

Without authority, Panda Industries' purchasing agent signs a contract in Panda's name to buy a used delivery truck from Polar Co. for \$35,000. On June 10, Polar notifies Panda in writing that it is withdrawing from the sale. On June 12, after reviewing all the terms, Panda's president notifies Polar that Panda ratifies the contract and offers to pay the \$35,000. Which of the following is correct?

- Panda may enforce the contract, because ratification relates back to the date of the agent's act.
  > Ratification relates back only when it is effective. A third party may withdraw before the principal ratifies, and Polar withdrew two days before Panda acted.
- [o] No contract exists, because Polar withdrew before Panda ratified.
  > Until ratification, the third party is not bound and may withdraw. Polar's June 10 notice came before Panda's June 12 ratification, so there was nothing left to ratify.
- Panda may enforce the contract, because Panda knew all the material facts when it ratified.
  > Knowing the material facts is a requirement for ratification, but it is not enough. The ratification must also come before the third party withdraws.
- No contract exists, because an act done without any authority cannot be ratified.
  > Ratification exists precisely to let a principal adopt an act that was unauthorized when it was done. The problem here is the timing, not the lack of authority.

The agent had no authority, so the contract did not bind Panda when it was signed, and Polar was not bound either. A principal may ratify an unauthorized act, but the ratification must come before the third party withdraws. Polar withdrew on June 10, and Panda's ratification on June 12 came too late, even though Panda knew all the terms and offered to pay. No contract exists.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00102">

Without authority, Bear Co.'s sales agent signs a contract in Bear's name to sell 300 snowboards to Kodiak Inc. for \$45,000, with delivery in 60 days. When Bear's president learns all the terms, he writes to Kodiak that Bear ratifies the contract. Kodiak had not tried to withdraw. A month later, snowboard prices fall, and Kodiak refuses to accept delivery, pointing out that the agent had no authority to sell. Which of the following is correct?

- Kodiak is not bound, because the agent lacked authority when he signed.
  > Ratification cures the lack of authority. Once Bear ratified, the contract binds as if the agent had been authorized from the start.
- Kodiak is not bound, because ratification binds only the principal.
  > Ratification binds the third party as well as the principal. Kodiak could have withdrawn before Bear ratified, but not after.
- [o] Kodiak is bound, because Bear ratified before Kodiak withdrew.
  > Bear knew all the material facts and ratified the whole contract while Kodiak was still in the deal, so the contract binds both Bear and Kodiak.
- Kodiak is bound, and it may also hold the agent liable for lacking authority.
  > Ratification generally releases the agent from liability to the third party for breaching the implied promise of authority, because the principal is now bound.

The agent purported to act for Bear, and Bear's president ratified with full knowledge of the terms before Kodiak tried to withdraw. An effective ratification binds the principal and the third party as if the agent had been authorized from the start, so Kodiak must take and pay for the snowboards, and the later fall in prices does not matter. Ratification also generally releases the agent, so Kodiak has no claim against him.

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

</MultipleChoice>

### The Principal's Duties {/* #the-principals-duties */}

| Duty | Description |
|---|---|
| **Compensation** | Pay the agreed compensation, or the reasonable value of the services if none was agreed |
| **Reimbursement** | Repay authorized expenses the agent incurs |
| **Indemnification** | Cover losses the agent suffers while acting within the scope of authority |
| **Cooperation** | Not interfere unreasonably with the agent's performance |

#### Reimbursement and Indemnification {/* #reimbursement-and-indemnification */}

The duties to reimburse and indemnify keep an agent from paying for the principal's business out of its own pocket. **Reimbursement** covers expenses the agent pays while acting within its actual authority, such as travel to meet a customer. **Indemnification** covers losses and liabilities the agent incurs in carrying out authorized acts. The most common example is a contract on which the agent is personally liable because the principal was undisclosed or partially disclosed: if the third party collects from the agent, the principal must repay the agent.

Neither duty covers losses the agent brings on itself. The principal owes nothing for expenses it did not authorize, for losses caused by the agent's own negligence, or for acts the agent knew were unauthorized or illegal. When the roles are reversed, so is the duty: if the principal has to pay a third party because of the agent's own wrong, such as an employee's negligent driving under respondeat superior, the agent must indemnify the principal.

> **Example:** Honey Security authorizes an agent to lease office space for it without revealing its identity. When Honey Security falls behind on the rent, the landlord collects \$9,000 from the agent. The agent also spent \$400 on authorized travel to find the space and paid a \$150 fine for parking illegally on one visit. Honey Security owes the agent \$9,400: \$9,000 to indemnify her and \$400 to reimburse her. The fine was for her own violation, so she bears it.

```drawing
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

Grizzly Partners authorizes an agent to buy restaurant equipment for it, up to \$50,000, without revealing that she is acting for Grizzly. The agent buys \$45,000 of equipment in her own name and delivers it to Grizzly. Grizzly fails to pay, and the seller collects the \$45,000 from the agent. The agent also paid \$1,200 of authorized travel costs and \$3,000 to repair a rental van she damaged by careless driving on the trip. Grizzly has already paid her the \$2,000 fee it promised. What amount must Grizzly pay the agent?

- \$1,200
  > This reimburses the travel but leaves the agent to bear the \$45,000. She was personally liable to the seller because Grizzly was undisclosed, but as between the two of them, Grizzly must indemnify her for an authorized purchase.
- \$45,000
  > This indemnifies the agent for the purchase but leaves out the \$1,200 of authorized travel costs, which the principal must reimburse.
- [o] \$46,200
  > Grizzly must indemnify the agent for the \$45,000 she paid on the authorized purchase and reimburse her \$1,200 of authorized travel costs.
- \$49,200
  > This also charges Grizzly for the \$3,000 van repair. A principal need not indemnify an agent for a loss caused by the agent's own negligence.

The purchase was within the agent's actual authority, so Grizzly, an undisclosed principal, is bound, and the agent was also personally liable to the seller. When the seller collected from the agent, Grizzly's duty to indemnify required it to repay her the \$45,000. Its duty to reimburse covers the \$1,200 of authorized travel costs. The \$3,000 van repair resulted from the agent's own careless driving, so she bears it, and the \$2,000 fee has already been paid. Grizzly owes \$45,000 + \$1,200 = \$46,200.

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

With an undisclosed principal, the third party thought it was dealing with the agent personally, so the agent is always liable. Under the traditional rule, once the principal is discovered, the third party may choose to hold either the principal or the agent liable, but not both. (The Restatement (Third) of Agency drops the choice: each stays liable until the third party has been paid.) An undisclosed principal cannot be bound by apparent authority, because the third party never knew there was a principal to rely on.

An agent who signs a contract without any authority, actual or apparent, is personally liable to the third party for breaching the implied promise that the agent had authority.

> **Example:** Honey Security authorizes an agent to lease office space without revealing that Honey Security is the real tenant. The landlord believes the agent is leasing for himself. Honey Security is an **undisclosed principal**, so both Honey Security and the agent are liable on the lease, and the landlord may elect which one to pursue.

What the agent writes on the lease can tell the landlord more, or nothing at all:

```drawing
# Three ways to sign the same lease
text: Three signed leases. Signed for Honey Security, the lease names a disclosed principal. Signed for "a client", it has a partially disclosed principal. Signed by the agent alone, it has an undisclosed principal. The agent is personally liable on the second and the third.
slide: reg/3.2/names/2
cards h=200
- ![contract] For Honey Security ;; Disclosed
- ![contract] For "a client" ;; Partially disclosed, so // __the agent is liable too__
- ![contract] The agent's name alone ;; Undisclosed, so // __the agent is liable too__
```

<Logos of="disney" />

A buyer may have good reasons to stay hidden. In 1964 and 1965, Disney bought [more than 27,440 acres near Orlando](https://d23.com/we-say-its-disney/) in the names of new companies. Its lawyer, who called himself Bob Price, told people only that he represented a large corporate client. The land cost about \$180 an acre on average. Soon after Disney announced its plans, it says, [a nearby acre sold for \$131,000](https://thewaltdisneycompany.com/origins-disney-parks-expansion-florida-project-press-conference/). In this chapter's terms, a principal is partially disclosed to a seller who hears of a client but not its name, and undisclosed to a seller who hears of none.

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

</MultipleChoice>

### Torts {/* #torts */}

A principal is liable for the **torts** of an **employee** committed within the **scope of employment** under the doctrine of **respondeat superior** (vicarious liability). Courts look at whether the act was the kind the employee was hired to do, whether it happened substantially within working hours and places, and whether it was meant, at least in part, to serve the employer. A minor side trip on the job (a **detour**) stays within the scope of employment, but a substantial departure for purely personal reasons (a **frolic**) does not. The employer is liable even if it told the employee not to act that way. The employee remains personally liable too. An employer is generally not liable for an employee's crimes unless it authorized or took part in them.

> **Example:** A Bear Co. delivery driver stops for coffee on the route and rear-ends another car. The stop is a detour, so Bear Co. is liable. If the driver instead takes the van on a weekend trip to visit family and causes the same accident, the trip is a frolic, and only the driver is liable.

```drawing
# A detour is still the job, and a frolic is not
text: A map of two trips by a Bear Co. driver. On the way to a customer, a short stop for coffee is a detour, so Bear Co. and the driver are both liable for an accident. A weekend trip to visit family is a frolic, so only the driver is liable.
slide: reg/3.2/route/2
svg h=560
<g><picture name="warehouse" x="110" y="405" width="190" height="160" /><picture name="store" x="1480" y="405" width="210" height="180" /></g>
<g><text x="110" y="462" text-anchor="middle">Bear Co.</text><text x="1480" y="462" text-anchor="middle">The customer</text></g>
<road y="350" from="220" to="1350" around="350" />
<g><picture name="delivery-truck" x="350" y="396" width="160" height="130" /></g>
<g><path d="M520 376V462Q520 482 540 482H710Q730 482 730 462V376" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><icon name="coffee" x="625" y="396" size="60" /></g>
<text x="520" y="546" font-weight="500">Detour</text><text x="664" y="546">Bear Co. and the driver are liable</text>
<g><path d="M880 324V110Q880 90 900 90H1010" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><picture name="house" x="1150" y="195" width="240" height="190" /></g>
<text x="850" y="126" text-anchor="end" font-weight="500">Frolic</text><text x="850" y="176" text-anchor="end">Only the driver is liable</text>
[phone]
svg h=640
<g><picture name="warehouse" x="85" y="415" width="170" height="146" /><picture name="store" x="725" y="415" width="180" height="156" /></g>
<g><text x="85" y="464" text-anchor="middle">Bear Co.</text><text x="820" y="464" text-anchor="end">The customer</text></g>
<road y="350" from="190" to="620" />
<g><path d="M250 376V462Q250 482 270 482H400Q420 482 420 462V376" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><icon name="coffee" x="335" y="396" size="60" /></g>
<text x="250" y="548" font-weight="500">Detour</text><text x="250" y="596">Bear Co. and the driver are liable</text>
<g><path d="M500 324V110Q500 90 520 90H580" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" /><picture name="house" x="700" y="185" width="220" height="180" /></g>
<text x="470" y="126" text-anchor="end" font-weight="500">Frolic</text><text x="470" y="174" text-anchor="end">Only the driver is liable</text>
```

<Logos of="walgreens" />

How far the job reaches is often for a jury to decide. In 1973, a Walgreens district manager worked about 17 hours, went back to his motel room, and filled out his expense account, probably while smoking. A fire started in or beside the wastebasket and did \$330,360 of damage to the motel. In 1979, the [Minnesota Supreme Court](https://static.case.law/nw2d/277/html/0011-01.html) held Walgreens liable for his share of it, 60%. Even at that hour, in a motel room, it was reasonable for the jury to find that filling out an expense account was part of his job.

<MultipleChoice id="MCQ-REG-00106">

Polar Co. requires its sales staff to obey speed limits and fires anyone caught speeding. A Polar salesperson, driving her company car to a customer meeting during work hours, stops at a pharmacy along her route to pick up a prescription. Back on the road and speeding to make up the lost time, she hits a pedestrian. Who is liable to the pedestrian?

- The salesperson only, because Polar prohibited speeding
  > An employer is liable for torts within the scope of employment even when it told the employee not to act that way. Polar's rule gives it a claim against the salesperson, not a defense against the pedestrian.
- The salesperson only, because the pharmacy stop took her outside the scope of employment
  > A short stop along the route is a detour, not a frolic, and she was back on her way to the customer when the accident happened.
- Polar only, because the accident happened within the scope of her employment
  > Respondeat superior makes the employer liable as well, not instead. The employee who commits a tort remains personally liable for it.
- [o] Both Polar and the salesperson
  > She was driving to a customer meeting during work hours, so Polar is vicariously liable, and she is liable for her own negligence.

Under respondeat superior, an employer is liable for an employee's torts committed within the scope of employment. Driving to a customer meeting during work hours is the kind of work the salesperson was hired to do, and the pharmacy stop was a minor detour that ended when she resumed her route. Polar's ban on speeding does not take the accident outside the scope of employment. The salesperson remains liable too, so the pedestrian may sue either one, and Polar may seek reimbursement from her.

</MultipleChoice>

#### Intentional Torts and Misrepresentations {/* #intentional-torts-and-misrepresentations */}

Respondeat superior is not limited to careless driving and other negligence. An employer is also liable for an employee's **intentional torts**, such as assault or false imprisonment, when they fall within the scope of employment. That is most likely when using force or confronting people is part of the job, or when the employee acted at least partly to serve the employer: a nightclub bouncer who uses too much force removing a patron, or a store guard who wrongly detains a shopper suspected of theft. The employer is not liable when the employee acts for purely personal reasons that have nothing to do with the work, such as hitting someone over a private quarrel, even during working hours. This is liability for damages only; it does not make the employer guilty of any crime the employee committed.

A separate rule covers **misrepresentations**. A principal is liable for an agent's false statements to a third party when the agent has actual or apparent authority to make statements on that subject, such as a sales agent's statements about the goods it is authorized to sell. Because this rule rests on authority rather than on control, it applies to agents who are not employees, and the principal is liable even if it never knew of the statement. If the statement was fraudulent, the third party may rescind the contract or recover damages, and the agent who made it is liable too.

> **Example:** Kodiak Inc.'s independent sales agent tells a buyer that a used truck has never been in an accident, knowing that it has. Kodiak is liable to the buyer for the fraud, because the agent was authorized to sell the truck and describe it.

<MultipleChoice id="MCQ-REG-00107">

Panda Industries employs Lee as a night security guard at its warehouse and tells him never to use force. One night Lee catches a stranger climbing the warehouse fence and, to stop him, strikes him with a flashlight, injuring him. The next week, during his shift, Lee punches a delivery driver in the warehouse lot during an argument over a personal gambling debt between them. For which injury, if either, is Panda liable?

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

Bear Co. hires Ivy, an independent sales agent paid only by commission, to sell its used forklifts. Ivy uses her own car and office and sets her own hours. To close a sale, Ivy tells Polar Co. that a forklift's engine was rebuilt last year, knowing that it was not. Polar buys the forklift for \$20,000 and later learns the truth. Bear knew nothing of Ivy's statement. Which of the following is correct?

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

A principal is generally **not** liable for an independent contractor's torts. The exceptions are work that is **inherently dangerous**, a principal who retains **control** over how the work is done, and duties the law makes **nondelegable**.

> **Example:** Panda Industries hires Cub Demolition, an independent contractor, to knock down an old warehouse. Demolition is **inherently dangerous**, so Panda Industries may be liable for injuries caused by Cub Demolition's negligence despite its independent contractor status.

<MultipleChoice id="MCQ-REG-00109">

Bear Co. hires Cub Courier, a delivery company, to deliver Bear's products to customers in the city. Bear pays Cub \$12 per package and requires every package to arrive within two days. Cub uses its own vans, hires and trains its own drivers, and plans its own routes. While delivering a Bear package, a Cub driver runs a red light and injures a cyclist. Who is liable to the cyclist?

- The driver only
  > This leaves out Cub. The driver is Cub's employee and was making a delivery, the work Cub hired him to do, so Cub is liable under respondeat superior.
- Bear and Cub, but not the driver
  > An employee who commits a tort stays personally liable for it. Vicarious liability adds the employer as a defendant; it does not release the employee.
- [o] The driver and Cub, but not Bear
  > The driver is liable for his own negligence, and Cub for its employee's tort. Cub is Bear's independent contractor, and ordinary deliveries are not inherently dangerous work.
- The driver, Cub, and Bear
  > This treats Bear as if it employed Cub's driver. Bear set only the result it wanted (packages delivered within two days), not how Cub did the work, so Cub is an independent contractor.

The central test is control over how the work is done. Bear decided what it wanted (its packages delivered within two days) and paid by the package, but Cub supplied its own vans, chose and trained its own drivers, and planned its own routes, so Cub is an independent contractor. A principal is generally not liable for an independent contractor's torts, and none of the exceptions applies: delivering packages is not inherently dangerous, Bear kept no control over how the deliveries were made, and no nondelegable duty is involved. The driver is liable for his own negligence, and Cub, his employer, is liable under respondeat superior because he was making a delivery when the accident happened.

</MultipleChoice>

---

## Termination of an Agency {/* #termination-of-an-agency */}

### By the Parties {/* #by-the-parties */}

An agency ends by **mutual agreement**, by **expiration** of its term, or when its **purpose is accomplished**. Either party may also end it unilaterally: the principal by **revocation**, or the agent by **renunciation**. A party always has the **power** to end the agency this way, but may not have the **right**. If ending it breaches a contract, the party who ended it owes damages.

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

</MultipleChoice>

### By Operation of Law {/* #by-operation-of-law */}

An agency ends automatically on the **death** or **incapacity** of either party, the **bankruptcy** of the principal, the **destruction** of the subject matter, or a change in law that makes the agency **illegal**.

An **agency coupled with an interest**, in which the agent holds a property interest in the subject matter (for example, a lender authorized to sell the collateral), is an exception. The principal cannot revoke it, and it survives the principal's death or incapacity. A **durable power of attorney** also survives the principal's incapacity, but not the principal's death.

<MultipleChoice id="MCQ-REG-00111">

Morgan, a sole proprietor, borrows \$80,000 from Polar Bank. As part of the loan, she gives the bank a security interest in her equipment, worth about \$95,000, and signs a written authorization for the bank to sell the equipment if she defaults. A year later Morgan sends the bank written notice that its authority to sell is revoked, and she then defaults on the loan. May Polar Bank sell the equipment?

- [o] Yes, because the bank's authority is coupled with an interest.
  > The bank holds a security interest in the very equipment it is authorized to sell. An agency coupled with an interest cannot be revoked by the principal, so Morgan's notice had no effect.
- No, because a principal always has the power to revoke an agent's authority.
  > That is the general rule for an ordinary agency. An agency coupled with an interest is the exception: it exists to protect the agent's own interest, so the principal cannot end it.
- No, because the bank received actual notice that its authority was revoked.
  > Notice matters when an agency can be ended by the principal, to cut off apparent authority as to third parties. Here the revocation itself was ineffective, so notice changes nothing.
- No, because an agent may not act for its own benefit when it sells the principal's property.
  > The duty of loyalty forbids an ordinary agent from serving itself at the principal's expense. The point of an agency coupled with an interest is that the agent acts to protect its own interest.

An agency coupled with an interest exists when the agent holds a property interest in the subject matter of the agency, such as a lender authorized to sell its collateral. The principal cannot revoke it, and it survives the principal's death or incapacity. Polar Bank's power to sell rests on its security interest in Morgan's equipment, so her revocation did not end it, and the bank may sell the equipment after her default. The loan balance and the equipment's value do not affect the answer.

</MultipleChoice>

### Notice to Third Parties {/* #notice-to-third-parties */}

When an agency is ended by act of the parties, the agent's **apparent authority** continues until third parties learn of the termination. To cut it off, the principal must give:

- **Actual notice** to third parties who dealt with the agent
- **Constructive notice**, such as a newspaper notice, to third parties who knew of the agency but had not dealt with the agent

Suppose Bear Co. fires its buyer on August 1, but a supplier that has dealt with the buyer for years gets no notice until August 20. An order that the buyer signs with that supplier on August 10 still binds Bear Co.:

```drawing
# Firing the buyer ends only the actual authority
text: A timeline of August. Bear Co. fires its buyer on August 1, which ends the actual authority. The apparent authority lasts until August 20, when the supplier gets actual notice, so the order that the buyer signs on August 10 binds Bear Co.
slide: reg/3.1/notice
timeline 0..10
- 2.6 August 1 ;; Bear Co. fires the buyer
- 5.4 August 10 ;; The buyer signs an order
- 8.2 August 20 ;; The supplier gets notice
- span row=2 gray 0..2.6 Actual authority
- span row=1 green 0..8.2 Apparent authority
```

When an agency ends by operation of law, such as the principal's death, authority ends immediately and no notice is required. That is the traditional rule. Under the Restatement (Third) of Agency, a principal's death ends the agent's actual authority only once the agent has notice of it.

:::tip[Exam Tip]

When a fact pattern says the principal "revoked" an agent's authority, check whether the third party was told. Without notice, apparent authority survives and the principal is still bound.

:::

<MultipleChoice id="MCQ-REG-00112">

For several years, Bear Co.'s purchasing agent has bought supplies on credit from Kodiak Inc. in Bear's name. Bear fires the agent and publishes a notice of the termination in a trade journal, but it does not notify Kodiak directly, and Kodiak does not see the notice. The former agent then orders \$12,000 of supplies from Kodiak in Bear's name and disappears with them. Which of the following is correct?

- Bear is not liable, because firing the agent ended all of the agent's authority.
  > Firing the agent ended actual authority, but apparent authority continues as to third parties who have not been told of the termination.
- Bear is not liable, because it published notice of the termination.
  > Published, or constructive, notice is enough only for third parties who knew of the agency but had not dealt with the agent. Kodiak had dealt with the agent for years.
- Bear is not liable, because the agent took the supplies for himself.
  > What the agent planned to do with the goods does not matter to Kodiak's claim. Kodiak reasonably relied on authority that Bear had held out and never withdrew as to Kodiak.
- [o] Bear is liable, because Kodiak was entitled to actual notice.
  > Kodiak had dealt with the agent, so the agent's apparent authority continued until Kodiak received actual notice of the termination. It never did.

When a principal ends an agency, the agent's actual authority ends at once, but apparent authority continues until third parties learn of the termination. A third party who dealt with the agent must receive actual notice; a published notice reaches only those who knew of the agency without having dealt with the agent. Kodiak had a long course of dealing with the agent and was never told, so Bear is bound to pay for the \$12,000 order. Bear's remedy is against the former agent.

</MultipleChoice>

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

Bear Co. signs a written agency agreement with Sam, age 17, authorizing him to sell Bear's snowboards to retail stores at Bear's listed prices. Sam signs a contract in Bear's name to sell 40 snowboards to Polar Co. for \$12,000, at the listed prices. Before delivery, the market price of snowboards rises sharply, and Bear refuses to perform, arguing that the contract is voidable because Sam is a minor. Which of the following is correct?

- [o] Bear is bound, because only the principal needs capacity to make the contract.
  > The contract is Bear's, not Sam's. The principal must have capacity to enter the contracts the agent makes, but the agent need not, so a minor can be an agent.
- Bear may avoid the contract, because Sam may disaffirm contracts he makes as a minor.
  > A minor's right to disaffirm protects the minor in his own contracts. Sam signed for Bear, a principal with full capacity, so the contract is Bear's and is not voidable.
- Bear may avoid the contract, because a minor lacks capacity to serve as an agent.
  > An agent needs no particular capacity. What matters is the principal's capacity, and Bear's is not in doubt.
- Bear is bound only if it ratifies the contract after Sam reaches 18.
  > This borrows the rule that a minor may ratify his own contract after reaching majority. Sam had express authority, so there is nothing for Bear to ratify.

An agent's acts bind the principal, so only the principal must have capacity to enter the contract; a minor can serve as an agent. Bear, a corporation with full capacity, gave Sam express written authority to sell at its listed prices, and Sam sold at those prices. The contract binds Bear and Polar, and Sam's age gives Bear no way out. The rise in the market price only explains why Bear wants one.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00114">

Panda Industries appoints Lee as manager of one of its sporting goods stores. Store managers in the area customarily buy inventory for their stores, but Panda privately tells Lee not to order more than \$5,000 of goods from any supplier without its approval. Without approval, Lee orders \$8,000 of goods from Kodiak Inc., which knows Lee is the store's manager but knows nothing of the limit. Panda refuses to pay. Which of the following is correct?

- Panda is not bound, because Lee exceeded the limit Panda set.
  > The limit ended Lee's actual authority above \$5,000, but Panda put Lee in a position whose holders customarily buy inventory. Kodiak reasonably relied on that, so Lee had apparent authority.
- Panda is bound for only the \$5,000 that Lee was authorized to spend.
  > Apparent authority covers the whole order a supplier would reasonably expect a store manager to place, so Panda is bound for all \$8,000.
- Panda is bound, and it has no claim against Lee for exceeding the limit.
  > Panda is bound to Kodiak, but Lee disobeyed a reasonable instruction. An agent who exceeds his actual authority is liable to the principal for any loss it causes.
- [o] Panda is bound, and Lee is liable to Panda for any loss he caused.
  > Kodiak can hold Panda to the order through Lee's apparent authority, and Lee's breach of the duty of obedience makes him liable to Panda.

Panda's express instruction limited Lee's actual authority, so he had no actual authority for an \$8,000 order. But by making Lee a store manager, a position whose holders customarily buy inventory, Panda led Kodiak reasonably to believe he had that authority, and Kodiak knew nothing of the private limit. Lee therefore had apparent authority, and Panda is bound for the full \$8,000. Between Panda and Lee, Lee breached his duty of obedience by ignoring a reasonable instruction, so he is liable to Panda for any loss that results.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00115">

Bear Co. asks Dana, an equipment broker who earns her living on commissions, to find a buyer for Bear's used printing press. They never discuss a fee. Bear authorizes Dana to advertise the press, and she spends \$800 on ads. Dana finds Polar Co., which buys the press from Bear for \$200,000. Brokers in the area customarily charge a 6% commission on such sales. After the sale, Dana asks for 10%, and Bear refuses to pay anything because no fee was ever agreed. What amount must Bear pay Dana?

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

Polar Co. authorizes an agent in writing to buy a used printing press for it for no more than \$50,000 and tells him not to reveal that he is buying for Polar. The agent signs a contract in his own name to buy a press from Kodiak Inc. for \$65,000. Kodiak later learns that the agent was acting for Polar, and Polar refuses to take the press. Which of the following is correct?

- Polar and the agent are both liable, and Kodiak may elect which one to sue.
  > The third party's choice between an undisclosed principal and its agent arises only when the agent acted with actual authority. This agent exceeded his \$50,000 limit, so Polar is not bound.
- [o] Only the agent is liable, because he exceeded his actual authority.
  > An undisclosed principal is bound only by its agent's actual authority. The agent contracted in his own name, so he is liable, and Polar is not.
- Polar is liable, because the agent had apparent authority to buy a press.
  > Apparent authority rests on what the principal led the third party to believe. Kodiak never knew there was a principal, so an undisclosed principal cannot be bound this way.
- Polar is liable for \$50,000, and the agent for the other \$15,000.
  > The contract cannot be split into the part the agent was authorized to make and the rest. Polar is not bound at all, so the agent is liable for the whole contract.

With an undisclosed principal, the third party believes it is dealing with the agent alone, so the agent is always liable on the contract. The principal is also bound only if the agent had actual authority, because apparent authority depends on the third party's belief about a principal it never knew existed. Polar authorized purchases up to \$50,000, and the agent agreed to pay \$65,000, so Polar is not bound, and Kodiak's remedy is against the agent alone.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00117">

A Bear Co. delivery driver, making deliveries in a Bear van during his shift, runs a stop sign and injures a cyclist. The cyclist sues Bear and the driver and wins a \$60,000 judgment against both, which Bear pays in full. Bear was not negligent itself: it checked the driver's record before hiring him and trained him. What may Bear recover from the driver?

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

For years, Polar Co.'s advertisements in an industry magazine named Jo as its purchasing agent. Grizzly Supply saw the advertisements but had never sold anything to Jo. Polar fires Jo and publishes a notice of the termination in the same magazine, which Grizzly's managers do not read. Two weeks later, Jo orders \$7,000 of supplies from Grizzly in Polar's name and keeps them. Which of the following is correct?

- Polar is liable, because Grizzly never received actual notice.
  > Actual notice is required only for third parties who dealt with the agent. Grizzly knew of the agency but had never dealt with Jo, so constructive notice was enough.
- [o] Polar is not liable, because constructive notice was enough.
  > A published notice ends apparent authority as to third parties who knew of the agency without having dealt with the agent, such as Grizzly.
- Polar is liable, because Grizzly never read the published notice.
  > Constructive notice works whether or not the third party reads it. That is what makes it constructive.
- Polar is liable, because Grizzly relied on Polar's earlier advertisements.
  > The advertisements created apparent authority, but Polar withdrew it by publishing the notice before Jo placed the order. Grizzly could no longer rely on them.

Polar's advertisements gave Jo apparent authority as to everyone who saw them. When Polar fired Jo, his actual authority ended at once, but his apparent authority continued until third parties received the notice the law requires. Those who had dealt with the agent need actual notice; those who only knew of the agency, like Grizzly, are cut off by constructive notice, such as a notice in a trade publication, whether or not they read it. Polar published the notice before Jo placed the order, so Jo had no authority of any kind, and Grizzly must look to Jo.

</MultipleChoice>
