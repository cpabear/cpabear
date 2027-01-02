---
uid: reg-debtor-creditor-relationships
description: "Suretyship, secured transactions under UCC Article 9, perfection and priority, and bankruptcy. Free REG chapter with practice questions."
---

# Debtor-Creditor Relationships

## Introduction {/* #introduction */}

<Picture name="banker" />

A creditor who lends money wants two kinds of protection: someone else to pay if the debtor does not, and property it can take if the debt goes unpaid. The first comes from **sureties and guarantors**, and the second from a **security interest** under Article 9 of the Uniform Commercial Code (UCC). When a debtor cannot pay its creditors at all, **federal bankruptcy law** decides how its property is divided and which debts survive. This chapter covers those three areas in that order: the rights and duties of sureties, attaching, perfecting, and enforcing a security interest, and how bankruptcy works.

---

## Sureties and Guarantors {/* #sureties-and-guarantors */}

### Definitions {/* #definitions */}

A **surety** (or co-maker) is **primarily liable** on the debtor's obligation. The creditor may demand payment from the surety as soon as the debtor defaults, without first trying to collect from the debtor or even notifying the surety of the default.

A **guarantor** promises to pay if the debtor does not, and the terms of the guaranty decide how quickly the creditor can come after the guarantor:

- A **guarantor of payment** is, like a surety, liable as soon as the debtor defaults.
- A **guarantor of collection** is liable only after the creditor has tried and failed to collect from the debtor, for example by obtaining a judgment it cannot collect.

A promise to answer for another person's debt must be **in writing** under the Statute of Frauds, unless the promisor's main purpose is to benefit itself (the **main purpose rule**).

:::info[Real-world example: SBA Form 148 Unconditional Guarantee]

Under a [rule of the Small Business Administration (SBA)](https://www.law.cornell.edu/cfr/text/13/120.160), owners who hold at least a 20% ownership interest in a small business borrowing through the SBA's main loan program generally must personally guarantee the loan. That program approved [about 56,000 loans](https://www.sba.gov/sba-newsroom/2026/11/02/sba-fuels-main-street-growth-100-billion-delivered-fy26/) in the fiscal year that ended September 30, 2026, and a business with four equal owners can have four guarantors on one loan. [SBA Form 148](https://cdn.www.sba.gov/app/uploads/2020/09/23211002/sba_elending_clc_forms148-508.pdf) (*Unconditional Guarantee*) states primary liability plainly: "Lender is not required to seek payment from any other source before demanding payment from Guarantor." Signing Form 148 makes the business owner a **guarantor of payment** (liable immediately upon default, just like a surety), not a guarantor of collection.

:::

<MultipleChoice id="MCQ-REG-00143">

Grizzly Inc. guarantees payment of Kodiak Corp.'s \$90,000 loan from Polar Bank, and Panda Industries guarantees its collection, both in writing. Kodiak, which has enough assets to pay, misses a payment and is in default. Without suing Kodiak or notifying either guarantor, from which guarantor may Polar Bank collect now?

- [o] Grizzly only
  > A guarantor of payment, like a surety, is liable as soon as the debtor defaults, with no need for the creditor to notify it or sue the debtor first. A guarantor of collection is not.
- Panda only
  > This reverses the two kinds of guaranty. The guarantor of collection is the one the creditor reaches only after it has tried and failed to collect from the debtor.
- Both Grizzly and Panda
  > This treats every guarantor as primarily liable. Panda guaranteed collection, so Polar Bank must first try to collect from Kodiak before it can turn to Panda.
- Neither, until the bank sues Kodiak
  > Suing the debtor first is a condition only for a guarantor of collection. A guarantor of payment may be pursued as soon as the debtor defaults.

The terms of a guaranty decide how quickly the creditor can come after the guarantor. A guarantor of payment, like a surety, is liable as soon as the debtor defaults, and the creditor need not notify it or sue the debtor first, so Polar Bank may collect from Grizzly now. A guarantor of collection is liable only after the creditor has tried and failed to collect from the debtor, for example by obtaining a judgment it cannot collect. Kodiak can pay, and the bank has not tried to collect from it, so Panda is not yet liable.

```drawing
id: FIG-REG-00544
# One word decides who pays now and who waits
text: A table. Guarantees, Grizzly: Payment; Panda: Collection. Liable from, Grizzly: Kodiak's default; Panda: A failed try to collect. Can the bank collect now?, Grizzly: Yes; Panda: Not yet.
table | Grizzly | Panda
- Guarantees | __Payment__ | __Collection__
- Liable from | Kodiak's default | A failed try to collect
- (total) Can the bank collect now? | Yes | Not yet
[phone]
table | Grizzly | Panda
- Guarantees | __Payment__ | __Collection__
- Liable | On default | If all else fails
- (total) Now? | Yes | Not yet
```

</MultipleChoice>

### The Surety's Rights {/* #the-suretys-rights */}

| Right | Description |
|---|---|
| **Exoneration** | Before paying, ask a court to compel the debtor to pay a debt that is due |
| **Reimbursement** | After paying, recover the amount paid from the debtor |
| **Subrogation** | After paying, step into the creditor's shoes, including its rights in any collateral |
| **Contribution** | After paying more than its share, recover the excess from co-sureties |

The first three are rights against the debtor, and contribution is a right against the other sureties. Which of the three a surety has depends on whether it has paid yet. Suppose that Anna guarantees Koala Inc.'s bank loan, that the bank also has a security interest in Koala's projector, and that Koala defaults. Before Anna pays, she may ask a court to make Koala pay its own debt (exoneration). After she pays the bank in full, she may demand her money back from Koala (reimbursement), and she also takes over the bank's security interest (subrogation). If Koala has no cash, she can still collect from the projector.

```drawing
id: FIG-REG-01398
# Has Anna paid the bank yet?
text: A timeline that starts when Koala Inc. defaults. Until Anna pays the bank, she has the right of exoneration. Once she has paid, she has the rights of reimbursement and subrogation.
slide: reg/4.1/koala
timeline 0..10 pad=40
- 0 Koala Inc. defaults
- 4.8 Anna pays
- span gray row=1 0..4.8 Exoneration: make the company pay
- span green row=1 4.8..10 Reimbursement: get the money back
- span green row=2 4.8..10 Subrogation: take the bank's place
[phone]
table Right | When | What it does
- Exoneration | Before she pays | Makes Koala Inc. pay
- Reimbursement | After she pays | Gets the money back
- Subrogation | After she pays | Takes the bank's place
```

<MultipleChoice id="MCQ-REG-00144">

Polar Bank has a perfected security interest in Kodiak Corp.'s truck to secure a \$40,000 loan. The only surety is Grizzly Inc. When Kodiak, which has few other assets, defaults, Grizzly pays the full \$40,000. Which of the following rights lets Grizzly enforce Polar Bank's security interest in the truck?

- Reimbursement
  > Reimbursement lets Grizzly recover the \$40,000 from Kodiak, but by itself it is only an unsecured claim. It does not give Grizzly the bank's rights in the truck.
- [o] Subrogation
  > A surety that pays the debt steps into the creditor's shoes, taking over the creditor's rights against the debtor, including its security interest in the collateral.
- Exoneration
  > Exoneration is a right a surety uses before it pays, asking a court to make the debtor pay a debt that is due. Grizzly has already paid.
- Contribution
  > Contribution lets a surety that paid more than its share recover the excess from co-sureties. Grizzly is the only surety, and contribution gives no rights in collateral.

A surety that pays the creditor has two rights against the debtor. Reimbursement lets it recover what it paid, as an unsecured claim. Subrogation lets it step into the creditor's shoes, so Grizzly takes over Polar Bank's perfected security interest in the truck and can enforce it against Kodiak, which matters because Kodiak has few other assets. Exoneration is used before paying, and contribution runs against co-sureties.

</MultipleChoice>

### The Surety's Defenses {/* #the-suretys-defenses */}

A surety can use most defenses the debtor could raise on the underlying contract, plus defenses of its own. It cannot use defenses that are personal to the debtor.

| Defense Available to the Surety | Defense Not Available to the Surety |
|---|---|
| The debtor has paid or performed | The debtor's bankruptcy or insolvency |
| A material modification of the debtor's obligation without the surety's consent (an unpaid surety is fully released; a paid surety is released if the change materially increases its risk) | The debtor's lack of capacity, such as minority |
| The creditor's release or impairment of collateral (released to the extent of the collateral's value) | The creditor's failure to notify the surety of the default or to sue the debtor first |
| Fraud or duress by the creditor on the surety | The debtor's fraud that induced the surety to sign, unless the creditor knew of it |
| The creditor's release of the debtor without reserving its rights against the surety | |

<MultipleChoice id="MCQ-REG-00145">

Kodiak Corp. borrows \$100,000 from Polar Bank. The loan is secured by Kodiak's equipment, worth \$30,000, and Grizzly Inc. signs as surety. Without Grizzly's consent, Polar Bank later releases its security interest in the equipment. Kodiak then becomes insolvent and defaults on the full \$100,000, and Polar Bank demands payment from Grizzly without first suing Kodiak or notifying Grizzly of the default. What amount, if any, must Grizzly pay Polar Bank?

- \$0
  > This treats the release of collateral as a complete discharge. It releases the surety only to the extent of the collateral's value, and neither Kodiak's insolvency nor the bank's failure to sue or notify first is a defense.
- \$30,000
  > This is the value of the released collateral, which is the amount by which Grizzly's liability is reduced, not the amount Grizzly still owes.
- [o] \$70,000
  > Releasing the \$30,000 of collateral discharges Grizzly to that extent, so Grizzly remains liable for \$100,000 - \$30,000.
- \$100,000
  > This ignores the release. Had Grizzly paid, it could have stepped into the bank's shoes and taken the equipment, so the bank's release cost Grizzly \$30,000 of protection.

A surety is primarily liable, so Polar Bank may demand payment as soon as Kodiak defaults, without suing Kodiak or notifying Grizzly first, and Kodiak's insolvency is no defense. But when a creditor releases or impairs collateral without the surety's consent, it destroys the surety's right of subrogation in that collateral, so the surety is released to the extent of the collateral's value. Grizzly owes \$100,000 - \$30,000 = \$70,000.

</MultipleChoice>

### Co-Sureties {/* #co-sureties */}

<Picture name="settle-up" />

When several sureties guarantee the same debt, each bears a share in proportion to the maximum amount it agreed to guarantee. A co-surety that pays more than its share can recover the excess from the others (**contribution**).

> **Example:** Polar Co. borrows \$120,000. Three co-sureties guarantee the loan for up to \$120,000, \$80,000, and \$40,000. Their total exposure is \$240,000, so their shares are 50%, 33⅓%, and 16⅔%. If Surety A pays the entire \$120,000, A's share is only \$60,000, and A may recover \$40,000 from Surety B and \$20,000 from Surety C.

```drawing
id: FIG-REG-00065
# Shares of the promises become shares of the loan
text: Two bars. The promises add up to $240,000: 50% from Surety A, 33⅓% from Surety B, and 16⅔% from Surety C. The $120,000 loan is borne in the same shares: $60,000 by A, $40,000 by B, and $20,000 by C.
slide: reg/4.1/shares/2
stack max=240 What they promised: $240,000
- green 120 50% ;; A promised $120,000
- gray 80 33⅓% ;; B promised $80,000
- gray 40 16⅔% ;; C promised $40,000
stack max=120 What is owed: $120,000
- green 60 $60,000 ;; A bears 50%
- gray 40 $40,000 ;; B bears 33⅓%
- gray 20 $20,000 ;; C bears 16⅔%
```

Two details are easy to miss. First, the shares apply to what is **still owed** when the debtor defaults, not to the amount originally borrowed. Second, contribution goes to whoever paid too much, from whoever paid too little, no matter which of them the creditor called.

Suppose that Koala Inc. borrows \$100,000, and that Anna guarantees up to \$100,000, Bruno up to \$60,000, and Cleo up to \$40,000. Koala pays back \$20,000 and then defaults, so \$80,000 is still owed. The bank collects Cleo's whole limit of \$40,000 and the other \$40,000 from Anna, and it never calls Bruno:

| | Share | Bears | Paid the Bank | Paid Too Much (Too Little) |
|---|---:|---:|---:|---:|
| Anna | 50% | \$40,000 | \$40,000 | \$0 |
| Bruno | 30% | \$24,000 | \$0 | (\$24,000) |
| Cleo | 20% | \$16,000 | \$40,000 | \$24,000 |

Anna paid exactly her share, so she recovers nothing. Cleo recovers **\$24,000**, all of it from Bruno.

<MultipleChoice id="MCQ-REG-00146">

Polar Co. borrows \$200,000 from a bank. Three co-sureties guarantee the loan: Surety A for up to \$200,000, Surety B for up to \$100,000, and Surety C for up to \$100,000. After repaying \$80,000, Polar defaults on the remaining \$120,000, and the bank collects the full \$120,000 from Surety A. What amount can Surety A recover from Surety B?

- [o] \$30,000
  > Surety B guaranteed \$100,000 of the \$400,000 total, a 25% share, and 25% of the \$120,000 that Surety A paid is \$30,000.
- \$40,000
  > This splits the \$120,000 equally among the three sureties. Co-sureties share in proportion to the maximum each agreed to guarantee, not equally.
- \$50,000
  > This is 25% of the original \$200,000 loan. Contribution is based on the amount actually paid on the default, \$120,000.
- \$60,000
  > This is everything Surety A paid beyond its own 50% share, which it recovers from Surety B and Surety C together. Surety B owes only its own 25%.

Each co-surety bears a share in proportion to the maximum it guaranteed. The maximums total \$200,000 + \$100,000 + \$100,000 = \$400,000, so the shares are 50%, 25%, and 25%. Of the \$120,000 paid, Surety A's own share is \$60,000. Through contribution it recovers the excess: \$30,000 from Surety B and \$30,000 from Surety C. It may also pursue Polar for reimbursement of the full \$120,000.

</MultipleChoice>

### Release of a Co-Surety {/* #release-of-a-co-surety */}

Co-sureties share the burden among themselves, but each one is liable to the creditor for the full amount it agreed to guarantee. The creditor may collect the whole unpaid debt from any one of them, up to that surety's limit, and leave it to recover the excess from the others through contribution.

Because the right of contribution protects each co-surety, the creditor may not take it away. If the creditor **releases one co-surety** without the consent of the others, the remaining co-sureties are released **to the extent of the released co-surety's share** of the debt, which is the amount they could have recovered from it in contribution. They remain liable for the rest.

> **Example:** Kodiak Corp. owes Polar Bank \$60,000. Grizzly Inc. guarantees the loan for up to \$60,000 and Panda Industries for up to \$30,000, so Grizzly bears two-thirds of any loss and Panda one-third. Without Grizzly's consent, Polar Bank releases Panda, and Kodiak then defaults on the full \$60,000. Panda's share would have been \$20,000, so Grizzly is released to that extent and owes Polar Bank \$40,000.

This protection applies unless the contract says otherwise, and many guaranty forms do. SBA Form 148, for example, lets the lender release any guarantor, and says that this "will not release or reduce the obligations of Guarantor."

<MultipleChoice id="MCQ-REG-00147">

Bear Co. borrows \$100,000 from Polar Bank. Grizzly Inc. and Panda Industries sign as co-sureties, Grizzly for up to \$100,000 and Panda for up to \$25,000. Bear repays \$40,000 of the loan. Polar Bank then releases Panda from its guaranty without Grizzly's consent, and Bear, now insolvent, defaults on the remaining \$60,000. What is the most Polar Bank can collect from Grizzly?

- \$30,000
  > This splits the debt equally between the co-sureties. Each co-surety's share is in proportion to the maximum it guaranteed, so Panda's share was 20%, not half.
- \$40,000
  > This measures Panda's share against the original \$100,000 loan. The release reduces Grizzly's liability by Panda's share of the debt actually in default, \$60,000.
- [o] \$48,000
  > Panda's share was 20% of the \$60,000 in default, or \$12,000. Grizzly is released to that extent and remains liable for the other \$48,000.
- \$60,000
  > This ignores the release. By releasing Panda, Polar Bank cut off Grizzly's right to recover Panda's share in contribution, so Grizzly is released to the extent of that share.

The co-sureties' shares are in proportion to the maximums they guaranteed: \$100,000 for Grizzly and \$25,000 for Panda, out of \$125,000, or 80% and 20%. When Bear defaults on \$60,000, Panda's share is 20% × \$60,000 = \$12,000. Because Polar Bank released Panda without Grizzly's consent, Grizzly is released to the extent of that share and remains liable for \$60,000 - \$12,000 = \$48,000, well within its \$100,000 limit. Bear's insolvency is no defense for a surety.

```drawing
id: FIG-REG-00548
# Letting Panda go costs the bank Panda's share
text: A bar. What is left of the loan: $60,000: $48,000 (Grizzly, 80%) and $12,000 (Panda, 20%).
stack max=60000 What is left of the loan: $60,000
- green 48000 __$48,000__ ;; Grizzly, 80%
- (hatch) 12000 $12,000 ;; Panda, 20%
```

</MultipleChoice>

---

## Secured Transactions Under UCC Article 9 {/* #secured-transactions-under-ucc-article-9 */}

### Key Terms {/* #key-terms */}

| Term | Definition |
|---|---|
| **Security interest** | An interest in personal property that secures payment or performance of an obligation |
| **Secured party** | The creditor who holds the security interest |
| **Collateral** | The property subject to the security interest |
| **Security agreement** | The agreement that creates the security interest |
| **Financing statement (UCC-1)** | The document filed with the state to give public notice of the security interest |
| **Purchase money security interest (PMSI)** | A security interest held by a seller or lender whose credit enabled the debtor to buy the collateral |

#### Classifying Collateral {/* #classifying-collateral */}

Article 9 sorts goods used as collateral into four classes, and the class decides several rules later in this chapter, such as whether a purchase money security interest is perfected automatically and which priority exception applies. The class depends on **how the debtor uses or holds the goods**, not on what kind of item they are:

| Class | The Debtor Uses or Holds the Goods |
|---|---|
| **Consumer goods** | Mainly for personal, family, or household purposes |
| **Inventory** | For sale or lease, or as raw materials, work in process, or materials used up in its business |
| **Farm products** | As crops, livestock, or their unmanufactured products, in a farming operation |
| **Equipment** | In any other way, typically for use in a business |

<Picture name="living-room" />

The same item can fall into different classes in different hands. A sofa in a furniture store's showroom is the store's inventory. Once a family buys it for its living room, it is consumer goods, and if a law firm buys the same sofa for its lobby, it is equipment. When the store sells the sofa on credit and keeps a security interest, the collateral is classified by the buyer's use, not the store's.

A piano works the same way. It is inventory in a store that sells pianos, consumer goods in a family's home, and equipment in a hotel's lobby.

```drawing
id: FIG-REG-00066
# One kind of piano, in three classes
text: Three pianos. In a store that sells pianos, it is inventory. In a family's home, it is consumer goods. In a hotel's lobby, it is equipment.
slide: reg/4.2/one
cards h=280
- ![piano-store] Inventory ;; The store sells it
- ![piano-home] Consumer goods ;; A family plays it at home
- ![piano-hotel] Equipment ;; A hotel uses it in business
```

<MultipleChoice id="MCQ-REG-00148">

Polar Co., an electronics store, sells a television on credit to Ava, a dentist, who mounts it in her office's waiting room for her patients to watch. Ava gives Polar a security interest in the television to secure its price. How should the television be classified as collateral?

- [o] Equipment, because Ava uses it in her dental practice
  > Goods that are not inventory, farm products, or consumer goods are equipment, and goods used in the debtor's business are the typical example.
- Consumer goods, because televisions are household items
  > This classifies the goods by what kind of item they are. Article 9 classifies them by how the debtor uses them, and Ava uses this one in her practice.
- Inventory, because Polar held it for sale
  > The television was inventory while Polar held it for sale, but this security interest was given by Ava, so the collateral is classified by her use.
- Consumer goods, because Ava bought it as an individual
  > An individual can hold equipment. The test is how the goods are used, not whether the debtor is a person or a company.

Collateral is classified by how the debtor uses or holds it. Ava, the debtor, uses the television in her business, so it is equipment in her hands, even though the same set would be consumer goods in a family's living room and was inventory on Polar's shelf. The classification matters here: Polar's purchase money security interest would have been perfected automatically in consumer goods, but in equipment it is unperfected until Polar files.

```drawing
id: FIG-REG-00549
# The same television, two classes
text: A table. Used for, In a family's home: The family; In Ava's waiting room: Her dental practice. Class, In a family's home: Consumer goods; In Ava's waiting room: Equipment. Must Polar file?, In a family's home: No; In Ava's waiting room: Yes.
table | In a family's home | In Ava's waiting room
- Used for | The family | Her dental practice
- Class | Consumer goods | __Equipment__
- (total) Must Polar file? | No | Yes
[phone]
table | A living room | Ava's office
- Used for | Family | Patients
- Class | Consumer goods | __Equipment__
- (total) File? | No | Yes
```

</MultipleChoice>

### Attachment {/* #attachment */}

A security interest **attaches**, meaning it becomes enforceable against the debtor, when three things are true:

1. The secured party has given **value** (for example, made the loan, or made a binding commitment to make it).
2. The debtor has **rights in the collateral**.
3. The debtor has **signed** a **security agreement** that describes the collateral, or the secured party has **possession** or **control** of the collateral. An electronic signature on an electronic record counts.

<MultipleChoice id="MCQ-REG-00149">

Kodiak Inc. lends Bear Co. \$10,000. Bear orally agrees that a painting it owns will secure the loan and hands the painting to Kodiak to hold, but Bear never signs a security agreement, and Kodiak never files a financing statement. Which of the following is correct about Kodiak's security interest?

- It has not attached, because Bear never signed a security agreement.
  > A signed security agreement is one way to meet the third requirement for attachment. The secured party's possession of the collateral is the other, and Kodiak has the painting.
- It has attached but is unperfected, because Kodiak has not filed.
  > Filing is the most common method of perfection, but not the only one. A security interest in goods can also be perfected by the secured party's possession.
- It is perfected by possession but has not attached, because the agreement was oral.
  > Perfection can never come before attachment. In any case, possession makes an oral security agreement enough for attachment.
- [o] It has attached and is perfected, because Kodiak has possession of the painting.
  > Kodiak gave value, Bear owns the painting, and Kodiak's possession takes the place of a signed agreement. The same possession perfects the interest.

A security interest attaches when the secured party has given value, the debtor has rights in the collateral, and either the debtor has signed a security agreement or the secured party has possession or control of the collateral. Kodiak gave value by making the loan, Bear owns the painting, and Kodiak holds it, so the interest attached even though the agreement was oral. Possession is also a method of perfection for tangible collateral such as goods, so the interest is perfected without a filing for as long as Kodiak keeps the painting.

</MultipleChoice>

#### After-Acquired Property and Proceeds {/* #after-acquired-property-and-proceeds */}

<Picture name="piano-truck" />

A security agreement can reach property the debtor does not own yet. Under an **after-acquired property clause**, such as "all equipment the debtor now owns or later acquires," the security interest attaches to each new item as soon as the debtor gets rights in it, with no new agreement. Lenders that finance inventory or accounts receivable depend on these clauses, because the collateral turns over constantly. The one limit protects consumers: an after-acquired property clause reaches **consumer goods** only if the debtor acquires them within **10 days after the secured party gives value**.

A security interest also follows the collateral into its **proceeds**: whatever the debtor receives when it sells, leases, or otherwise disposes of the collateral, such as cash, a check, or an account receivable. The interest attaches to identifiable proceeds automatically, even if the security agreement does not mention them. If the interest in the original collateral was perfected, the interest in the proceeds is perfected too, and it stays perfected in identifiable cash proceeds such as checks and bank deposits.

Proceeds matter most when the debtor sells inventory. As the priority rules below explain, a buyer in the ordinary course of business takes the goods free of the security interest the dealer gave its lender, but the lender's interest continues in the money the buyer paid.

<MultipleChoice id="MCQ-REG-00150">

On May 28, Ava signs an agreement giving Polar Bank a security interest in "all paintings and prints Ava now owns or later acquires." On June 1, Polar Bank approves and advances the loan, to which it had made no earlier commitment. For her home, Ava buys a print on June 6 and paintings on June 9 and June 20. Which of these purchases are subject to Polar Bank's security interest?

- None of them, because consumer goods cannot be after-acquired collateral
  > An after-acquired property clause can reach consumer goods. The limit is that it reaches only those the debtor acquires within 10 days after the secured party gives value.
- Only the June 6 print, bought within 10 days after Ava signed the agreement
  > The 10 days run from the date the secured party gives value, June 1, not from the date the debtor signs. The June 9 painting also falls within them.
- All three, because the agreement covers paintings Ava later acquires
  > That would be the result for equipment or inventory. For consumer goods, the clause reaches only items acquired within 10 days after the secured party gives value, and the June 20 painting came 19 days later.
- [o] The June 6 print and the June 9 painting, but not the June 20 painting
  > Polar Bank gave value on June 1, and Ava bought the print and the first painting within the next 10 days. The June 20 painting came too late.

Ava holds the paintings for personal use, so they are consumer goods. An after-acquired property clause reaches consumer goods only if the debtor acquires rights in them within 10 days after the secured party gives value. Polar Bank gave value on June 1, when it approved and advanced the loan (it had made no binding commitment to lend before then), so the security interest reaches any paintings Ava already owned and the items she bought on June 6 (5 days later) and June 9 (8 days later), but not the painting bought on June 20 (19 days later). The date Ava signed the agreement does not start the 10 days.

```drawing
id: FIG-REG-00551
# The 10 days run from the loan, not from the signature
text: A timeline. May 28: Ava signs. June 1: The loan. June 6: The print. June 9: A painting. June 20: A painting, too late. A period: 10 days after the loan.
timeline -1..26
- 0 w=240 May 28 ;; Ava signs
- 4 ^ w=240 June 1 ;; The loan
- 9 w=240 June 6 ;; The print
- 12 ^ w=240 June 9 ;; A painting
- 23 w=240 June 20 ;; A painting, // __=yellow too late__
- span green 4..14 10 days after the loan
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00151">

Grizzly Inc., a tractor dealer, gave Polar Bank a perfected security interest in its inventory under an agreement that does not mention proceeds. Ben buys a tractor from Grizzly in the ordinary course of business with a \$30,000 check, which Grizzly deposits in an account that holds nothing else. Grizzly then defaults. Which of the following is correct?

- Polar Bank may repossess the tractor from Ben, because its interest was perfected
  > A buyer in the ordinary course of business takes goods free of a security interest created by its seller, even a perfected one.
- [o] Polar Bank has a perfected security interest in the \$30,000 deposit
  > The security interest continued in the identifiable proceeds of the sale, and because the interest in the inventory was perfected, so is the interest in these cash proceeds.
- Polar Bank has no claim to the \$30,000, because the agreement does not mention proceeds
  > A security interest attaches to identifiable proceeds automatically. The security agreement need not mention them.
- Polar Bank's security interest ended when Grizzly sold the tractor
  > The sale ended Polar Bank's interest in the tractor itself, because Ben bought in the ordinary course, but the interest continues in what Grizzly received for it.

Ben bought from a dealer in the ordinary course of business, so he takes the tractor free of the security interest Grizzly gave Polar Bank, even though that interest was perfected. But a security interest attaches automatically to identifiable proceeds of the collateral, whether or not the security agreement mentions them, and because Polar Bank's interest in the inventory was perfected, its interest in the proceeds is perfected too. The \$30,000 check, kept in a separate account, is identifiable cash proceeds, so Polar Bank's perfected interest continues in that deposit.

</MultipleChoice>

### Perfection {/* #perfection */}

**Perfection** makes the security interest effective against third parties, such as other creditors and a bankruptcy trustee. The methods are:

| Method | When It Is Used |
|---|---|
| **Filing a financing statement** | The most common method; works for most collateral, including inventory, equipment, and accounts receivable |
| **Possession** | Available for tangible collateral such as goods and instruments; the only method for money |
| **Control** | The only method for deposit accounts as original collateral; also available for investment securities and for the digital assets described below |
| **Automatic perfection** | A PMSI in **consumer goods** is perfected as soon as it attaches, with no filing (except for cars and other goods covered by a certificate of title, where the lien is noted on the title) |

Perfection can never come before attachment. A secured party may file a financing statement before it makes the loan or before the debtor signs the security agreement; the interest is then perfected the moment it attaches. If the secured party files after attachment, the interest is perfected on the filing date.

<Picture name="roped-piano" />

Suppose that Polar Inc., which sells pianos, signs a security agreement with a bank on March 2, and the bank commits to the loan on March 9. The interest attaches on March 9, when the last requirement is met. If the bank files on March 20, it is perfected from March 20, and the filing does not reach back to March 9. If the bank had filed early, on March 1, it would be perfected on March 9.

```drawing
id: FIG-REG-00067
# The filing does not reach back
text: A timeline of March. Polar Inc. signs on March 2, the bank commits on March 9, and the bank files on March 20. From March 9 to March 20, the interest is only attached. From March 20, it is perfected.
slide: reg/4.2/perfect/2
timeline 0..28 pad=40
- 2 w=260 March 2 ;; Polar Inc. signs
- 9 w=340 March 9 ;; The bank commits
- 20 w=260 March 20 ;; The bank files
- span gray 9..20 Only attached
- span green 20..28 Perfected
```

Perfection matters most when the debtor goes bankrupt. The trustee can set aside an interest that was not perfected, and the lender then shares with the unsecured creditors. Suppose that Polar's pianos sell for \$60,000, that it has nothing else, and that it owes the bank \$60,000 and its other creditors \$180,000. If the bank is perfected, it takes the whole \$60,000. If it is not, it holds \$60,000 of \$240,000 in claims, so it gets only 25% of the money, or \$15,000.

```drawing
id: FIG-REG-00068
# What one filing is worth to the bank
text: Two bars of the same $60,000. If the bank filed, it gets all $60,000. If it never filed, it gets $15,000, and the other creditors get $45,000.
slide: reg/4.2/worth/2
stack max=60 If the bank filed
- green 60 $60,000 ;; The bank
stack max=60 If it never filed
- green 15 $15,000 ;; The bank
- gray 45 $45,000 ;; The other creditors
```

<RealExample logos="general-motors, jpmorgan-chase" title="The wrong filing, ended by mistake">

<Picture name="factory" />

One wrong form can cost a lender its place. In 2006, JPMorgan and other lenders lent General Motors about \$1.5 billion, secured by many of its assets, including the equipment and fixtures at 42 sites. In 2008, GM paid off a smaller deal, and one of the forms filed to end the claims for it ended, by mistake, the main filing for the \$1.5 billion loan too. Nobody noticed. GM went bankrupt in 2009, and in [*In re Motors Liquidation Co.*](https://static.case.law/f3d/777/html/0100-01.html) (2015), a federal appeals court held that the filing was over: JPMorgan had approved the form, and it did not matter that nobody meant it.

</RealExample>

The **2022 amendments** to the UCC, now adopted by most states, bring certain digital assets into this framework. They replace the old term "authenticate" with "sign" throughout Article 9 and add **Article 12** for **controllable electronic records**, such as bitcoin and similar cryptocurrencies. These cannot be held physically, so **control** (the exclusive power to use and transfer the record) takes the place of possession. A security interest in a controllable electronic record can be perfected by filing or by control, and a secured party with control has priority over one that only filed.

:::tip[Exam Tip]

A **PMSI in consumer goods** is perfected automatically. A PMSI in inventory or equipment is not; it must be perfected by filing (within the time limits below) to receive priority over earlier secured parties.

:::

<MultipleChoice id="MCQ-REG-00152">

On March 5, Bear Co. signs a security agreement covering a machine it owns to secure a loan from Polar Bank. Polar Bank makes no commitment to lend until March 10, when it approves and advances \$80,000, and it files a financing statement on March 25. On what dates did the security interest attach and become perfected, respectively?

- March 5; March 25
  > A signed security agreement is only one requirement for attachment. Polar Bank made no commitment to lend before March 10, so it gave value only when it approved and made the loan that day.
- March 10; March 10
  > Perfection on attachment, with no filing, is automatic only for a PMSI in consumer goods. A machine used in Bear's business is equipment, so Polar Bank had to file.
- [o] March 10; March 25
  > The last requirement for attachment, value, was met on March 10, and filing on March 25 perfected the interest.
- March 25; March 25
  > Filing is a method of perfection, not a requirement for attachment. The interest was already enforceable against Bear on March 10.

A security interest attaches when the secured party has given value, the debtor has rights in the collateral, and the debtor has signed a security agreement describing it. Bear already owned the machine and signed the agreement on March 5, and Polar Bank gave value on March 10, when it first committed to the loan and made it, so the interest attached on March 10. (A binding commitment to lend would have been value too, but Polar Bank made none before March 10.) Equipment must be perfected by filing (or possession), and Polar Bank filed on March 25, so the interest was perfected that day. Between March 10 and March 25, the interest was enforceable against Bear but not against third parties.

```drawing
id: FIG-REG-00553
# The last piece to arrive sets the date
text: A table. To attach: Bear owns the machine: Before March 5. To attach: Bear signs: March 5. To attach: the bank gives value: March 10. To perfect: the bank files: March 25.
table What it takes | Date
- To attach: Bear owns the machine | Before March 5
- To attach: Bear signs | March 5
- To attach: the bank gives value | __March 10__
- To perfect: the bank files | __March 25__
[phone]
table Step | Date
- Bear owns it | Already
- Bear signs | March 5
- The bank lends | __March 10__
- The bank files | __March 25__
small It attaches on March 10 and is perfected on March 25.
```

</MultipleChoice>

#### Filing a Financing Statement {/* #filing-a-financing-statement */}

The **security agreement** and the **financing statement (UCC-1)** do two different jobs and follow different rules:

| Requirement | Security Agreement | Financing Statement (UCC-1) |
|---|---|---|
| **Purpose** | Creates the security interest between the debtor and the secured party (attachment) | Gives public notice to third parties (perfection) |
| **Debtor's sign-off** | Must be **signed (authenticated)** by the debtor (electronic signature counts) | Does **not** require the debtor's signature, only the debtor's **authorization** (automatically granted by signing the security agreement) |
| **Collateral description** | Must **reasonably identify** the collateral (by item or UCC type, such as "all equipment"); a supergeneric description like "all assets" is **not** enough | **May** use a supergeneric description such as "all assets" or "all personal property" |

**Where to file.** A financing statement is generally filed centrally (usually with the Secretary of State) in the state where the **debtor is located**, not where the collateral is kept:

- For a **registered organization** (such as a corporation, LLC, or limited partnership), file in the **state of organization** (for example, Delaware for a Delaware corporation, even if its factory is in Ohio).
- For an **individual**, file in the state of the individual's **principal residence**.
- For an unregistered business organization, file in the state of its place of business (or its chief executive office if it has more than one).
- **Real-estate exception:** filings for **fixtures**, timber to be cut, and as-extracted minerals are made in the local county real-estate records where the real property is located.

**Five-year life and continuation.** A financing statement is effective for **5 years** from its filing date. To keep perfection uninterrupted, the secured party may file a **continuation statement** within the **6-month window** before the 5-year period expires, extending effectiveness for another 5 years. Filing before the 6-month window opens, or after the 5-year period lapses, is ineffective.

Suppose that a bank files on March 20, Year 1. The filing lasts until March 20, Year 6, so the bank may file a continuation statement from September 20, Year 5, to March 20, Year 6. If it files one in June, Year 5, that is too early, and the filing still lapses in Year 6. The bank is then unperfected.

```drawing
id: FIG-REG-01399
# The window to renew is the last 6 months
text: A timeline of the 5 years that a financing statement lasts. For the first 4 years and 6 months, it is too early to renew. A continuation statement counts only in the last 6 months.
slide: reg/4.2/perfect/5
timeline 0..62 pad=0
- year gray 0..12 Year 1
- year gray 12..24 Year 2
- year gray 24..36 Year 3
- year gray 36..48 Year 4
- year gray 48..60 Year 5
- 0 w=260 The bank files
- 60 w=260 It lapses
- span gray 0..54 Too early to renew
- span green 54..60 Renew
[phone]
timeline 0..62
- 0 The bank files
- 54 Month 54 ;; The window opens
- 60 Month 60 ;; The filing lapses
- span gray 0..54 Too early to renew
- span green 54..60 Renew
```

### Priority {/* #priority */}

<Picture name="tug" />

When two or more creditors claim the same collateral, these rules decide who is paid first:

1. **Perfected beats unperfected.**
2. **Between two perfected interests**, the first to **file or perfect** wins.
3. **Between two unperfected interests**, the first to **attach** wins.
4. **PMSI exceptions:** a PMSI in **inventory** beats an earlier perfected interest if it is perfected when the debtor receives the goods and the earlier secured party has received notice of it before then. A PMSI in other goods, such as **equipment**, beats an earlier interest if it is perfected within **20 days** after the debtor receives the goods.
5. **Buyers in the ordinary course of business** take goods free of a security interest created by the seller, even a perfected one.
6. **Consumer-to-consumer buyers** take consumer goods free of a PMSI that was perfected automatically, if they buy for their own personal use without knowing of the security interest. The secured party can prevent this only by filing.

Leave the exceptions aside, and the first three rules come down to two questions.

```drawing
id: FIG-REG-00069
# Which of two lenders comes first?
text: Two questions. Did either lender perfect? If not, the first to attach wins. Did both perfect? If not, the one that did wins. If both did, the first to file or perfect wins.
slide: reg/4.3/change
stairs
- Did either // of them perfect? | No > The first // to attach
- Did both // of them perfect? | No > The one // that did
- (end) The first to file // or perfect
```

> **Example:** Kodiak Inc. borrows from Bank A, which files a UCC-1 on January 1, and from Bank B, which files on March 1. Both loans are secured by the same equipment, and neither is a PMSI. Bank A has priority because it filed first.

"First to file or perfect" looks at whichever came earlier, so a lender can take its place in line by filing early, before it has lent anything. Suppose that Kodiak lends Panda Industries money on January 10 and files on February 10, and that a bank files against the same machine on February 1 but pays out its loan only on February 20. Both are perfected in the end, Kodiak on February 10 and the bank on February 20. The bank still comes first, because its filing on February 1 is earlier than anything Kodiak did to file or perfect.

<RealExample logos="sears" title="What was left for the second line of lenders">

Second place can be worth very little. When Sears filed for bankruptcy in October 2018, it owed about \$2.68 billion to two lines of lenders, and the collateral for both was mostly the goods in its stores. The bankruptcy court valued that collateral at about \$2.15 billion, and \$1.96 billion of it went to the claims ahead. As [a federal appeals court agreed in 2022](https://www.govinfo.gov/content/pkg/USCOURTS-ca2-20-03343/pdf/USCOURTS-ca2-20-03343-0.pdf), that left only about \$187 million of value for the second line. Its lenders had already received more than that, so they got no more.

</RealExample>

<MultipleChoice id="MCQ-REG-00153">

On February 1, Polar Bank filed a financing statement covering its security interest in Panda Industries' present and after-acquired equipment. On May 1, Panda received a factory machine it bought from Kodiak Inc., which kept a security interest in it to secure the price. Kodiak filed a financing statement on May 15 and never notified Polar Bank. Which creditor has priority in the machine?

- Polar Bank, because it filed its financing statement first
  > First to file usually wins, but a purchase money security interest in equipment is an exception when it is perfected within 20 days after the debtor receives the goods.
- Polar Bank, because Kodiak did not notify it of the PMSI
  > Notice to earlier secured parties is required for a PMSI in inventory. The machine is equipment, for which no notice is required.
- [o] Kodiak, because it perfected its PMSI within 20 days
  > Kodiak's interest secures the price of the machine, so it is a PMSI, and Kodiak filed 14 days after Panda received the machine. That beats Polar Bank's earlier filing.
- Kodiak, because a PMSI is perfected automatically on attachment
  > Automatic perfection applies only to a PMSI in consumer goods. A machine used in a factory is equipment, so Kodiak had to file.

Polar Bank's interest attached to the machine when Panda acquired it, because its security agreement covers after-acquired equipment, and its February 1 filing perfected that interest. Ordinarily the first to file wins. But a purchase money security interest in equipment has priority over an earlier perfected interest if it is perfected within 20 days after the debtor receives the goods. Kodiak filed on May 15, 14 days after delivery, so Kodiak has priority in the machine, and Polar Bank is junior to it.

```drawing
id: FIG-REG-00554
# Kodiak filed on day 14 of its 20
text: A timeline. February 1: Polar Bank files. May 1: Panda gets the machine. May 15: Kodiak files. May 21: Day 20. A period: Kodiak may still go first.
timeline 0..10
- 1 w=300 February 1 ;; Polar Bank files
- 4 w=300 May 1 ;; Panda gets the machine
- 7.5 w=240 May 15 ;; __Kodiak files__
- 9 w=240 May 21 ;; Day 20
- span green 4..9 Kodiak may still go first
```

</MultipleChoice>

#### Fixtures, Judicial Liens, and Possessory Liens {/* #fixtures-judicial-liens-and-possessory-liens */}

Three other priority contests come up often under UCC Article 9:

- **Fixture filings:** A **fixture** is personal property attached to real estate so that an interest in it arises under real-estate law, such as a built-in furnace or commercial HVAC system. A secured party perfects against real-estate mortgages by making a **fixture filing** in the county real-estate records. A **PMSI in a fixture** takes priority over an earlier recorded real-estate mortgage (other than a construction mortgage) if the secured party makes a fixture filing before the goods become fixtures or within **20 days** afterward.
- **Judicial lien creditors:** A **perfected** security interest beats a later **judicial lien** creditor (including a bankruptcy trustee, who holds the rights of a hypothetical judicial lien creditor on the filing date). An **unperfected** security interest loses to a judicial lien that arises before perfection, except that a **PMSI** perfected within **20 days** after the debtor receives the collateral beats a judicial lien arising in the gap.
- **Statutory possessory artisan's or mechanic's liens:** A repair shop or artisan that furnishes services or materials for goods in the ordinary course of business and holds a statutory lien while **retaining possession** of the goods generally has **priority even over an earlier perfected security interest**, unless the state statute expressly states otherwise.

### Default {/* #default */}

When the debtor defaults, the secured party may take possession of the collateral, without going to court if it can do so **without a breach of the peace**. It may then sell or otherwise dispose of the collateral in a **commercially reasonable** manner after giving the debtor reasonable notice. The proceeds pay, in order, the costs of repossession and sale, the secured debt, and any junior secured party that sends a signed demand for payment before the proceeds are distributed. The debtor gets any **surplus** and owes any **deficiency**. Until the collateral is sold, the debtor may **redeem** it by paying the entire debt plus the secured party's expenses.

<RealExample logos="ford" title="A repossession at 4:30 in the morning">

<Picture name="night-tow" />

Whether there was a breach of the peace depends on the facts. In [*Williams v. Ford Motor Credit Co.*](https://static.case.law/f2d/674/html/0717-01.html) (1982), the payments on a car were late, and a tow truck came for it at about 4:30 in the morning. The owner woke up, went out, and called to the two men. They were polite, handed over the things that were in the car, and drove off with it. A federal appeals court held, two to one, that there was no breach of the peace, since nobody had been threatened and, as the majority saw it, the owner had not objected. If the debtor does object, the crew has to stop, and the creditor has to go to court.

</RealExample>

Instead of selling, the secured party may propose to keep the collateral in full or partial satisfaction of the debt (**strict foreclosure**). Keeping it in full satisfaction goes ahead unless the debtor objects within 20 days; keeping it in partial satisfaction requires the debtor's agreement. For consumer goods, a creditor that has been paid **60%** of the price or loan must sell the collateral within 90 days after taking possession rather than keep it.

> **Example:** Grizzly Inc. defaults on a \$50,000 loan secured by equipment. The bank repossesses the equipment peacefully and sells it at a properly advertised auction for \$35,000, spending \$5,000 on repossession and sale. The bank applies \$30,000 to the loan, and Grizzly still owes a \$20,000 deficiency.

<MultipleChoice id="MCQ-REG-00154">

Grizzly Inc. defaults on a \$45,000 loan from Polar Bank that is secured by Grizzly's equipment. Kodiak Corp. holds a junior security interest in the same equipment, securing an \$8,000 debt. Polar Bank peacefully repossesses the equipment and sells it at a commercially reasonable auction for \$60,000, spending \$3,000 on the repossession and sale. Before the proceeds are distributed, Kodiak sends Polar Bank a signed demand for payment from them. What amount should Grizzly receive from the sale proceeds?

- [o] \$4,000
  > The proceeds pay the expenses, Polar Bank's loan, and Kodiak's junior interest before the debtor: \$60,000 - \$3,000 - \$45,000 - \$8,000.
- \$7,000
  > This leaves out the \$3,000 of repossession and sale expenses, which are paid first, before the secured debt.
- \$12,000
  > This leaves out Kodiak's \$8,000. A junior secured party that sends a signed demand before the proceeds are distributed is paid before the debtor receives a surplus.
- \$15,000
  > This subtracts only Polar Bank's loan. The expenses of the sale and Kodiak's junior interest also come ahead of the debtor.

After a default, the proceeds of a commercially reasonable sale are applied in order: first to the reasonable expenses of repossessing and selling the collateral, then to the debt secured by the interest under which it was sold, then to junior secured parties that make a signed demand before distribution. The debtor receives any surplus. Here \$60,000 - \$3,000 - \$45,000 = \$12,000 remains after Polar Bank is paid, Kodiak takes \$8,000 of it, and Grizzly receives the \$4,000 surplus.

```drawing
id: FIG-REG-00555
# Grizzly stands last in line, and some money is left
text: A running total: Sale, $60,000; expenses, minus $3,000; Polar Bank, minus $45,000; Kodiak, minus $8,000; Grizzly, $4,000.
bridge h=380 $
- (start) Sale | 60000
- Expenses | -3000
- Polar Bank | -45000
- Kodiak | -8000
- (total) Grizzly | 4000
[phone]
table | Amount
- Sale | $60,000
- Expenses | (3,000)
- Polar Bank | (45,000)
- Kodiak | (8,000)
- (total) Grizzly | $4,000
```

</MultipleChoice>

---

## Bankruptcy {/* #bankruptcy */}

### Starting a Case {/* #starting-a-case */}

| Type of Petition | Who Files | Requirements |
|---|---|---|
| **Voluntary** | The debtor | Available under Chapters 7, 11, and 13; the debtor need not be insolvent |
| **Involuntary** | Creditors | Available only under Chapters 7 and 11, and not against a farmer or a nonprofit corporation; the debtor must generally be failing to pay its debts as they come due |

<Picture name="bills" />

For an **involuntary petition**:

- If the debtor has **12 or more** creditors, at least **3** must join, holding unsecured claims that together total at least a minimum amount.
- If the debtor has **fewer than 12** creditors, **1** or more creditors whose claims total at least that minimum may file.

The minimum is adjusted every three years for inflation; for cases filed on or after April 1, 2025, it is \$21,050. The claims that count toward the minimum must be unsecured (only the part of a claim above the value of its collateral counts), not contingent, and not subject to a genuine dispute. Individual debtors must also complete **credit counseling** within the 180 days before filing.

<MultipleChoice id="MCQ-REG-00155">

Bear Co. has 15 creditors and is generally not paying its debts as they come due. For an involuntary petition filed this year, the petitioning creditors' claims must total at least \$21,050. Which of the following groups of creditors may file an involuntary Chapter 7 petition against Bear?

- One unsecured creditor owed \$60,000
  > A single creditor may file only when the debtor has fewer than 12 creditors. Bear has 15, so at least 3 creditors must join, however large one creditor's claim is.
- Three unsecured creditors owed \$6,000 each
  > Three creditors are enough, but their claims total only \$18,000, less than the \$21,050 minimum.
- Three creditors owed \$40,000 in total, \$35,000 of it fully secured
  > Only unsecured claims count toward the minimum. These creditors hold just \$5,000 of unsecured claims.
- [o] Three unsecured creditors owed \$7,500, \$8,000, and \$9,000
  > Bear has 12 or more creditors, so 3 must join, and their unsecured claims total \$24,500, above the \$21,050 minimum.

When the debtor has 12 or more creditors, an involuntary petition needs at least 3 petitioning creditors whose unsecured, noncontingent, undisputed claims total at least the minimum, here \$21,050. With fewer than 12 creditors, 1 creditor holding that much may file alone. Bear has 15 creditors. The group of three owed \$24,500 in unsecured claims meets both tests; the other groups fail on the number of creditors, the total, or the unsecured portion.

```drawing
id: FIG-REG-00556
# Two tests, and only one group passes both
text: A table. One, owed $60,000, Creditors: 1; Unsecured: $60,000; Enough?: No. Three, owed $6,000 each, Creditors: 3; Unsecured: 18,000; Enough?: No. Three, with $35,000 secured, Creditors: 3; Unsecured: 5,000; Enough?: No. Three, with no collateral, Creditors: 3; Unsecured: 24,500; Enough?: Yes. It takes 3 creditors and $21,050 of unsecured claims.
table Who files | Creditors | Unsecured | Enough?
- One, owed $60,000 | 1 | $60,000 | No
- Three, owed $6,000 each | 3 | 18,000 | No
- Three, with $35,000 secured | 3 | 5,000 | No
- Three, with no collateral | 3 | 24,500 | __Yes__
small It takes 3 creditors and $21,050 of unsecured claims.
[phone]
table Creditors | Unsecured | Enough?
- 1 | $60,000 | No
- 3 | 18,000 | No
- 3 | 5,000 | No
- 3 | 24,500 | __Yes__
small It takes 3 creditors and $21,050 of unsecured claims.
```

</MultipleChoice>

### The Automatic Stay {/* #the-automatic-stay */}

Filing a petition creates an **automatic stay** that immediately halts most collection efforts against the debtor and its property, including lawsuits, foreclosures, repossessions, wage garnishments, and collection calls and letters. The stay does **not** stop criminal proceedings or the collection of domestic support obligations (alimony and child support).

The stay binds secured creditors too, even when the debtor is far behind and the collateral is losing value. A secured creditor that cannot wait must ask the court for **relief from the stay**. Until the court grants it, the creditor may not repossess or foreclose.

<MultipleChoice id="MCQ-REG-00156">

Ava, an individual, files a voluntary Chapter 7 petition on March 1. Several matters against her are under way on that date. Which of the following may continue after the filing without the bankruptcy court's permission?

- A supplier's lawsuit to collect an unpaid invoice from Ava
  > A lawsuit to collect a debt is the most basic action the automatic stay halts.
- [o] A criminal prosecution of Ava for writing bad checks
  > The automatic stay does not stop criminal proceedings, even when the conduct charged also gave rise to a debt.
- A bank's repossession of Ava's car for missed loan payments
  > The stay halts repossessions, including those by secured creditors. A secured creditor must ask the court for relief from the stay.
- A wage garnishment by a creditor that won a judgment before the filing
  > A judgment won before the filing does not let a creditor keep collecting. The stay halts wage garnishments along with other collection efforts.

Filing a petition creates an automatic stay that immediately halts most collection efforts against the debtor and its property, including lawsuits, foreclosures, repossessions, wage garnishments, and collection calls and letters. It applies to secured and unsecured creditors alike, and to creditors that already hold judgments. The stay does not stop criminal proceedings or the collection of domestic support obligations, so only the prosecution for writing bad checks may go on.

</MultipleChoice>

### The Three Main Chapters {/* #the-three-main-chapters */}

Most debtors file under Chapter 7 or Chapter 13. In the 12 months that ended September 30, 2026, there were [621,111 bankruptcy cases](https://www.uscourts.gov/sites/default/files/document/bf_f2_0930.2026.pdf) in the United States: 391,386 under Chapter 7, 219,116 under Chapter 13, and only 9,986 under Chapter 11, nearly all of them businesses.

<Picture name="auction" />

**Chapter 7 (liquidation).** A **trustee** collects the debtor's nonexempt property, sells it, and distributes the proceeds to creditors in the order of priority below. An individual debtor keeps **exempt property** needed for a fresh start, typically including a **homestead** exemption (equity in a primary residence), limited **personal property** (such as household goods, a motor vehicle, and tools of the trade), and **tax-qualified retirement accounts** (such as 401(k) plans and IRAs, subject to statutory limits). The Bankruptcy Code lists federal exemptions, and an individual chooses between federal and state exemptions unless the debtor's state has **opted out** of the federal list, in which case state exemptions govern. After liquidation, an eligible individual usually receives a **discharge** of most remaining debts. Under the **Bankruptcy Abuse Prevention and Consumer Protection Act of 2005 (BAPCPA)**, an individual with primarily consumer debts whose income is above the state median must pass a **means test**. A debtor who can afford to repay a meaningful part of the debts is presumed to be abusing Chapter 7 and is generally steered to Chapter 13.

A company that files under Chapter 7 does not come back. Canoo, which made electric vans, [filed under Chapter 7 on January 17, 2025](https://www.sec.gov/Archives/edgar/data/1750153/000162828025001918/goev-20250117.htm). A trustee took over from its board, to sell what the company had and pay the claims against it.

**Chapter 11 (reorganization).** Used mainly by businesses to restructure their debts while continuing to operate. The debtor usually stays in control as **debtor in possession**. A **plan of reorganization** must be proposed and confirmed by the court. Small businesses with noncontingent, liquidated debts up to **\$3,424,000** (for cases filed on or after April 1, 2025, adjusted every three years) can elect the streamlined **Subchapter V** process, which eliminates the creditors' committee in most cases, lets only the debtor propose a plan, and allows owners to keep their equity without paying unsecured creditors in full if projected disposable income is committed for 3 to 5 years.

<RealExample logos="delta" title="An airline's way through Chapter 11">

<Picture name="plane" />

Delta Air Lines filed under Chapter 11 in September 2005 and kept flying while it worked out a plan. The court approved the plan in April 2007, and Delta came out of bankruptcy that month. As its [annual report for 2007](https://www.sec.gov/Archives/edgar/data/27904/000119312508032611/d10k.htm) shows, creditors received shares in the new Delta. The old shares were canceled, and the old shareholders got nothing.

</RealExample>

**Chapter 13 (adjustment of debts of an individual).** Available only to **individuals with regular income** whose noncontingent, liquidated debts on the filing date do not exceed **\$526,700** in unsecured debt and **\$1,580,125** in secured debt (for cases filed on or after April 1, 2025, adjusted every three years). The debtor keeps their property and pays creditors from future income under a **3- to 5-year plan**.

<MultipleChoice id="MCQ-REG-00157">

Each of the following debtors is behind on its debts and wants to keep its property while repaying creditors over time from future income. Which of them may file a petition under Chapter 13?

- [o] Ava, a salaried individual whose debts are within the limits
  > Chapter 13 is available to individuals with regular income whose debts fall under the limits, and a salary is regular income.
- Ben, an individual who has no job or other source of regular income
  > Ben is an individual, but Chapter 13 requires regular income, because the plan pays creditors from future income. Ben could file under Chapter 7.
- Grizzly Partners, a partnership that earns steady consulting fees
  > Steady income is not enough: Chapter 13 is only for individuals. A partnership that wants to reorganize would use Chapter 11.
- Polar Co., a corporation that earns steady revenue from its stores
  > Chapter 13 is only for individuals. A corporation that wants to keep operating while it restructures its debts files under Chapter 11, often under Subchapter V if it is small.

Chapter 13, the adjustment of debts of an individual, is available only to individuals with regular income whose debts fall under limits that are adjusted every three years. The debtor keeps their property and pays creditors from future income under a 3- to 5-year plan. Ava meets every requirement. Ben is an individual but has no regular income, and a partnership and a corporation are not individuals, whatever their income; businesses restructure under Chapter 11 instead.

</MultipleChoice>

#### The Bankruptcy Estate {/* #the-bankruptcy-estate */}

Filing a petition creates a **bankruptcy estate**, the pool of property that the trustee collects and the creditors share. It includes all of the debtor's legal and equitable interests in property as of the filing date, wherever the property is, along with property the trustee later recovers from preferences and fraudulent transfers. An individual debtor then claims exemptions to take exempt property back out of the estate.

<Picture name="will" />

Property the debtor acquires after filing generally stays outside a Chapter 7 estate. That includes the debtor's **earnings from services performed after filing**, which is what lets an individual make a fresh start. Three kinds of later property come in anyway if the debtor acquires them or becomes entitled to them **within 180 days after filing**: an **inheritance** or bequest, property from a **divorce** settlement or decree, and **life insurance** proceeds payable to the debtor as beneficiary.

Chapter 13 works differently, because the plan is paid from future income. A Chapter 13 estate also includes the **earnings and other property the debtor acquires after filing**, until the case is closed, dismissed, or converted to another chapter.

> **Example:** Ben files a Chapter 7 petition on March 1. On April 10, his aunt dies and leaves him \$30,000, and in the months after filing he earns \$20,000 of wages. Because he became entitled to the inheritance within 180 days after filing, it goes to the trustee for his creditors. The wages are his to keep.

```drawing
id: FIG-REG-00070
# The inheritance goes in, but wages stay out
text: A timeline from March 1 to August 28. Ben files on March 1 and becomes entitled to an inheritance of $30,000 on April 10, inside the 180 days, so it goes into the estate. The $20,000 of wages that he earns after filing is his.
slide: reg/4.4/after
timeline -8..200 pad=0
- 0 w=260 March 1 ;; Ben files
- 40 w=300 April 10 ;; His aunt dies
- 180 w=260 August 28 ;; Day 180
- span green row=1 0..180 An inheritance by day 180 goes into the estate
- span gray row=2 0..200 The wages are his to keep
```

<MultipleChoice id="MCQ-REG-00158">

Ava, an individual, files a Chapter 7 petition on February 1. Which of the following becomes property of her bankruptcy estate?

- [o] A \$25,000 inheritance from her uncle, who dies on June 30
  > An inheritance the debtor becomes entitled to within 180 days after filing is part of the estate, and June 30 is within 180 days after February 1.
- A \$25,000 inheritance from her aunt, who dies on September 15
  > An inheritance comes into the estate only if the debtor becomes entitled to it within 180 days after filing. September 15 is more than 180 days after February 1.
- A \$10,000 cash gift from her parents on March 15
  > Only inheritances, divorce property settlements, and life insurance proceeds acquired within 180 days come into a Chapter 7 estate. A gift received after filing does not.
- Wages she earns at her job during March
  > Earnings from services an individual performs after filing are not part of a Chapter 7 estate. They are what lets the debtor make a fresh start.

A Chapter 7 estate consists of the debtor's property as of the filing date. Property acquired afterward generally stays out, including gifts and earnings from services performed after filing. The exceptions are an inheritance, a divorce property settlement, and life insurance proceeds that the debtor acquires or becomes entitled to within 180 days after filing. The uncle's death on June 30, about five months after the filing, brings that inheritance into the estate. The aunt's death on September 15 came too late.

```drawing
id: FIG-REG-00559
# One inheritance falls inside the 180 days
text: A timeline. February 1: Ava files. June 30: Her uncle dies. July 31: Day 180. September 15: Her aunt dies. A period: Goes into the estate. A period: Ava keeps it.
timeline -12..245
- 0 w=300 February 1 ;; Ava files
- 149 w=300 June 30 ;; Her uncle dies
- 180 ^ w=300 July 31 ;; Day 180
- 226 w=300 September 15 ;; Her aunt dies
- span green 0..180 Goes into the estate
- span gray 180..245 Ava keeps it
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00159">

Ben, an individual with a steady salary, is behind on his debts and is choosing between Chapter 7 and Chapter 13. In the year after he files, he expects to earn \$60,000 of wages. In which case would those wages be property of his bankruptcy estate?

- In neither case, because property acquired after filing is never in the estate
  > Some later property comes into every estate, such as an inheritance within 180 days after filing, and a Chapter 13 estate also includes the debtor's later earnings.
- In either case, because Ben will earn the wages before he receives a discharge
  > Timing relative to the discharge does not decide the question. The two chapters treat earnings after filing differently.
- In a Chapter 7 case, because the trustee collects all of Ben's property
  > A Chapter 7 trustee collects the property Ben has when he files. Earnings from services he performs after filing belong to him, not to the estate.
- [o] In a Chapter 13 case, because the plan is paid from future income
  > A Chapter 13 estate includes the debtor's earnings after filing, which fund the 3- to 5-year plan.

The two chapters draw the estate differently. A Chapter 7 estate is the debtor's property as of filing, plus a few kinds of property acquired within 180 days, and an individual's earnings from services performed after filing stay with the debtor, giving a fresh start. A Chapter 13 estate also includes the debtor's earnings and other property acquired after filing, because the debtor keeps their property and pays creditors from future income under the plan. Ben's wages would be in the estate only in a Chapter 13 case.

</MultipleChoice>

### Distribution of the Debtor's Property {/* #distribution-of-the-debtors-property */}

<Picture name="bankruptcy-waterfall" />

Bankruptcy distributes assets like a waterfall, filling each class in full before anything spills down to the next. **Secured creditors** are paid first from the proceeds of their specific collateral, up to its value; any shortfall drops to the bottom as a general unsecured claim. The estate's remaining unencumbered property then pays unsecured claims in a strict statutory priority order, remembered as **SAGWEGCTI** (Support, Administrative, Gap, Wages, Employee benefits, Grain and fishermen, Consumer deposits, Taxes, Injury from DUI), before general unsecured creditors share whatever remains:

| Rank | Mnemonic | Claim |
|---|---|---|
| 1 | **S** | **Domestic support obligations** (alimony and child support) |
| 2 | **A** | **Administrative expenses** of the case (trustee, attorney, and accountant fees) |
| 3 | **G** | **Gap claims** in an involuntary case (ordinary-course debts arising between the filing and the order for relief) |
| 4 | **W** | **Wages, salaries, and commissions** earned within 180 days before filing (or before business cessation, if earlier), up to **\$17,150** per person |
| 5 | **E** | **Contributions to employee benefit plans** for services within 180 days before filing, up to **\$17,150 per covered employee minus priority wages already paid** to those employees |
| 6 | **G** | **Grain producers and U.S. fishermen** claims against grain storage or fish processing facilities, up to **\$8,425** per person |
| 7 | **C** | **Consumer deposits** paid by individuals for personal, family, or household goods or services never provided, up to **\$3,800** per individual (business deposits do not qualify) |
| 8 | **T** | **Certain taxes** owed to governmental units (such as recent income taxes and trust-fund payroll taxes) |
| 9 | **I** | **Personal injury or death claims** caused by unlawful operation of a motor vehicle, vessel, or aircraft while intoxicated (DUI) |
| 10 | General | **General unsecured claims** (including secured shortfalls, amounts above a priority cap, wages earned before the 180-day window, business deposits, and trade payables) |

<Picture name="three-workers" />

Bankruptcy dollar caps are adjusted every three years for inflation; the amounts above (\$17,150 for wages and employee benefit plans, \$8,425 for grain producers and fishermen, and \$3,800 for consumer deposits) apply to cases filed on or after April 1, 2025. Watch two frequent exam traps: first, the **employee benefit-plan cap is offset** by priority wage claims already paid to the covered employees (so total wage plus benefit priority cannot exceed \$17,150 per covered employee); second, the **consumer deposit priority covers only individuals** buying for personal, family, or household use, so a business customer's deposit drops straight to general unsecured claims. Any amount above a cap, or earned outside the 180-day window, becomes a general unsecured claim.

When the money runs out inside a class, the creditors in that class share what is left in proportion to their claims. That is how the general creditors are usually paid, and it can happen in a priority class too.

Now work through a whole case. Sun Bear Canoes Inc. closes its doors and files under Chapter 7 on June 30, 2026. Its machines, which are the bank's collateral, sell for \$60,000. Everything else brings in \$72,000. The trustee also gets back \$30,000 that the company had repaid to its president's sister, an insider, eight months earlier (see [Preferences and Fraudulent Transfers](#preferences-and-fraudulent-transfers)).

1. **The collateral.** The bank is owed \$90,000. It takes the \$60,000, and the other \$30,000 becomes a general unsecured claim.
2. **The pot.** Everybody else shares \$72,000 + \$30,000 = **\$102,000**.
3. **Wages.** Omar is owed \$9,000 for May and June, and all of it has priority. Nina is owed \$20,000 for work since February, so \$17,150 has priority and \$2,850 is a general claim. Pia is owed \$4,000 for last November, more than 180 days before the filing, so all of it is a general claim. Priority wages are \$26,150.
4. **The health plan.** The company owes \$10,000 of contributions for the same months, and the plan covers Nina and Omar. Its priority is capped at 2 × \$17,150 - \$26,150 = \$8,150. The other \$1,850 is a general claim.
5. **Deposits.** Ella paid \$5,800 for a family canoe, so \$3,800 has priority and \$2,000 is a general claim. Theo paid \$1,500 for a kayak, and all of it has priority. A summer camp paid \$12,000, but it is a business, so all of that is a general claim. Priority deposits are \$5,300.
6. **All the priority claims.** Administrative expenses of \$18,000 + \$26,150 + \$8,150 + \$5,300 + \$12,400 of recent taxes = **\$70,000**, paid in full.
7. **The general claims.** That leaves \$102,000 - \$70,000 = \$32,000. The bank's \$30,000, the sister's \$30,000, the \$22,700 split off in steps 3 to 5, and \$77,300 owed to suppliers add up to \$160,000, so each general creditor gets \$32,000 ÷ \$160,000 = **20 cents on the dollar**.

To find what one creditor receives, add its two parts. The bank gets \$60,000 + 20% × \$30,000 = \$66,000, and Nina gets \$17,150 + 20% × \$2,850 = \$17,720. Pia, with no priority, gets 20% × \$4,000 = \$800.

```drawing
id: FIG-REG-00071
# What is left for the general creditors
text: Two bars. The trustee's $102,000 pays $70,000 of priority claims in full and leaves $32,000. That $32,000 covers 20% of the $160,000 of general claims, and $128,000 of them is not paid.
slide: reg/4.5/rest/2
stack max=160000 What the trustee has: $102,000
- gray 70000 $70,000 ;; Priority claims, in full
- green 32000 $32,000 ;; What is left
stack max=160000 General claims: $160,000
- green 32000 $32,000 ;; Paid: 20%
- (hatch) 128000 $128,000 ;; Not paid
```

What if the trustee had only \$31,075? The administrative expenses still come first, so \$18,000 is paid in full. The \$13,075 that remains is half of the \$26,150 of priority wages, so Nina gets \$8,575 and Omar gets \$4,500. Everybody after them, from the health plan to the suppliers, gets nothing.

<RealExample logos="lehman-brothers" title="Creditors who were still being paid years later">

The wait can be long, too. Lehman Brothers, the investment bank, filed for bankruptcy under Chapter 11 in September 2008 and has paid its creditors in rounds since its plan took effect in 2012. By June 30, 2025, according to [its report to the SEC](https://www.sec.gov/Archives/edgar/data/806085/000119312525191036/d11066dex991.htm), the parent company's general unsecured creditors had received about 44 cents for each dollar of their claims.

</RealExample>

<MultipleChoice id="MCQ-REG-00160">

Polar Co., a corporation, is liquidated in a Chapter 7 case. The trustee sells the equipment that secures a \$120,000 bank loan for \$90,000 and sells Polar's other property for \$150,000. Polar's other claims are:

| Claim | Amount |
|---|---:|
| Trustee's fees and other administrative expenses | \$15,000 |
| Wages earned within 180 days before filing, owed to Ava | 10,000 |
| Wages earned within 180 days before filing, owed to Ben | 20,150 |
| Federal income taxes entitled to priority | 7,850 |
| Trade creditors (general unsecured) | 167,000 |

The wage priority is limited to \$17,150 per employee. What total amount will the bank receive?

- \$90,000
  > This is only the proceeds of the bank's collateral. The \$30,000 the collateral did not cover is a general unsecured claim that shares in what is left after the priority claims.
- [o] \$105,000
  > The bank receives its \$90,000 of collateral proceeds plus 50% of its \$30,000 unsecured deficiency, or \$15,000.
- \$108,000
  > This shares the \$150,000 among all the unsecured claims at 60 cents on the dollar, ignoring the priority order. Administrative expenses, wages up to the cap, and taxes are paid in full first.
- \$120,000
  > A secured creditor is paid in full only up to the value of its collateral. The rest of the bank's claim is unsecured.

The bank is paid \$90,000 from its collateral, and its \$30,000 deficiency becomes a general unsecured claim. The \$150,000 from the other property pays the priority claims first: administrative expenses of \$15,000, wages of \$10,000 to Ava and \$17,150 (the cap) to Ben, and taxes of \$7,850, a total of \$50,000. The remaining \$100,000 goes to general unsecured claims of \$200,000: the bank's \$30,000, Ben's \$3,000 above the cap, and trade creditors' \$167,000. Each receives 50%, so the bank gets \$15,000 more, for a total of \$105,000.

```drawing
id: FIG-REG-00561
# The bank is paid twice, and the second time only half
text: Bars to compare. Polar's other property: $150,000: $50,000 (priority claims) and $100,000 (half of the $200,000 of general claims). The bank's loan: $120,000: $90,000 (from the equipment), $15,000 (50%) and $15,000 (unpaid).
stack max=150000 Polar's other property: $150,000
- gray 50000 $50,000 ;; Priority claims
- dark 100000 $100,000 ;; Half of the $200,000 of general claims
stack max=150000 The bank's loan: $120,000
- green 90000 $90,000 ;; From the equipment
- green 15000 $15,000 ;; 50%
- (hatch) 15000 $15,000 ;; Unpaid
```

</MultipleChoice>

### Discharge {/* #discharge */}

<Picture name="student" />

A **discharge** releases the debtor from personal liability for most debts that arose before the case. In Chapter 7, only **individuals** receive a discharge; a corporation or partnership is liquidated and simply goes out of business with its unpaid debts. Some debts are **not dischargeable**, commonly remembered as **WAFTED**:

- **W - Willful and malicious injury and DUI injury/death:** debts for **willful and malicious injury** to another person or property, and debts for **personal injury or death** caused by operating a motor vehicle, vessel, or aircraft while intoxicated (DUI)
- **A - Alimony and child support:** all **domestic support obligations**
- **F - Fraud, embezzlement, larceny, and fiduciary defalcation:** debts obtained by **fraud** or false pretenses, or arising from **embezzlement, larceny, or fraud or defalcation while acting in a fiduciary capacity**. Consumer debts owed to a single creditor for **luxury goods or services** exceeding **\$900** incurred within **90 days** before filing, and **cash advances** exceeding **\$1,250** within **70 days** before filing (effective April 1, 2025), are presumed fraudulent and nondischargeable
- **T - Taxes:** recent **income taxes** (generally those for which a return was due within 3 years before filing), taxes for which no return or a fraudulent return was filed, and trust-fund payroll taxes
- **E - Educational loans:** most **student loans**, unless repaying them would impose an undue hardship
- **D - Debts unlisted and governmental fines:** debts the debtor failed to list in the bankruptcy schedules in time for the creditor to file a claim (unless the creditor had actual notice), as well as **fines and penalties** owed to a government

Some conduct costs the debtor the whole discharge. If the trustee or a creditor objects and proves one of the grounds in the Bankruptcy Code, the court must **deny** the discharge entirely. The grounds include concealing or destroying property, making fraudulent transfers, and failing to explain a loss of assets. A debtor also gets no discharge after an earlier Chapter 7 discharge in a case filed within **8 years** before the new one. The 8 years run from filing to filing, not from the date of the earlier discharge.

Once a debt is discharged, its creditor may no longer try to collect it from the debtor, whether by lawsuit, letter, or phone call.

<RealExample logos="sears" title="Collecting debts that had been wiped out">

Sears went on collecting from credit card customers whose debts had been wiped out in bankruptcy. In February 1999, it agreed to pay a \$60 million fine, [CBS News reported](https://www.cbsnews.com/news/sears-to-pay-60m-fraud-fine). It had already paid more than \$180 million to about 188,000 people.

</RealExample>

<MultipleChoice id="MCQ-REG-00161">

Ava, an individual, files a Chapter 7 petition and receives a discharge. Which of the following debts is most likely discharged?

- Child support that was 6 months past due when she filed
  > Domestic support obligations, such as child support and alimony, are never discharged in bankruptcy.
- A judgment for injuries she caused by deliberately ramming another car
  > A debt for willful and malicious injury to another person or property is not dischargeable.
- [o] Income tax on a return she filed on time, due 4 years before the petition
  > Income taxes are nondischargeable only when recent (a return due within 3 years before filing) or when no return or a fraudulent return was filed. This tax is older and was reported on time.
- Income tax on a return she filed on time, due 18 months before the petition
  > The return was due within the 3 years before the petition, so the tax is a recent income tax that survives the discharge.

A Chapter 7 discharge releases an individual from most debts that arose before the case, but several kinds survive, including domestic support obligations, debts for willful and malicious injury, and recent income taxes. An income tax is recent when its return was due within 3 years before the petition, so the tax due 18 months earlier survives. The tax whose return was due 4 years earlier and was filed on time is old enough to be discharged.

</MultipleChoice>

#### Reaffirmation Agreements {/* #reaffirmation-agreements */}

<Picture name="kay-car" />

A debtor sometimes wants to keep paying a debt that the discharge would otherwise wipe out, usually to keep collateral such as a car. A **reaffirmation agreement** makes the debtor personally liable on the debt again, as if there had been no bankruptcy, so the Bankruptcy Code surrounds it with protections. It is enforceable only if all of these are true:

1. It was made **before the discharge** was granted.
2. It was **filed with the court**, with the required disclosures. If a lawyer represented the debtor, the lawyer must declare that the agreement is fully informed and voluntary, that it does not impose an undue hardship, and that the lawyer advised the debtor of its consequences. If no lawyer represented the debtor, the court must approve the agreement for most consumer debts.
3. The debtor has **not rescinded** it. The debtor may rescind, by notifying the creditor, at any time **before the discharge or within 60 days after the agreement is filed with the court, whichever is later**.

> **Example:** Ava signs an agreement to reaffirm her car loan, and it is filed with the court on May 1. Her discharge is granted on May 20. She may rescind until June 30, 60 days after the filing, because that is later than the discharge.

<MultipleChoice id="MCQ-REG-00162">

On April 1, Ava, a Chapter 7 debtor, signs an agreement to reaffirm her \$12,000 car loan. The agreement is filed with the bankruptcy court, with her lawyer's declaration, on April 5, and Ava receives her discharge on May 20. What is the last day on which Ava may rescind the agreement?

- May 20
  > This ends the right to rescind at the discharge. The debtor may rescind until the discharge or until 60 days after the agreement is filed with the court, whichever is later.
- May 31
  > This counts 60 days from April 1, when Ava signed the agreement. The 60 days run from the date it was filed with the court, April 5.
- [o] June 4
  > The 60 days after the April 5 filing end on June 4, which is later than the May 20 discharge.
- July 19
  > This counts 60 days from the discharge. The period runs from the date the agreement was filed with the court.

A debtor may rescind a reaffirmation agreement by notifying the creditor at any time before the discharge or within 60 days after the agreement is filed with the court, whichever is later. The agreement was filed on April 5, and 60 days later is June 4, which falls after the May 20 discharge. Ava may therefore rescind until June 4. If she does not, she remains personally liable on the car loan despite her discharge.

```drawing
id: FIG-REG-00563
# The later of two dates is the last day
text: A timeline. April 1: Ava signs. April 5: Filed with the court. May 20: Discharge. June 4: 60 days from April 5. A period: Ava may still rescind.
timeline -4..74
- 0 w=260 April 1 ;; Ava signs
- 4 ^ w=320 April 5 ;; Filed with the court
- 49 w=260 May 20 ;; Discharge
- 64 w=280 __June 4__ ;; 60 days from April 5
- span green 4..64 Ava may still rescind
```

</MultipleChoice>

### Preferences and Fraudulent Transfers {/* #preferences-and-fraudulent-transfers */}

<Picture name="trustee-clawback-hook" />

The trustee can recover certain transfers the debtor made before filing:

- A **preference** is a transfer to a creditor on an existing debt, made while the debtor was **insolvent**, within **90 days** before filing (**1 year** if the creditor is an **insider**, such as a relative, officer, or affiliate), that gives the creditor more than it would receive in a Chapter 7 liquidation. The debtor is presumed insolvent during the 90 days.
- A **fraudulent transfer** is a transfer made within **2 years** before filing either with intent to hinder, delay, or defraud creditors, or for less than reasonably equivalent value while the debtor was insolvent.

> **Example:** Salmon Entertainment repays a \$50,000 unsecured loan from its majority shareholder 10 months before filing for bankruptcy, while it is insolvent. The shareholder is an **insider**, and the payment falls within the 1-year look-back, so the trustee can recover it as a **preference**. The same payment to an unrelated lender would be safe, because it falls outside the 90-day window.

Two points about preferences are easy to miss:

- **Who proves insolvency.** The presumption covers only the last 90 days. For an insider paid before that, the trustee must prove that the debtor was insolvent on the day of the payment.
- **What the creditor keeps.** A preference is not a penalty, and the creditor may have done nothing wrong. Once it returns the payment, it has its claim back and shares with the other creditors of its class.

```drawing
id: FIG-REG-00072
# How far back the trustee can look
text: A timeline of the 2 years before Salmon Entertainment files. A preference to any creditor counts within 90 days, a preference to an insider within 1 year, and a fraudulent transfer within 2 years. The shareholder was repaid 10 months before the filing, inside the 1 year.
slide: reg/4.6/insiders/2
timeline -25..1 pad=20
- 0 w=200 It files
- -10 w=480 10 months before ;; It repays the shareholder
- -24 w=260 2 years before
- span row=3 gray -24..0 Fraudulent transfer: 2 years
- span row=2 green -12..0 Preference: insider 1 year, others 90 days
- span row=1 gray -3..0 90 days
[phone]
timeline -25..1
- 0 It files
- -10 10 months before ;; It repays the shareholder
- -24 2 years before
- span row=3 gray -24..0 Fraudulent transfer: 2 years
- span row=2 green -12..0 Preference, an insider: 1 year
- span row=1 gray -3..0 Preference, anyone else: 90 days
```

Several transfers inside the look-back window are **not recoverable as preferences**:

- **Payment to a fully secured creditor:** the creditor receives no more than its collateral would pay in Chapter 7. If the collateral is worth less than the debt, part of the debt is unsecured, and a payment can be a preference.
- **Contemporaneous exchange for new value:** both parties intend a contemporaneous exchange and it occurs substantially at the same time, such as paying cash on delivery for supplies.
- **Ordinary course of business:** paying a debt incurred in the ordinary course of business of both debtor and creditor, paid according to their usual course of dealing or ordinary business terms (such as paying routine monthly bills on time, as opposed to paying an overdue invoice after a threat to sue).
- **Subsequent new value:** if the creditor extends new unsecured credit or ships new goods to the debtor after receiving a preferential payment, the trustee's recovery is reduced by the unpaid new value added to the estate.
- **Purchase money security interest (enabling loan):** a security interest given for new value that lets the debtor acquire the collateral is protected if perfected within **30 days** after the debtor receives possession of the property.
- **Domestic support obligations:** bona fide payments of alimony or child support cannot be recovered as preferences.

Order matters for new value. Suppose that Grizzly Hardware Inc., which is insolvent, pays Kodiak Supply Co. \$40,000 on an overdue bill on August 15 and files for bankruptcy on October 1. Two weeks after the payment, Kodiak ships another \$15,000 of goods on open credit and is never paid for them. The trustee recovers \$40,000 - \$15,000 = **\$25,000**. If Kodiak had shipped those goods before August 15, they would not count, and the trustee would recover all \$40,000.

```drawing
id: FIG-REG-01400
# New goods reduce what Kodiak Supply Co. gives back
text: Three columns. Kodiak Supply Co. was paid $40,000 on August 15. New goods of $15,000 that it shipped after that are subtracted, so the trustee recovers $25,000.
slide: reg/4.6/newvalue/2
bridge h=380 $
- (start) Paid on // August 15 | 40000
- New goods // after that | -15000
- (total) Comes // back | 25000
```

The 30-day rule for a purchase money security interest comes down to dates as well. If a lender finances a loader that Grizzly receives on August 5, the lender has until September 4 to perfect. If it perfects on August 25, the trustee cannot set its security interest aside as a preference. If it waits until September 14, the trustee can set it aside, and the lender becomes an unsecured creditor.

#### Two Kinds of Fraudulent Transfers {/* #two-kinds-of-fraudulent-transfers */}

<Picture name="one-van" />

A fraudulent transfer differs from a preference in who receives the property. A preference pays a real creditor too much, too late. A fraudulent transfer usually goes to somebody who was owed nothing, such as a relative who gets a gift. There are two kinds:

- **Actual fraud:** the debtor makes the transfer **intending** to hinder, delay, or defraud its creditors. It can be undone even if the debtor was solvent at the time.
- **Constructive fraud:** the debtor receives **less than reasonably equivalent value** while it is insolvent, or is made insolvent by the transfer. Nobody has to intend any harm.

Suppose that Grizzly, already insolvent, parts with a van worth \$30,000 about 20 months before it files. That is too early for any preference, but it is within 2 years:

| What Happened to the Van | Can the Trustee Recover It? |
|---|---|
| Given to the owner's nephew | Yes. Grizzly received nothing. |
| Sold to the nephew for \$3,000 | Yes. \$3,000 is far less than reasonably equivalent value. |
| Sold for \$30,000, with no intent to defraud | No. The sale replaced the van with the same value in cash. |

<MultipleChoice id="MCQ-REG-00163">

Polar Co. files a Chapter 7 petition on December 1. It was insolvent throughout the year. Which of the following transfers can the trustee most likely recover as a preference?

- A March 1 repayment of an unsecured loan from an unrelated bank
  > The payment was made 9 months before filing. For a creditor that is not an insider, the look-back period is only 90 days.
- A November 1 loan payment to a lender fully secured by equipment
  > A fully secured creditor would be paid in full from its collateral in a Chapter 7 case, so the payment gives it nothing more than it would otherwise receive.
- A November 15 purchase of supplies, paid in cash on delivery
  > Paying cash on delivery is an exchange for new value, not a payment on an existing debt, so it does not prefer one creditor over the others.
- [o] A June 1 repayment of an unsecured loan from Polar's president
  > An officer is an insider, so the look-back period is 1 year. The payment, made 6 months before filing on an existing unsecured debt, gave the president more than a Chapter 7 distribution would.

A preference is a transfer to a creditor on an existing debt, made while the debtor was insolvent, within 90 days before filing (1 year for an insider), that gives the creditor more than it would receive in a Chapter 7 liquidation. Only the repayment to the president meets every element: an officer is an insider, the June 1 payment falls within the 1-year window, the loan was an existing unsecured debt, and repaying it in full gave the president more than unsecured creditors will receive. The trustee can recover it and add it to the estate.

```drawing
id: FIG-REG-00564
# Only the president's payment passes every test
text: Questions in order. Did it pay an old debt? If no: November 15: cash on delivery. Was it within 90 days, or 1 year for an insider? If no: March 1: an unrelated bank. Did it give more than Chapter 7 would? If no: November 1: a secured lender. At the end: June 1: Polar's president.
fork
- Did it pay an old debt? | No > November 15: cash on delivery
- Was it within 90 days, or 1 year for an insider? | No > March 1: an unrelated bank
- Did it give more than Chapter 7 would? | No > November 1: a secured lender
- (end) June 1: Polar's president
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Rule |
|---|---|
| Surety | Primarily liable; can use the debtor's contract defenses but not personal ones |
| Guarantor of collection | Liable only after the creditor fails to collect from the debtor |
| Surety's rights | Exoneration, reimbursement, subrogation, contribution |
| Attachment | Value, rights in the collateral, and a signed security agreement (or possession or control); no supergeneric "all assets" in the security agreement |
| Perfection | Filing (debtor's location, 5-year life, 6-month continuation window, "all assets" allowed), possession, control, or automatic (PMSI in consumer goods) |
| Priority | Perfected beats unperfected; first to file or perfect; PMSI (20 days for equipment/fixtures; notice before delivery for inventory); possessory artisan's lien generally beats prior perfected interest |
| Default | Peaceful repossession; commercially reasonable sale; debtor gets the surplus and owes the deficiency |
| Automatic stay | Halts most collection actions on filing |
| Chapter 7 | Liquidation; exemptions (federal or state opt-out); means test for above-median individual consumer debtors; discharge for individuals only |
| Chapter 11 | Reorganization; debtor in possession; Subchapter V debt cap \$3,424,000 (eff. April 1, 2025) |
| Chapter 13 | Individuals with regular income; 3- to 5-year plan; debt limits \$526,700 unsecured / \$1,580,125 secured (eff. April 1, 2025) |
| Priority waterfall | Secured collateral first, then SAGWEGCTI (wages/benefits \$17,150 with offset, grain/fishermen \$8,425, consumer deposits \$3,800), then general unsecured pro rata |
| Nondischargeable debts | WAFTED: willful injury and DUI, alimony/support, fraud/embezzlement/fiduciary defalcation (plus \$900/90-day luxury goods and \$1,250/70-day cash advances), recent taxes, student loans, unlisted debts and fines |
| Preferences | 90 days (1 year for insiders); exceptions for contemporaneous exchange, ordinary course, subsequent new value, and 30-day PMSI |
| Fraudulent transfers | 2 years before filing |

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-REG-00164">

Ben signs without pay as surety on Kodiak Corp.'s loan from Polar Bank. Without Ben's consent, Polar Bank and Kodiak later extend the due date by one year and raise the interest rate from 6% to 9%. Kodiak then defaults. Which of the following is correct?

- Ben remains liable, but only for interest at the original 6% rate
  > This holds the surety to the original terms. A material modification made without an unpaid surety's consent releases the surety entirely.
- [o] Ben is released, because he did not consent to the changes
  > Ben is an unpaid surety, and the new rate and due date materially modified the obligation he guaranteed. An unpaid surety is fully released by such a change made without its consent.
- Ben remains liable as modified, because the extension benefited Kodiak
  > Whether the change helped the debtor does not matter. A material change made without the surety's consent alters the risk the surety agreed to bear.
- Ben remains liable, because Polar Bank need not notify a surety of changes
  > A creditor need not notify a surety of a default, but a material change to the debtor's obligation requires the surety's consent.

A surety may raise a material modification of the debtor's obligation made without its consent. An unpaid surety is fully released by such a change; a paid surety is released if the change materially increases its risk. Extending the due date and raising the interest rate from 6% to 9% changed the obligation Ben agreed to guarantee, and he did not consent, so Ben, who signed without pay, is released. Polar Bank's claim is against Kodiak alone.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00165">

Ben, a sole proprietor, borrows \$40,000 from Polar Bank, and Grizzly Inc. and Panda Industries sign as co-sureties, each for up to \$40,000. Ben later files a Chapter 7 petition. The trustee pays Polar Bank \$12,000 on its claim, and Ben receives a discharge of the rest of the loan. Polar Bank then demands the unpaid balance from Grizzly alone. What is the most Polar Bank can collect from Grizzly?

- \$0
  > This treats Ben's discharge as releasing his sureties. A discharge releases only the debtor, and the debtor's bankruptcy is not a defense available to a surety.
- \$14,000
  > This is Grizzly's share of the balance as between the two co-sureties. Each co-surety is liable to the creditor up to its own limit and recovers any excess from the other through contribution.
- [o] \$28,000
  > Ben's discharge does not protect his sureties, so Polar Bank may collect the whole unpaid balance, \$40,000 - \$12,000, from either co-surety within its limit.
- \$40,000
  > This ignores the \$12,000 Polar Bank received from the bankruptcy estate. A surety is liable only for what remains unpaid on the debt.

A discharge releases the debtor from personal liability, but it does not affect anyone else who is liable on the same debt, and the debtor's bankruptcy is not a defense a surety can raise. The unpaid balance is \$40,000 - \$12,000 = \$28,000. Co-sureties share the loss among themselves in proportion to their limits, but each is liable to the creditor up to its own limit, so Polar Bank may collect all \$28,000 from Grizzly. Grizzly may then recover \$14,000, Panda's share, through contribution.

```drawing
id: FIG-REG-00566
# Ben's discharge does not help Grizzly
text: Bars to compare. The loan: $40,000: $12,000 (the trustee paid) and $28,000 (Grizzly can be asked for it all). Later, between the two sureties: $14,000 (Grizzly's share) and $14,000 (Panda's share).
stack max=40000 The loan: $40,000
- gray 12000 $12,000 ;; The trustee paid
- green 28000 __$28,000__ ;; Grizzly can be asked for it all
stack max=40000 Later, between the two sureties
- green 14000 $14,000 ;; Grizzly's share
- dark 14000 $14,000 ;; Panda's share
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00166">

On March 1, Panda Industries signs a security agreement giving Polar Bank a security interest in a painting, and Polar Bank files a financing statement. Polar Bank does not commit to or advance its loan until April 10. On March 15, Kodiak Lending makes Panda a loan secured by the same painting and takes possession of it. After Panda defaults, which creditor has priority in the painting?

- Kodiak, because it perfected its interest first, on March 15
  > Kodiak's interest was perfected before Polar Bank's, but priority between perfected interests goes to the first to file or perfect, and Polar Bank's filing came first, on March 1.
- Kodiak, because its interest attached before Polar Bank's did
  > The first to attach wins only between two unperfected interests. Both of these interests are perfected.
- Polar Bank, because filing always has priority over possession
  > Neither method of perfection outranks the other. Had Kodiak taken possession before March 1, Kodiak would have priority.
- [o] Polar Bank, because it filed before Kodiak took possession
  > Between two perfected interests, the first to file or perfect wins, and a filing counts from its date even if it comes before the loan.

Polar Bank's interest attached on April 10, when it gave value, and was perfected at that moment because it had already filed. Kodiak's interest attached and was perfected by possession on March 15. Between two perfected interests, priority goes to the creditor that first filed or perfected, whichever it did earlier. Polar Bank filed on March 1, before Kodiak perfected on March 15, so Polar Bank has priority, even though its interest attached and became perfected later.

```drawing
id: FIG-REG-00567
# The bank's place in line dates from its filing
text: A timeline. Polar Bank files on March 1, Kodiak takes the painting on March 15, and Polar Bank lends on April 10. Polar Bank has its place in line since March 1, and Kodiak since March 15.
timeline 0..10
- 1 w=320 March 1 ;; Polar Bank files
- 4 w=360 March 15 ;; Kodiak takes the painting
- 8 w=320 April 10 ;; Polar Bank lends
- span green row=1 1..10 Polar Bank: in line since March 1
- span gray row=2 4..10 Kodiak: since March 15
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00167">

Ava buys a \$10,000 piano for her home on credit from Polar Co., which keeps a purchase money security interest in it. After paying \$7,000 of the price, Ava defaults. Polar peacefully repossesses the piano, now worth \$6,000, and wants to keep it in full satisfaction of the \$3,000 balance. Which of the following is correct?

- [o] Polar must sell the piano within 90 days after taking possession
  > The piano is consumer goods, and Ava has paid 70% of its price, so Polar may not keep it in satisfaction of the debt. It must dispose of it within 90 days.
- Polar may keep the piano unless Ava objects within 20 days
  > This is the general rule for keeping collateral in full satisfaction. It does not apply to consumer goods once the debtor has paid 60% of the price.
- Polar may keep the piano and also sue Ava for the \$3,000 balance
  > Keeping collateral in full satisfaction ends the debt, so Polar could never do both, and here it may not keep the piano at all.
- Polar must return the piano, because Ava has paid most of the price
  > Paying most of the price does not take away the secured party's right to repossess after a default. It means only that the collateral must be sold.

After a default, a secured party may usually propose to keep the collateral in full satisfaction of the debt, and the proposal goes ahead unless the debtor objects within 20 days. For consumer goods, though, a secured party that has been paid 60% of the price or loan must sell the collateral within 90 days after taking possession. Ava has paid \$7,000 of \$10,000, or 70%, so Polar must sell the piano. A sale protects Ava: the piano is worth \$6,000 against a \$3,000 balance, so after Polar's expenses she should receive a surplus.

```drawing
id: FIG-REG-00568
# Past 60%, Polar has to sell the piano
text: Bars to compare. The price of the piano: $10,000: 70% (Ava has paid $7,000) and 30% (she owes $3,000). Enough to require a sale: 60%.
stack max=10000 The price of the piano: $10,000
- green 7000 __70%__ ;; Ava has paid $7,000
- gray 3000 30% ;; She owes $3,000
stack max=10000 Enough to require a sale
- (hatch) 6000 60%
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00168">

Ben, an individual with a steady salary and 8 creditors, is generally not paying his debts as they come due. Polar Bank, one of the 8, holds an undisputed, unsecured claim of \$25,000. The minimum total for petitioning creditors' claims is \$21,050. Which of the following is correct?

- Polar Bank may file an involuntary Chapter 13 petition.
  > Creditors may file involuntary petitions only under Chapters 7 and 11. Only the debtor can choose Chapter 13, whose plan depends on the debtor's own commitment to pay from future income.
- [o] Polar Bank may file an involuntary Chapter 7 petition alone.
  > Ben has fewer than 12 creditors, so a single creditor whose unsecured claim meets the \$21,050 minimum may file alone, and Chapter 7 is available in an involuntary case.
- Polar Bank may file only if at least two other creditors join it.
  > Three petitioning creditors are needed only when the debtor has 12 or more creditors. Ben has 8.
- Polar Bank may not file, because Ben has regular income.
  > Regular income lets Ben choose Chapter 13 himself, but it does not protect him from an involuntary Chapter 7 petition.

An involuntary petition is available only under Chapters 7 and 11. When the debtor has fewer than 12 creditors, one or more creditors whose unsecured, undisputed claims total at least the minimum may file. Ben has 8 creditors, and Polar Bank's \$25,000 unsecured claim exceeds the \$21,050 minimum, so Polar Bank may file an involuntary Chapter 7 petition alone. Chapter 13 is open only to an individual with regular income who chooses it; creditors cannot force a debtor into a repayment plan.

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00169">

Polar Co., a corporation, is liquidated under Chapter 7. Polar Bank had lent Polar \$100,000 under a signed security agreement covering Polar's equipment, but it never filed a financing statement, and the equipment stayed in Polar's possession. The trustee sells the equipment for \$50,000 and Polar's other property for \$100,000. The other claims are administrative expenses of \$25,000, taxes entitled to priority of \$15,000, and general unsecured trade claims of \$100,000. What total amount will Polar Bank receive?

- \$0
  > This treats Polar Bank's claim as wiped out. The trustee can defeat an unperfected security interest, but the \$100,000 debt survives as a general unsecured claim.
- [o] \$55,000
  > With no perfected interest, Polar Bank's \$100,000 claim shares the \$110,000 left after the priority claims with \$100,000 of trade claims, so it receives 55%.
- \$70,000
  > This treats Polar Bank as a secured creditor, paid \$50,000 from the equipment plus 40% of its \$50,000 deficiency. An unperfected security interest is not effective against the trustee.
- \$75,000
  > This shares all \$150,000 among the unsecured claims and skips the priority claims, which are paid in full before general unsecured creditors receive anything.

Perfection makes a security interest effective against third parties, including a bankruptcy trustee. Polar Bank never filed or took possession, so its interest was unperfected and gives it no claim to the equipment ahead of other creditors; it shares as a general unsecured creditor. The estate has \$50,000 + \$100,000 = \$150,000. Priority claims of \$25,000 + \$15,000 = \$40,000 are paid first, leaving \$110,000 for general unsecured claims of \$100,000 + \$100,000 = \$200,000, or 55 cents on the dollar. Polar Bank receives 55% × \$100,000 = \$55,000.

```drawing
id: FIG-REG-00570
# With nothing filed, the bank waits with everybody else
text: Bars to compare. What the trustee has: $150,000: $40,000 (priority claims), $55,000 (Polar Bank) and $55,000 (trade creditors). Polar Bank's claim: $100,000: 55% (paid) and 45% (not paid).
stack max=150000 What the trustee has: $150,000
- gray 40000 $40,000 ;; Priority claims
- green 55000 __$55,000__ ;; Polar Bank
- dark 55000 $55,000 ;; Trade creditors
stack max=150000 Polar Bank's claim: $100,000
- green 55000 55% ;; Paid
- (hatch) 45000 45% ;; Not paid
```

</MultipleChoice>

<MultipleChoice id="MCQ-REG-00170">

Grizzly Inc. files a Chapter 7 petition. It has been insolvent for several years. Which of the following transfers can the trustee most likely recover as a fraudulent transfer?

- A sale of a warehouse to an unrelated buyer for its full market value, made 18 months before filing
  > The buyer paid reasonably equivalent value, so the transfer took nothing from the creditors. It is not a fraudulent transfer.
- A payment to an unrelated supplier for supplies bought on credit, made 5 months before filing
  > Paying an existing debt gives the debtor value in return. As a possible preference, it also falls outside the 90-day window for a creditor that is not an insider.
- A gift of a company truck to the owner's nephew, made 5 years before filing
  > A gift while insolvent is the kind of transfer the rule targets, but this one falls outside the 2-year look-back period.
- [o] A gift of a company truck to the owner's nephew, made 18 months before filing
  > Grizzly received nothing for the truck while it was insolvent, and the gift came within 2 years before filing.

A fraudulent transfer is one made within 2 years before filing either with intent to hinder, delay, or defraud creditors, or for less than reasonably equivalent value while the debtor was insolvent. The gift of the truck 18 months before filing meets the second test, so the trustee can recover the truck or its value from the nephew. The warehouse sale was for full value, the supplier payment paid a real debt and was made outside the 90-day preference window, and the earlier gift falls outside the 2-year period.

```drawing
id: FIG-REG-00571
# A gift, and a recent one
text: Questions in order. Did Grizzly get fair value for it? If yes: The warehouse and the supplier. Was it within 2 years before filing? If no: The truck given 5 years before. At the end: The truck given 18 months before.
fork
- Did Grizzly get fair value for it? | Yes > The warehouse and the supplier
- Was it within 2 years before filing? | No > The truck given 5 years before
- (end) The truck given 18 months before
```

</MultipleChoice>
