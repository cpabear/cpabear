---
uid: isc-confidentiality-and-privacy
description: "Encryption, data loss prevention, data breaches, and controls over confidential and private data. Free ISC chapter with practice questions."
---

# Confidentiality and Privacy

<Picture name="whispered-merger" />

Every organization holds information it must not let out: merger plans, pricing, source code, and personal data about customers and employees. **Confidentiality** is about keeping sensitive information away from people who should not see it. **Privacy** is about respecting the rights of the people the information describes. The two overlap heavily, and both are Trust Services categories, which is why they sit together in the blueprint and in many SOC 2® reports.

This chapter begins with encryption, the main technical tool for keeping data confidential, and then draws the line between confidentiality and privacy. It covers ways to protect confidential data while applications are built and tested, data loss prevention, and what a breach costs. It then sets out controls for each stage of handling confidential data, the SOC 2® confidentiality and privacy criteria, and walkthroughs of confidentiality and privacy procedures.

---

## Encryption Fundamentals {/* #encryption-fundamentals */}

**Encryption** turns readable data (**plaintext**) into unreadable data (**ciphertext**) using an algorithm and a **key**. Only someone with the right key can turn it back (**decryption**). The strength of encryption depends on the algorithm and on keeping the keys secret, so key management is as important as the encryption itself.

### Symmetric and Asymmetric Encryption {/* #symmetric-and-asymmetric-encryption */}

| Feature | Symmetric Encryption | Asymmetric Encryption |
|---|---|---|
| **Keys** | One shared secret key encrypts and decrypts | A key pair: what one key encrypts, only the other can decrypt |
| **Speed** | Fast; suited to large volumes of data | Slower; computationally heavy |
| **Key distribution** | Hard: the secret key must reach the other party safely | Easier: the public key can be shared openly; the private key never leaves its owner |
| **Common algorithms** | AES (current standard); DES and 3DES are obsolete | RSA, elliptic curve cryptography (ECC) |
| **Typical uses** | Encrypting stored data and bulk transfers | Exchanging keys, digital signatures, encrypted email |

<Picture name="public-mail-slot" />

With asymmetric encryption, the direction matters. To send someone a confidential message, encrypt it with the **recipient's public key**, so only the recipient's private key can open it. To sign a message, the sender uses the **sender's private key**, and anyone can verify the signature with the sender's public key.

```drawing
id: FIG-ISC-00112
# Lock with their public key, sign with your private one
text: Two uses of a key pair. To keep a message secret, the sender locks it with the recipient's public key, and only the recipient's private key opens it. To sign a message, the sender uses the sender's own private key, and anyone can check the signature with the sender's public key.
svg h=562
<text x="0" y="132" font-weight="500">Keep a message secret</text><text class="ax" x="0" y="180">Only the recipient reads it</text>
<picture name="padlock" x="820" y="154" width="130" height="130" /><road y="122" from="960" to="1320" /><picture name="green-key" x="1460" y="154" width="130" height="130" />
<text x="820" y="212" text-anchor="middle">Recipient's public key</text><text x="1460" y="212" text-anchor="middle">Recipient's private key</text>
<text x="0" y="438" font-weight="500">Sign a message</text><text class="ax" x="0" y="486">Anyone can check who sent it</text>
<picture name="green-key" x="820" y="460" width="130" height="130" /><road y="428" from="960" to="1320" /><picture name="approval-seal" x="1460" y="460" width="130" height="130" />
<text x="820" y="518" text-anchor="middle">Sender's private key</text><text x="1460" y="518" text-anchor="middle">Sender's public key</text>
[phone]
svg h=852 w=760
<text x="0" y="36" font-weight="500">Keep a message secret</text>
<picture name="padlock" x="150" y="224" width="140" height="140" /><road y="192" from="250" to="510" /><picture name="green-key" x="610" y="224" width="140" height="140" />
<text x="150" y="276" text-anchor="middle"><tspan x="150">Recipient's</tspan><tspan x="150" dy="46">public key</tspan></text><text x="610" y="276" text-anchor="middle"><tspan x="610">Recipient's</tspan><tspan x="610" dy="46">private key</tspan></text>
<text x="0" y="462" font-weight="500">Sign a message</text>
<picture name="green-key" x="150" y="650" width="140" height="140" /><road y="618" from="250" to="510" /><picture name="approval-seal" x="610" y="650" width="140" height="140" />
<text x="150" y="702" text-anchor="middle"><tspan x="150">Sender's</tspan><tspan x="150" dy="46">private key</tspan></text><text x="610" y="702" text-anchor="middle"><tspan x="610">Sender's</tspan><tspan x="610" dy="46">public key</tspan></text>
```

:::tip[Exam Tip]

**Symmetric = same key** shared by both parties. **Asymmetric = a pair** of public and private keys. Real systems combine them: asymmetric encryption is used to exchange a symmetric key safely, and the fast symmetric key then encrypts the data.

:::

<MultipleChoice id="MCQ-ISC-00537">

Bear Co. wants to email a confidential price list to Polar Inc. so that only Polar can read it. Each company has its own public and private key pair, and each has the other's public key. Which key should Bear use to encrypt the price list?

- Bear's private key
  > Encrypting with the sender's private key creates a digital signature. Anyone with Bear's public key, which is public, could decrypt it, so it proves who sent the list but keeps it from no one.
- Bear's public key
  > Only Bear's private key could decrypt a message encrypted with Bear's public key, so Polar could not read the price list.
- Polar's private key
  > Bear does not have Polar's private key, and should never have it: a private key never leaves its owner.
- [o] Polar's public key
  > What Polar's public key encrypts, only Polar's private key can decrypt, and only Polar holds that key.

In asymmetric encryption, what one key of a pair encrypts, only the other key of that pair can decrypt. To keep a message confidential to the recipient, the sender encrypts it with the recipient's public key, which anyone may have; only the recipient's private key can open it. The sender's private key is used for the opposite purpose: signing, which proves origin and integrity but not confidentiality.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00538">

Polar Inc. receives a purchase order by email that Bear Co. has digitally signed. Polar wants to confirm that the order came from Bear and was not changed after Bear signed it. Each company has its own public and private key pair, and each has the other's public key. Which of the following keys does Polar use to verify the signature?

- Bear's private key
  > Bear used its private key to create the signature, and that key never leaves Bear. Polar does not have it and should not.
- [o] Bear's public key
  > What Bear's private key signs, only Bear's public key verifies. A signature that checks out with Bear's public key shows that the holder of Bear's private key signed the order and that it has not changed since.
- Polar's private key
  > Polar's private key decrypts messages encrypted with Polar's public key, which keeps them confidential. It plays no part in checking a signature that Bear created.
- Polar's public key
  > Polar's public key is the one Bear would use to encrypt a message that only Polar can read. It cannot verify a signature made with Bear's key.

A digital signature runs in the opposite direction from encryption for confidentiality. The sender signs with the sender's own private key, and anyone with the sender's public key can verify the signature. A signature that verifies shows that the message came from the holder of the private key and was not altered after signing. It does not keep the message secret: a signed message is not encrypted unless Bear also encrypts it with Polar's public key.

```drawing
id: FIG-ISC-00377
# One pair of keys does the whole job, and it is Bear's
text: Bear signs the order: With Bear's private key. Polar checks the signature: With Bear's public key.
cards h=190
- ![green-key] Bear signs the order ;; With Bear's // __private__ key
- ![approval-seal] Polar checks the signature ;; With Bear's // __public__ key
```

</MultipleChoice>

### Hashing {/* #hashing */}

**Hashing** is a one-way function: it turns any input into a fixed-length output (a **hash** or digest), and the input cannot be recovered from the hash. Changing even one character of the input produces a completely different hash. Hashing therefore checks **integrity** (has the data changed?) rather than providing confidentiality.

| Algorithm | Output Length | Status |
|---|---|---|
| **MD5** | 128 bits | Broken: attackers can create collisions (two inputs with the same hash) |
| **SHA-1** | 160 bits | Broken for the same reason; no longer acceptable |
| **SHA-256** (part of SHA-2) | 256 bits | Current standard |
| **SHA-3** | 224 to 512 bits | Newer standard, built on a different design |

**Example:** Wren emails Moss a bid for a used ferry. The SHA-256 hash of the text `Wren bids $84,000` begins `9dc3d1a4498b`. Change one digit, to `Wren bids $34,000`, and the hash begins `0fbe2a33a823`. Nothing about the second hash hints that the two messages are nearly the same.

Hashing also does part of the work in a **digital signature**. The sender's software hashes the message and signs the hash with the sender's private key, which takes far less work than signing a long file. The recipient's software checks the signature with the sender's public key, hashes the message that arrived, and compares the two hashes. If they match, the message came from the holder of the private key, and nobody changed it on the way. If one digit was altered, they differ, and the check fails. This is why a broken algorithm matters: an attacker who can make two files with the same hash can move a real signature from one to the other.

```drawing
id: FIG-ISC-00796
# A signature also shows that nothing changed
text: Wren's computer hashes the bid and signs the hash with Wren's private key. Moss's computer checks the signature with Wren's public key and hashes the bid that arrived. If the two hashes are the same, nobody changed the bid.
slide: isc/10.1/hash/2
cards h=230
- ![laptop] Wren hashes the bid ;; And signs the hash
- ![boat] Moss hashes what arrives ;; And checks the signature
- ![puzzle-fit] The two hashes match ;; __Nobody changed it__
```

<MultipleChoice id="MCQ-ISC-00539">

Polar Inc. stores each customer's bank account number so that it can send refunds to that account later. It wants the stored numbers to be unreadable to anyone who steals a copy of the customer database. Which method should Polar apply to the account numbers it stores?

- [o] Encrypt them with AES and store the keys separately
  > Encryption makes the numbers unreadable without the key, and Polar, which holds the key, can decrypt a number when it sends a refund. Keeping the keys apart from the database means a stolen copy stays unreadable.
- Hash them with MD5 and keep only the hash value
  > MD5 is broken, but the deeper problem is that hashing is one-way. Polar could never get the account number back to send a refund.
- Hash them with SHA-256 and keep only the hash value
  > SHA-256 is the current hashing standard, but a hash cannot be turned back into the account number, so Polar could not send refunds.
- Mask all but the last four digits of each stored number
  > Static masking permanently replaces the hidden digits. It suits screens, reports, and test data, but Polar would lose the full number it needs.

A hash turns any input into a fixed-length output, and the input cannot be recovered from it. That makes hashing the right tool for checking integrity but the wrong one for data the entity must read again. Polar needs the full account number each time it pays a refund, so it needs a reversible method: encryption with AES, the current symmetric standard, with the keys managed and stored apart from the encrypted data. Choosing SHA-256 over MD5 fixes the algorithm but not the one-way problem, and static masking discards the hidden digits for good.

</MultipleChoice>

#### Storing Passwords as Salted Hashes {/* #storing-passwords-as-salted-hashes */}

<Picture name="salted-hash" />

One everyday use of hashing is storing passwords. A system should not keep passwords in plaintext, and it should not keep them encrypted either, since anyone who obtained the key could decrypt every one. Instead it stores a hash of each password. When a user signs in, the system hashes the password entered and compares the result with the stored hash, so it can check the password without ever keeping it.

A plain hash is not enough, though. The same password always produces the same hash, so an attacker who steals the password table can see which users share a password and can look up common passwords in **rainbow tables**, precomputed lists of the hashes of millions of likely passwords. The defense is a **salt**: a random value, different for each user, that is combined with the password before hashing and stored beside the hash. The salt is not secret. Its job is to make every stored hash unique, so precomputed tables no longer match and the attacker must guess each user's password separately. Systems also use hashing functions designed for passwords, such as bcrypt, scrypt, Argon2, and PBKDF2, which are deliberately slow, so that each guess costs an attacker far more time than one SHA-256 calculation.

**Example:** Two **Polar Inc.** employees happen to choose the same password. Stored as plain SHA-256 hashes, their entries are identical, and cracking one cracks both. With a different random salt for each employee, the two stored hashes have nothing in common.

<MultipleChoice id="MCQ-ISC-00540">

Bear Co.'s customer portal has 80,000 accounts and stores each password as an unsalted SHA-256 hash. Bear's security team is concerned that an attacker who copied the password table could use precomputed tables of the hashes of common passwords to recover thousands of passwords at once. Which of the following changes best addresses this concern?

- Encrypt each password with AES instead of hashing it
  > Encryption can be reversed by anyone who obtains the key, so an attacker who steals the table and the key recovers every password. A system needs only to check passwords, never to read them, so it should hash them.
- Hash each password twice with SHA-256 before storing it
  > Hashing twice is still unsalted. The same password still produces the same stored value for every user, and an attacker can precompute tables of double hashes just as easily.
- [o] Hash each password together with its own random salt
  > A unique salt makes every stored hash different, even for users who share a password, so precomputed tables no longer match and each password must be attacked on its own.
- Lock each account after five failed sign-in attempts
  > A lockout limits guessing at the sign-in page. An attacker with a copy of the table guesses offline, where no lockout applies.

Systems store password hashes so that they can check a password without keeping it. Unsalted hashes are vulnerable because the same password always yields the same hash: rainbow tables map the hashes of common passwords back to the passwords, and identical hashes reveal users who share a password. A random salt, different for each user and stored beside the hash, makes every stored hash unique and defeats precomputed tables. The salt need not be secret. Bear should also move to a slow function built for passwords, such as bcrypt or Argon2, so that guessing each salted password is expensive. The number of accounts does not change the answer.

```drawing
id: FIG-ISC-00378
# A salt gives the same password two different hashes
text: A table. First customer, Stored without a salt: Hash A; Stored with a salt: Hash B. Second customer, Stored without a salt: Hash A; Stored with a salt: Hash C. One precomputed table, Stored without a salt: Finds both; Stored with a salt: Finds neither.
table Two customers, one password | Stored without a salt | Stored with a salt
- First customer | Hash A | Hash B
- Second customer | Hash A | Hash C
- (total) One precomputed table | __=yellow Finds both__ | __Finds neither__
[phone]
table Same password | No salt | Salt
- First customer | Hash A | Hash B
- Second customer | Hash A | Hash C
- (total) One table | __=yellow Finds both__ | __Finds neither__
```

</MultipleChoice>

### Public Key Infrastructure (PKI) {/* #public-key-infrastructure-pki */}

<Picture name="passport" />

Asymmetric encryption only works if you can trust that a public key really belongs to the person or website it claims to. **Public key infrastructure (PKI)** provides that trust through **digital certificates**, electronic documents that bind a public key to an identity. A **certificate authority (CA)** verifies the identity and signs the certificate, sometimes relying on a **registration authority (RA)** to do the verification. Certificates that are compromised or no longer valid are revoked and listed on a **certificate revocation list (CRL)**.

<MultipleChoice id="MCQ-ISC-00541">

An attacker steals the private key for Bear Co.'s customer website. The site's digital certificate, which a certificate authority issued and signed, does not expire for another 14 months. Bear creates a new key pair at once. What else must happen to keep the attacker from passing off a fake site as Bear's?

- Bear keeps the old certificate, which holds only the public key
  > The certificate binds Bear's name to the old public key. With the matching private key, the attacker can present that certificate and pass a fake site off as Bear's until it expires.
- A registration authority verifies Bear's identity once again
  > A registration authority checks identity before a certificate is issued. Verifying Bear again does nothing about the old certificate, which stays valid.
- Bear publishes its new public key on its own website
  > A key posted on a website proves nothing about who owns it, which is why certificates exist. Browsers would go on trusting the old certificate.
- [o] The certificate authority revokes the old certificate
  > Revocation puts the certificate on the certificate revocation list, so browsers and other relying parties reject it even though it has not expired.

PKI lets others trust that a public key belongs to Bear because a certificate authority has signed a certificate that binds the two. Once the matching private key is stolen, that certificate vouches for whoever holds the key, the attacker included. Bear must ask the certificate authority to revoke it, which lists it on the certificate revocation list, and obtain a new certificate for its new key pair. New keys alone leave the old certificate valid for 14 more months.

```drawing
id: FIG-ISC-00379
# Left alone, the old certificate serves the thief
text: A timeline. Today: Key stolen, new pair made. In 14 months: Old certificate expires. A period: The thief's fake site passes as Bear's, unless it is revoked.
timeline 0..14
- 0 w=360 Today ;; Key stolen, new pair made
- 14 w=360 In 14 months ;; Old certificate expires
- span gray 0..14 The thief's fake site passes as Bear's, unless it is revoked
[phone]
timeline 0..14
- 0 Today ;; Key stolen, new pair made
- 14 In 14 months ;; Old certificate expires
- span gray 0..14 A fake site passes as Bear's, unless it is revoked
```

</MultipleChoice>

### Data at Rest and Data in Transit {/* #data-at-rest-and-data-in-transit */}

| State | Description | Common Controls |
|---|---|---|
| **At rest** | Data stored on disks, in databases, or on backup media | Full-disk encryption, database encryption, encrypted backups |
| **In transit** | Data moving across a network | TLS (as in HTTPS), VPNs, secure file transfer |

**Transport Layer Security (TLS)** replaced the older, insecure SSL protocol. It uses asymmetric cryptography to authenticate the server and agree on a session key, then symmetric encryption for the data itself, and it also protects the data's integrity in transit.

<MultipleChoice id="MCQ-ISC-00542">

Bear Co. sends payroll files to its payroll provider through a web portal protected by TLS 1.3. The provider keeps the files on its file servers for seven years. In Bear's vendor review, the provider says that because its portal uses TLS, the stored files are encrypted too. How should Bear's reviewer respond?

- Accept the statement, because TLS encrypts each file before it is stored
  > TLS encrypts data only while it crosses the network. The provider's server decrypts each file on arrival, and the file is then stored however the provider chooses.
- Accept the statement, because TLS also protects each file's integrity
  > TLS does protect integrity, but only in transit. Neither its encryption nor its integrity check follows the file onto the provider's disks.
- [o] Ask how the files are encrypted at rest, since TLS covers only transit
  > TLS protects data in transit. Stored files need their own controls, such as full-disk or database encryption and encrypted backups, so the reviewer should ask for evidence of them.
- Reject the portal, because TLS 1.3 uses only slow asymmetric encryption
  > TLS uses asymmetric cryptography only to authenticate the server and agree on a session key; fast symmetric encryption protects the data. The portal is a sound control for transit.

Data has two states, each with its own controls. In transit, TLS authenticates the server with asymmetric cryptography, agrees on a symmetric session key, encrypts the data with that key, and protects its integrity, but its protection ends when the file reaches the provider. At rest, the files need full-disk or database encryption, encrypted backups, and access controls. The provider's statement confuses the two states, so Bear should ask how the stored files are protected, for example by reading the provider's SOC 2® report.

```drawing
id: FIG-ISC-00380
# TLS stops working where the seven years begin
text: A timeline. Bear uploads a payroll file. It reaches the provider. Seven years later. A period: TLS. A period: On the file servers: what protects it here?
timeline 0..5
- 0 w=300 Bear uploads // a payroll file
- 1 w=300 It reaches // the provider
- 5 w=300 Seven years // later
- span gray 0..1 TLS
- span green 1..5 On the file servers: what protects it here?
```

</MultipleChoice>

### Key Management {/* #key-management */}

<Picture name="keys" />

Encryption turns the problem of protecting data into the problem of protecting keys: whoever holds a key can read the data, and whoever loses it loses the data. **Key management** covers a key's whole life. Keys are generated randomly, at the length the algorithm calls for, and distributed only through protected channels. They are stored apart from the data they protect, in a key management system or a **hardware security module (HSM)**, a tamper-resistant device that generates and stores keys and performs encryption inside itself, so the keys never leave it in readable form. They are **rotated**: replaced on a schedule, so that any one key protects a limited amount of data, and at once whenever a compromise is suspected, in which case the data is re-encrypted under the new key. They are backed up securely and separately, because data encrypted under a lost key cannot be recovered. And they are destroyed when they are no longer needed, along with every backup copy.

Key management also depends on **separation of duties**. The administrators who run a database should not also control the keys that protect it, or one person could read everything and hide having done so. Sensitive key operations often require **split knowledge**, so that no one person knows a whole key, and **dual control**, so that two people must act together.

<Picture name="two-person-vault" />

**Example:** **Bear Co.** encrypts its customer database. Its database administrators manage the servers, but the keys sit in an HSM that only two members of the security team can administer, and only together. Bear rotates the keys every year and keeps a backup of each key in a second HSM at its recovery site.

<MultipleChoice id="MCQ-ISC-00543">

Kingfisher Industries encrypts its payroll database with AES-256. Dana, one of its database administrators, manages the database servers and also generates, stores, and rotates the encryption keys, which she keeps in a key management system that only she can administer. The keys are rotated every year and backed up at Kingfisher's recovery site. Which of the following weaknesses does this arrangement show?

- The keys are rotated on a schedule of only once a year
  > Rotating keys on a set schedule is sound key management. The schedule is not the problem; rotation at once is needed only when a compromise is suspected.
- The keys are backed up at a second site for recovery
  > Backing up keys securely and separately is required, because data encrypted under a lost key cannot be recovered.
- The keys are kept in a system apart from the database
  > Storing keys apart from the data they protect is what key management calls for, so that a stolen copy of the database cannot be read.
- [o] One administrator controls both the data and its keys
  > Dana can reach the encrypted data and holds the keys that decrypt it, so she alone could read every payroll record and hide having done so. Key administration should be separated from database administration.

Key management covers generating, distributing, storing, rotating, backing up, and destroying keys, and it relies on separation of duties. Kingfisher stores its keys apart from the data, rotates them on a schedule, and backs them up, all sound practices. But Dana administers both the database and the only system that holds its keys, so the encryption does not protect the data from her, and no one else can check what she does with the keys. Kingfisher should move key administration to its security team, ideally with dual control, so that no one person controls both the data and its keys.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00544">

Polar Inc. keeps its database encryption key in a hardware security module and rotates it every two years. Eight months after the last rotation, it learns that a former contractor may have copied the key from the laptop on which it was generated. What should Polar do about the key?

- Keep the key until its scheduled rotation in 16 months
  > The two-year schedule governs routine rotation. A suspected compromise calls for rotation at once, since anyone holding the key can read data encrypted under it.
- [o] Replace the key now and re-encrypt the data under the new key
  > A key that may be in someone else's hands no longer protects the data. Rotating at once and re-encrypting the data means a copy of the old key no longer opens the current database.
- Copy the key to a second module so that it cannot be lost
  > Backups protect against losing a key, not against someone else having it. A second copy of a compromised key is still compromised.
- Rely on the removal of the contractor's access to Polar's systems
  > Removing his access keeps him out of Polar's systems, but a copied key works wherever the encrypted data turns up, such as in a stolen backup.

Keys are rotated on a schedule so that each key protects a limited amount of data, and at once whenever a compromise is suspected. The contractor may hold a copy of the key, so the database's protection now depends on keeping every copy of the encrypted data away from him, which Polar cannot assure. Polar should generate the new key inside the module, so that it never exists outside it in readable form, re-encrypt the data under it, and retire the old key. The eight months since the last rotation and the 16 months left on the schedule do not matter.

```drawing
id: FIG-ISC-00381
# A suspected copy does not wait for the schedule
text: A timeline. Last rotation. 8 months: Key may be copied: replace it. 24 months: Next on the schedule. A period: 16 months that a thief could use.
timeline 0..24
- 0 w=340 Last rotation
- 8 w=420 8 months ;; __Key may be copied: replace it__
- 24 w=340 24 months ;; Next on the schedule
- span gray 8..24 16 months that a thief could use
```

</MultipleChoice>

---

## Confidentiality and Privacy Compared {/* #confidentiality-and-privacy-compared */}

| Dimension | Confidentiality | Privacy |
|---|---|---|
| **Concern** | Keeping sensitive information from unauthorized access or disclosure | Collecting, using, keeping, sharing, and disposing of **personal information** in line with the entity's commitments and the law |
| **What is protected** | Any sensitive information: trade secrets, financial data, plans, and personal data | Information about identifiable people: customers, employees, patients |
| **Typical source of the obligation** | Contracts, nondisclosure agreements, and the entity's own policies | Laws and regulations (such as HIPAA and the GDPR) and the entity's privacy notice |
| **Trust Services category** | Confidentiality (C1) | Privacy (P1-P8) |
| **Example** | Keeping **Bear Co.**'s merger plans from leaking | Making sure **Bear Co.** tells customers how it will use their email addresses, and uses them only that way |

Privacy depends on confidentiality, since personal data that leaks has obviously been mishandled. But privacy goes further. It also covers notice, consent, limits on use, and individuals' rights to see and correct their data, none of which encryption addresses. And much confidential information, such as a proprietary formula, has nothing to do with privacy at all.

```drawing
id: FIG-ISC-00113
# Confidentiality and privacy overlap on personal data
text: Two overlapping circles. Confidentiality protects anything sensitive, such as merger plans. Privacy covers how information about people is used, with notice and consent. Personal data is in both circles: it must not leak, and it may be used only as promised.
svg h=500
<circle cx="710" cy="250" r="250" fill="var(--track)" /><circle cx="970" cy="250" r="250" fill="var(--track)" />
<path d="M840 36.5A250 250 0 0 1 840 463.5A250 250 0 0 1 840 36.5Z" fill="var(--tint)" />
<text x="410" y="240" text-anchor="end" font-weight="500">Confidentiality</text><text class="ax" x="410" y="288" text-anchor="end">Anything sensitive</text>
<text x="1270" y="240" font-weight="500">Privacy</text><text class="ax" x="1270" y="288"><tspan x="1270">How data about</tspan><tspan x="1270" dy="48">people is used</tspan></text>
<text x="590" y="240" text-anchor="middle"><tspan x="590">Merger</tspan><tspan x="590" dy="48">plans</tspan></text>
<text x="840" y="240" text-anchor="middle" font-weight="500"><tspan x="840">Personal</tspan><tspan x="840" dy="48">data</tspan></text>
<text x="1092" y="240" text-anchor="middle"><tspan x="1092">Notice,</tspan><tspan x="1092" dy="48">consent</tspan></text>
[phone]
svg h=560 w=760
<text x="0" y="36" font-weight="500">Confidentiality</text><text x="760" y="36" text-anchor="end" font-weight="500">Privacy</text>
<circle cx="255" cy="320" r="230" fill="var(--track)" /><circle cx="505" cy="320" r="230" fill="var(--track)" />
<path d="M380 127A230 230 0 0 1 380 513A230 230 0 0 1 380 127Z" fill="var(--tint)" />
<text x="146" y="312" text-anchor="middle"><tspan x="146">Merger</tspan><tspan x="146" dy="46">plans</tspan></text>
<text x="380" y="312" text-anchor="middle" font-weight="500"><tspan x="380">Personal</tspan><tspan x="380" dy="46">data</tspan></text>
<text x="614" y="312" text-anchor="middle"><tspan x="614">Notice,</tspan><tspan x="614" dy="46">consent</tspan></text>
```

<MultipleChoice id="MCQ-ISC-00545">

Bear Co.'s checkout page tells customers that their email addresses will be used only to send order confirmations. Bear's marketing team later uses the stored addresses to email customers promotions for a partner's products. The addresses never leave Bear's encrypted customer database, and only authorized marketing staff can query it. Which of the following best describes the situation?

- A confidentiality failure, because marketing staff could read the addresses
  > Confidentiality means keeping information from unauthorized people. The marketing staff are authorized, and the addresses stayed in Bear's encrypted database.
- [o] A privacy failure, because Bear used the addresses for an unstated purpose
  > Privacy covers how personal information is used, not only who can see it. Bear's notice limited the addresses to order confirmations, and Bear used them for marketing without consent.
- A confidentiality failure, because the addresses were never anonymized
  > Anonymization is one way to protect data shared for analysis. Its absence is not a confidentiality failure when only authorized staff inside Bear use the data.
- No failure, because the addresses stayed in an encrypted database
  > Encryption keeps data from outsiders, but it says nothing about whether the entity's own use of personal data matches what it told people.

Confidentiality is about keeping sensitive information from unauthorized access or disclosure, and nothing here was disclosed: the addresses stayed in an encrypted database open only to authorized staff. Privacy goes further. It covers notice, consent, and limits on how personal information is used. Bear told customers it would use their addresses only for order confirmations, so using them for promotions without consent breaks its privacy commitments, a matter for the choice and consent (P2) and use (P4) criteria. Encryption cannot cure a privacy failure of this kind.

</MultipleChoice>

---

## Protecting Confidential Data in Applications {/* #protecting-confidential-data-in-applications */}

The blueprint asks how confidential data is protected during the design, development, testing, and implementation of applications that use it. The main concern is that developers and testers need realistic data, but they should not see real Social Security numbers or card numbers. Several techniques help:

| Method | What It Does | Reversible? | Typical Use |
|---|---|---|---|
| **Data obfuscation** | The general term for disguising data so that it is useless to unauthorized viewers; masking and scrambling are forms of it | Depends on the technique | Any non-production use |
| **Masking** | Replaces some or all characters with substitutes, such as showing only XXX-XX-1234 | Static masking: no. Dynamic masking hides data on screen but leaves the stored value intact | Screens, reports, and test data |
| **Scrambling (shuffling)** | Mixes up characters or swaps values among records | Generally no | Test environments |
| **Tokenization** | Replaces the sensitive value with a random token; the real value is kept in a secured token vault | Yes, but only through the vault | Payment card data (reduces PCI DSS scope) |
| **Encryption** | Transforms data with a key | Yes, with the key | Stored and transmitted data |
| **Pseudonymization** | Replaces identifiers with artificial ones; the link back is kept separately | Yes, with the separately held information | Analytics on personal data (still personal data under the GDPR) |
| **Anonymization** | Removes identifying information permanently | No | Research and aggregate analysis |

Each stage of the development life cycle has its own job:

| Stage | Protection Step |
|---|---|
| **Design** | Classify the data the application will use and define how each class must be protected |
| **Development** | Build tokenization, masking, and encryption into the application |
| **Testing** | Use masked, tokenized, or synthetic test data instead of real production data |
| **Implementation** | Turn on dynamic masking and access controls in production, and extend data loss prevention monitoring to the new application |

**Example:** **Polar Inc.** is building a new payroll application. Developers and testers never see real employee Social Security numbers: the security team supplies test data in which every number has been replaced with a token, so the application's logic can be tested without exposing actual values.

```drawing
id: FIG-ISC-00114
# Polar's testers never see a real number
text: How Polar Inc. tests its new payroll application. The payroll data holds employees' real Social Security numbers. The security team replaces each number with a random token, and the real value stays in a secured vault. Developers and testers get test data that holds only the tokens.
cards h=220
- ![pay-stubs] Payroll data ;; Real Social // Security numbers
- ![safe] Token vault ;; Keeps the real number // behind each token
- ![software-code-sprint] Test data ;; __Only tokens__, and the // logic still gets tested
```

<MultipleChoice id="MCQ-ISC-00546">

Kingfisher Industries wants to give university researchers data about its customers' purchases. Its privacy officer requires that no one, including Kingfisher itself, be able to link the shared records back to individual customers. Which of the following methods should Kingfisher apply to the data before sharing it?

- [o] Anonymization
  > Anonymization removes identifying information permanently, so no one, Kingfisher included, can link the records back to customers.
- Encryption
  > Encryption is reversible by anyone with the key. Kingfisher holds the key, so it could still decrypt and identify the customers.
- Pseudonymization
  > Pseudonymization replaces identifiers with artificial ones but keeps the link back in a separate place. Whoever holds that information, here Kingfisher, can reidentify the customers.
- Tokenization
  > Tokenization replaces values with tokens while the real values stay in a token vault, where they can be retrieved. The link back still exists.

The methods differ in whether the data can be traced back to a person. Encryption, tokenization, and pseudonymization are all reversible by whoever holds the key, the vault, or the separately kept link, which is why pseudonymized data is still personal data under the GDPR. Only anonymization removes identifying information permanently, which is what the privacy officer requires.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00547">

Kingfisher Industries' call center agents should see only the last four digits of customers' card numbers, while the billing system, which reads the same database, must still read the full stored numbers. Which of the following methods should Kingfisher apply to the numbers on the agents' screens?

- [o] Dynamic masking
  > Dynamic masking hides all but the last four digits on the agents' screens while leaving the stored number intact, so the billing system can still read it.
- Pseudonymization
  > Pseudonymization replaces identifiers with artificial ones and keeps the link back elsewhere. The agents would see an artificial value, not the last four digits they need.
- Scrambling
  > Scrambling mixes up characters or swaps values among records, which suits test environments. Here the agents would see digits that are not the customer's.
- Static masking
  > Static masking permanently replaces the hidden digits in the stored data. It would hide them from the agents, but the billing system would lose the full number it needs.

The methods differ in where they act and whether they can be reversed. Dynamic masking hides data on the screen, showing a viewer only what the viewer needs, such as XXXX-XXXX-XXXX-1234, while the stored value stays intact for the systems that need all of it. Static masking and scrambling change the data itself, which suits test data and reports where the full value is never needed, and pseudonymization replaces the number altogether. In production, dynamic masking goes with access controls that decide which roles, if any, may see the full number.

</MultipleChoice>

### Tokenization and PCI DSS Scope {/* #tokenization-and-pci-dss-scope */}

<Picture name="arcade-token" />

The table above says that tokenization reduces PCI DSS scope. The reason lies in what a token is. A token is generated at random, so it has no mathematical relationship to the card number it replaces: no key or calculation turns a stolen token back into a card number. The only way back is through the token vault, which the tokenization system controls.

PCI DSS applies to the cardholder data environment, the systems that store, process, or transmit card data, and to the systems that could affect its security. A system that holds only tokens, and cannot exchange them for card numbers, holds no card data, so once it is segmented from the systems that do, it can fall outside scope. The token vault, the system that issues tokens, and any application that can submit a token and get the card number back all remain in scope.

Encryption does not give the same result. An encrypted card number is still cardholder data, because anyone with the key can recover it, so a system that stores encrypted card numbers stays in scope for an entity that can decrypt them.

**Example:** **Polar Inc.** sends each customer's card number from its checkout page straight to a tokenization service run by its payment processor, which keeps the number in its vault and returns a token. Polar's order system, customer service screens, and sales reports store only tokens, and none of them can retrieve a card number. Once they are segmented from the checkout systems, they fall outside Polar's PCI DSS scope.

<MultipleChoice id="MCQ-ISC-00548">

Bear Co.'s order system, customer service screens, and analytics warehouse store only random tokens in place of card numbers. Its dispute application can submit a token to a vault and receive the full number. The systems are segmented from one another. Which of them remains within the scope of PCI DSS?

- The order system, which stores a token with every order
  > A token is random and cannot be turned back into a card number, so a segmented system that stores only tokens holds no card data.
- The customer service screens, which show tokens to agents
  > A token reveals nothing about the card number it replaces, so agents who see only tokens see no card data.
- The analytics warehouse, which holds millions of tokens
  > The number of tokens does not matter. Millions of random values with no link to card numbers are still not cardholder data.
- [o] The dispute application, which can retrieve card numbers
  > Any system that can exchange a token for the card number can reach card data, so it stays in scope along with the vault.

Tokenization reduces PCI DSS scope because tokens are random: they have no mathematical relationship to the card numbers they replace, and only the vault can map them back. A system that stores only tokens and cannot retrieve card numbers holds no cardholder data, so once it is segmented it can fall outside scope. The vault, the system that issues tokens, and any application that can detokenize stay in scope. Bear's dispute application receives full card numbers, so it remains in scope, while the order system, customer service screens, and analytics warehouse do not.

```drawing
id: FIG-ISC-00382
# A system that can get the number back is still in scope
text: Can get the full number: In scope: Token vault; Dispute application. Only ever has tokens: Can be out of scope: Order system; Customer service screens; Analytics warehouse.
buckets
- Can get the full number ;; In scope
  - Token vault
  - __Dispute application__
- Only ever has tokens ;; Can be out of scope
  - Order system
  - Customer service screens
  - Analytics warehouse
```

</MultipleChoice>

---

## Data Loss Prevention (DLP) {/* #data-loss-prevention-dlp */}

**Data loss prevention (DLP)** is the set of tools, policies, and processes that detect and stop sensitive data from leaving the organization without authorization.

| Type | Where It Works | What It Watches |
|---|---|---|
| **Network DLP** | At the points where traffic leaves the network | Email, web uploads, file transfers |
| **Endpoint DLP** | On laptops and workstations | Copying to USB drives, printing, uploads from the device |
| **Cloud DLP** | Inside SaaS and cloud platforms | File sharing links, data moving between cloud services |

DLP tools work in three steps. They **inspect content** for patterns such as card numbers, Social Security numbers, or document labels; they **consider context**, such as who is sending, to whom, and where; and they **enforce policy** by blocking, quarantining, encrypting, or alerting.

**Example:** **Illini Security** sets its network DLP to flag any outbound email containing more than 10 numbers in Social Security number format. When an employee tries to email a spreadsheet of 500 customer SSNs to a personal address, the DLP tool blocks the email and alerts the security team.

DLP is only as good as its rules. It can protect only the kinds of data it has been configured to recognize, so its rules must track the organization's data classification scheme and be updated as new kinds of sensitive data appear.

A rule also needs a threshold, and either mistake in setting it has a cost. A limit that is too low stops honest work: if one Social Security number is enough to block an email, a reply to a customer about the customer's own policy is held. That is a **false positive**, and when there are too many of them, people ignore the alerts or find a way around the tool. A limit that is too high lets real leaks through without an alert, which is a **false negative**, and nobody learns of it. So a company sets each limit by how sensitive the data is and who is sending it, and adjusts it as it reviews what the tool has stopped and what it has missed.

```drawing
id: FIG-ISC-00115
# Three steps stop 500 numbers at the door
text: How Illini Security's DLP tool stops an email. It inspects the content and finds 500 Social Security numbers in a spreadsheet. It considers the context: the email goes to a personal address. It enforces the policy by blocking the email and alerting the security team.
svg h=470
<picture name="bread-line-quality-gate" x="260" y="170" width="170" height="170" /><picture name="envelope" x="840" y="170" width="170" height="170" /><picture name="siren" x="1420" y="170" width="170" height="170" />
<trail y="230" stops="260, 840, 1420" />
<text x="260" y="318" text-anchor="middle" font-weight="500">Inspect the content</text><text class="ax" x="260" y="366" text-anchor="middle"><tspan x="260">500 Social Security</tspan><tspan x="260" dy="46">numbers in a file</tspan></text>
<text x="840" y="318" text-anchor="middle" font-weight="500">Consider the context</text><text class="ax" x="840" y="366" text-anchor="middle"><tspan x="840">On the way to a</tspan><tspan x="840" dy="46">personal address</tspan></text>
<text x="1420" y="318" text-anchor="middle" font-weight="500">Enforce the policy</text><text class="ax" x="1420" y="366" text-anchor="middle"><tspan x="1420">Block the email and</tspan><tspan x="1420" dy="46">alert the security team</tspan></text>
[phone]
cards h=200
- ![bread-line-quality-gate] Inspect the content ;; 500 Social Security numbers in a file
- ![envelope] Consider the context ;; On the way to a personal address
- ![siren] Enforce the policy ;; __Block the email__ and alert the security team
```

<MultipleChoice id="MCQ-ISC-00549">

Kingfisher Industries' network DLP blocks outbound email and web uploads that contain customer account numbers. A review finds that sales staff often copy customer lists to USB drives from their company laptops while working at home, off the corporate network, and nothing records it. Which addition best addresses this gap?

- Network DLP rules that cover more kinds of sensitive customer data
  > Network DLP watches traffic where it leaves the corporate network. Copying a file to a USB drive at home never crosses that network, so new rules there would not see it.
- [o] Endpoint DLP on the laptops, with rules for removable media
  > Endpoint DLP runs on the device itself, so it can see, block, or log copies to USB drives wherever the laptop is.
- Cloud DLP inside the company's file-sharing service
  > Cloud DLP watches data in SaaS and cloud platforms, such as sharing links. The copying here happens on the laptop, not in a cloud service.
- Full-disk encryption on each laptop's internal drive
  > Full-disk encryption protects the data if a laptop is lost or stolen. It does nothing to stop an authorized user from copying files to a USB drive.

DLP works only where it can see the data. Network DLP sits where traffic leaves the network; endpoint DLP runs on laptops and workstations and watches copying to USB drives, printing, and uploads from the device; and cloud DLP works inside SaaS and cloud platforms. Kingfisher's gap is on the laptops, off the network, so it needs endpoint DLP with rules that block or log copies of customer data to removable media, built on the same data classes as its network rules.

</MultipleChoice>

### What DLP Cannot See {/* #what-dlp-cannot-see */}

<Picture name="covered-eyes" />

DLP inspects content, so it is blind to content it cannot read, and the largest blind spot is encryption. Most web traffic and much email now travel over TLS, and to a network DLP tool an encrypted session is unreadable: it can see where the traffic is going but not what it carries. The same is true of a file that the user encrypts, or puts in a password-protected archive, before sending it.

Organizations close these gaps in several ways. **TLS inspection** at a web proxy decrypts outbound traffic, lets the DLP tool inspect it, and re-encrypts it before sending it on; because it exposes employees' traffic, policies usually exempt sites such as banks and health care providers and tell employees about the monitoring. **Endpoint DLP** sees data on the device before it is encrypted for sending. And many organizations block, or hold for review, outbound files that DLP cannot open, such as encrypted or password-protected attachments. Content inside images, such as a photo of a document, can be read only if the tool applies optical character recognition first.

**Example:** **Illini Security**'s network DLP blocks email containing Social Security numbers. An employee uploads a spreadsheet of customer Social Security numbers to a personal file-sharing site over HTTPS, and no alert fires, because the upload was encrypted. Turning on TLS inspection at the web proxy, with the usual exemptions, lets the DLP tool see such uploads.

A report that says "3 blocked" therefore counts only what the tool saw. To evaluate DLP, compare the channels it watches with all the ways that data can leave (email, web uploads, USB drives, printers, cloud sharing links), and compare its rules with everything the company classifies as confidential. Then send a file of made-up numbers out through each channel to see whether the tool stops it, and find out who reads the alerts and how soon. An alert on a Friday afternoon about an employee who is leaving that day does little good if nobody opens it until Monday.

<MultipleChoice id="MCQ-ISC-00550">

Kingfisher Industries' DLP rules block outbound email that contains customer account numbers, and its mail gateway inspects every outbound message and attachment. An employee puts a customer list in a password-protected ZIP archive and emails it to a personal address. The email leaves without an alert. Which of the following changes best closes this gap?

- Add rules that recognize more formats of account numbers
  > New patterns cannot match content the tool cannot read. The archive's encryption hides every number, whatever its format.
- Turn on TLS inspection for all outbound web traffic
  > TLS inspection decrypts traffic in transit. This file was locked by the employee and sent by email, so decrypting a connection would still leave a locked archive.
- [o] Block outbound files that DLP cannot open and inspect
  > A password-protected archive cannot be inspected, so a rule that blocks such files, or holds them for review, closes the gap that pattern rules cannot.
- Extend cloud DLP to the company's file-sharing service
  > Cloud DLP watches the company's own cloud platforms. The file left by email, not through the file-sharing service.

DLP inspects content, so encryption it cannot undo blinds it. A password-protected archive hides its contents from the gateway even though the gateway reads every message, so no pattern rule can fire. Kingfisher should treat files it cannot inspect as a risk in themselves: block them, or quarantine them until someone reviews them, and allow exceptions only through an approved process. TLS inspection answers a different problem, traffic encrypted in transit, and new patterns or cloud rules do not reach a locked file sent by email.

```drawing
id: FIG-ISC-00383
# A locked file needs a rule of its own
text: Questions in order. Can the gateway open the file? If no: Block it until it is reviewed. Is it free of account numbers? If no: Block it. At the end: Let it go.
fork
- Can the gateway open the file? | No > __Block it until it is reviewed__
- Is it free of account numbers? | No > Block it
- (end) Let it go
```

</MultipleChoice>

---

## Financial and Operational Implications of a Data Breach {/* #financial-and-operational-implications-of-a-data-breach */}

A data breach costs far more than the immediate cleanup:

| Category | Examples |
|---|---|
| **Direct financial costs** | Forensic investigation, legal counsel, notifying affected people, credit monitoring, call centers |
| **Regulatory and legal** | Fines and penalties (the GDPR allows fines up to €20 million or 4% of worldwide annual turnover, whichever is higher), lawsuits, settlements, mandated audits |
| **Operational** | Systems taken offline, disrupted operations, staff pulled from regular work |
| **Reputational** | Lost customers, harder sales, negative press, a falling stock price |
| **Insurance** | Higher premiums at renewal, deductibles, and disputes over coverage |

<Picture name="coin-grate" />

Industry studies put the average total cost of a breach in the millions of dollars. Organizations that encrypt sensitive data, detect breaches quickly, and have a tested response plan generally lose less, because less data is exposed and the incident is contained sooner.

**Example:** **Kingfisher Industries** suffers a breach that exposes 200,000 customer payment records. The direct costs are \$2 million for notification and credit monitoring, \$1.5 million for forensic investigation, and a \$3 million regulatory penalty, a total of \$6.5 million. Lost customers and brand damage cost more than another \$5 million over the next two years.

Encryption also changes what a breach costs, because notification duties generally attach to data an outsider can read. HIPAA requires notice only for unsecured health information, the GDPR does not require telling individuals about a breach of data that was unintelligible to anyone without the key, and most state laws exempt encrypted personal information unless the key was taken too. If a stolen laptop's drive was encrypted and its key kept elsewhere, the organization still investigates and documents the loss, but it may owe no notices, and it avoids the notification, credit monitoring, and call center costs that grow with every person affected. [Incident Response](./incident-response.md#encrypted-data-and-the-duty-to-notify) sets out the rules.

<MultipleChoice id="MCQ-ISC-00551">

In each of two possible incidents, a Polar Inc. laptop holding 20,000 customers' Social Security numbers is stolen. The first laptop's drive is unencrypted. The second's uses full-disk encryption, with the key held only in Polar's key management system. Which of the following costs is the second incident most likely to avoid?

- Investigating what the laptop held and how it was lost
  > Polar must still investigate, if only to confirm what was on the drive and that the key was not taken with it.
- Replacing the laptop and restoring the employee's files
  > The laptop is gone either way. Encryption protects the data, not the hardware or the employee's lost working time.
- Disabling the laptop's accounts and reviewing its access logs
  > Polar should still disable the device's credentials and check them for misuse. Encryption does not remove that work.
- [o] Notifying the customers and paying for credit monitoring
  > Breach notification laws generally do not apply to encrypted data whose key was kept safe, so Polar may owe no notices, and the costs that grow with each affected person fall away.

Breach costs fall into direct, regulatory and legal, operational, reputational, and insurance categories, and encryption changes several of them. Most state laws exempt encrypted personal information from notification when the key was not also compromised, and HIPAA and the GDPR have similar rules. With the key kept elsewhere, the second laptop's data is unreadable to the thief, so Polar likely avoids notifying 20,000 customers, paying for credit monitoring, and staffing a call center, and with them much of the regulatory and reputational fallout. It still investigates, documents the loss, replaces the laptop, and secures its accounts.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00552">

Kingfisher Industries, which is subject to the GDPR, had worldwide annual turnover of €300 million in its preceding financial year, €100 million of it from customers in the European Union. What is the most that a supervisory authority can fine Kingfisher at the GDPR's highest level?

- €4 million
  > This takes 4% of Kingfisher's EU turnover. The percentage applies to worldwide annual turnover.
- €12 million
  > This is 4% of worldwide turnover, but the maximum is that amount or €20 million, whichever is higher.
- [o] €20 million
  > The maximum is the higher of €20 million and 4% of worldwide annual turnover. 4% of €300 million is €12 million, so the €20 million figure applies.
- €32 million
  > This adds the two figures together. The GDPR uses whichever of them is higher, not their sum.

At its highest level, the GDPR allows fines of up to €20 million or 4% of the undertaking's worldwide annual turnover for the preceding financial year, whichever is higher. Kingfisher's 4% figure is €300 million × 4% = €12 million, which is lower than €20 million, so the most it can be fined is €20 million. Only a company with worldwide turnover above €500 million faces a maximum above €20 million. Fines are one of the regulatory and legal costs of a breach, alongside lawsuits, settlements, and mandated audits.

```drawing
id: FIG-ISC-00384
# The fixed amount is higher, so it sets the limit
text: Bars to compare. 4% of worldwide turnover of €300 million: €12 million. The fixed amount: €20 million.
stack max=20 4% of worldwide turnover of €300 million
- gray 12 €12 million
stack max=20 The fixed amount
- green 20 __€20 million__
```

</MultipleChoice>

### Putting a Number on Breach Risk {/* #putting-a-number-on-breach-risk */}

The costs above describe what one breach does. To decide how much to spend preventing breaches, organizations also estimate what breaches can be expected to cost each year, using three measures from quantitative risk analysis:

| Measure | Meaning | Calculation |
|---|---|---|
| **Single loss expectancy (SLE)** | The expected loss from one occurrence | Asset value × exposure factor (the share of the asset's value one occurrence would destroy) |
| **Annualized rate of occurrence (ARO)** | How many times a year the event is expected | Once every five years is an ARO of 0.2 |
| **Annualized loss expectancy (ALE)** | The expected loss per year | SLE × ARO |

A control is worth its cost when it lowers the ALE by more than it costs each year:

$$\text{Value of a control} = \text{ALE before} - \text{ALE after} - \text{Annual cost of the control}$$

<Picture name="breach-odds" />

**Example:** **Bear Co.** values its customer database at \$4,000,000 and estimates that a breach would cost 50% of that value, so the SLE is \$2,000,000. It expects a breach once every 10 years, an ARO of 0.1, so the ALE is \$200,000. Encrypting the database and adding endpoint DLP would cost \$50,000 a year and cut the expected rate to once every 25 years (an ARO of 0.04), for an ALE of \$80,000. The controls are worth \$200,000 - \$80,000 - \$50,000 = \$70,000 a year, so Bear should adopt them.

The control that removes the most risk is not always the one worth the most. Suppose a stronger package would cut breaches to once every 50 years (an ARO of 0.02) but cost \$150,000 a year. Its ALE is only \$40,000, and yet it is worth just \$200,000 - \$40,000 - \$150,000 = \$10,000 a year, against \$70,000 for the cheaper controls.

A control can also lower the SLE rather than the ARO, as encryption does when it makes the stolen records unreadable and removes the notification costs. If encryption alone left Bear with breaches as often as before, but cut the loss from each one from 50% of the database's value to 10%, the SLE would fall to \$400,000 and the ALE to \$400,000 × 0.1 = \$40,000.

The inputs are estimates, often rough ones. The method's value is that it states the cost of a control and the risk it removes in the same units.

```drawing
id: FIG-ISC-00116
# Bear's controls are worth $70,000 a year
text: The loss Bear Co. expects each year from a breach of its customer database. Without the controls, it is $200,000. With them, Bear still expects to lose $80,000 and pays $50,000 for the controls, so $70,000 a year is saved.
stack max=200000 Without the controls
- gray 200000 $200,000 ;; Expected loss a year
stack max=200000 With the controls
- gray 80000 $80,000 ;; Expected loss a year
- dark 50000 $50,000 ;; Cost of the controls
- green 70000 $70,000 ;; Saved
```

<MultipleChoice id="MCQ-ISC-00553">

Kingfisher Industries values its payment records database at \$6,000,000. It estimates that a breach of the database would destroy 30% of that value, and it expects such a breach once every four years. Kingfisher's cyber insurance policy has a \$5,000,000 limit. What is Kingfisher's annualized loss expectancy for a breach of the database?

- [o] \$450,000
  > The SLE is \$6,000,000 × 30% = \$1,800,000, and once every four years is an ARO of 0.25, so the ALE is \$1,800,000 × 0.25 = \$450,000.
- \$1,500,000
  > This multiplies the database's full value by the ARO, skipping the exposure factor. A breach is expected to destroy only 30% of the value.
- \$1,800,000
  > This is the single loss expectancy, the loss from one breach. The annualized figure multiplies it by the ARO of 0.25.
- \$7,200,000
  > This multiplies the SLE by 4, treating once every four years as four times a year. The ARO is 1 ÷ 4 = 0.25.

Annualized loss expectancy is the single loss expectancy times the annualized rate of occurrence. The SLE is the asset value times the exposure factor: \$6,000,000 × 30% = \$1,800,000. A breach once every four years is an ARO of 0.25. The ALE is \$1,800,000 × 0.25 = \$450,000. The insurance limit is not part of the calculation, which measures the loss Kingfisher can expect, not what an insurer might repay.

```drawing
id: FIG-ISC-00385
# One breach, spread over the four years between breaches
text: Bars to compare. The database: $6,000,000: $1,800,000 (lost in one breach) and $4,200,000 (not lost). One breach every four years: $1,800,000: $450,000 (Year 1), $450,000 (Year 2), $450,000 (Year 3) and $450,000 (Year 4).
stack max=6000000 The database: $6,000,000
- dark 1800000 $1,800,000 ;; Lost in one breach
- gray 4200000 $4,200,000 ;; Not lost
stack max=1800000 One breach every four years: $1,800,000
- green 450000 $450,000 ;; Year 1
- gray 450000 $450,000 ;; Year 2
- gray 450000 $450,000 ;; Year 3
- gray 450000 $450,000 ;; Year 4
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00554">

Polar Inc. estimates that a breach of its customer database would cost \$800,000, and it expects one breach every four years. A program of database encryption and endpoint DLP would cost \$90,000 a year and would cut the expected rate of breaches by 80%. The database holds records for 40,000 customers. Measured with annualized loss expectancy, what is the program's annual value to Polar?

- (\$50,000)
  > This reads "cut the rate by 80%" as cutting it to 80% of today's rate, which leaves an ALE of \$160,000. The program cuts the rate by 80%, to 20% of today's.
- [o] \$70,000
  > The ALE falls from \$200,000 to \$40,000, a reduction of \$160,000, and the program costs \$90,000 a year, so its value is \$70,000.
- \$110,000
  > This subtracts the program's cost from the ALE before the program, as if the program removed all risk. An ALE of \$40,000 remains.
- \$160,000
  > This is the reduction in ALE before the program's \$90,000 annual cost, which must be deducted to find its value.

A control's value is the ALE before it, less the ALE after it, less its annual cost. Before the program, the ALE is \$800,000 × 0.25 = \$200,000. Cutting the rate of breaches by 80% leaves an ARO of 0.25 × 20% = 0.05, so the ALE after is \$800,000 × 0.05 = \$40,000. The program's value is \$200,000 - \$40,000 - \$90,000 = \$70,000 a year, so it is worth adopting. The number of customer records is already reflected in the \$800,000 estimate.

```drawing
id: FIG-ISC-00386
# What is left after the remaining loss and the cost
text: A running total: Expected loss before, $200,000; expected loss after, minus $40,000; cost of the program, minus $90,000; value a year, $70,000. $800,000 a breach: 0.25 breaches a year before, and 0.05 after.
bridge h=360 $
- (start) Expected loss // before | 200000
- Expected loss // after | -40000
- Cost of // the program | -90000
- (total) Value // a year | 70000
small $800,000 a breach: 0.25 breaches a year before, and 0.05 after.
[phone]
table | Amount
- Expected loss before | $200,000
- Expected loss after | (40,000)
- Cost of the program | (90,000)
- (total) Value a year | $70,000
small $800,000 a breach: 0.25 breaches a year before, and 0.05 after.
```

</MultipleChoice>

---

## Controls Over Confidential and Personal Data {/* #controls-over-confidential-and-personal-data */}

The blueprint asks you to determine controls and data management practices to securely **collect, process, store, transmit, and delete** confidential data or data subject to privacy rules. Those five verbs map onto the data life cycle described in the [Data Management](../data-management/data-management.md) chapter:

| Activity | Key Controls |
|---|---|
| **Collect** | Notice and consent where required, collecting only the data needed, input validation, classifying data when it enters the system |
| **Process** | Role-based access and least privilege, audit logging, data quality checks |
| **Store** | Encryption, access control lists, classification labels, encrypted backups, retention schedules |
| **Transmit** | TLS, VPNs, encrypted email, secure file transfer |
| **Delete** | Secure deletion or destruction at the end of the retention period, with documentation |

Controls start with **data classification**, because the organization cannot protect data appropriately until it knows how sensitive the data is. A common four-level scheme:

| Level | Harm If Disclosed | Example |
|---|---|---|
| **Public** | None | Marketing materials |
| **Internal** | Minor | Internal memos |
| **Confidential** | Significant | Unreleased financial statements |
| **Restricted** | Severe | Personal data, health information, trade secrets |

<Picture name="retention-shelf-cleanout" />

A **retention schedule** sets how long each class of data is kept: long enough to meet legal, regulatory, contractual, and business needs, and no longer. Data kept past its purpose adds cost and risk without adding value, since every extra record is one more that can be breached. Privacy rules make the point directly: the GDPR's storage limitation principle and privacy criterion P4 both require personal information to be kept only as long as needed, and the confidentiality criteria expect confidential information to be protected from erasure during its retention period (C1.1) and destroyed when that period ends (C1.2).

Deletion deserves care, because ordinary deletion usually leaves the data recoverable. NIST's guidance on media sanitization (SP 800-88, revised in 2025) describes three levels: **clear** (overwriting data so ordinary tools cannot recover it), **purge** (techniques such as cryptographic erase or degaussing that defeat even laboratory recovery), and **destroy** (shredding, disintegrating, or incinerating the media). **Crypto-shredding**, destroying the encryption keys for data that was always stored encrypted, makes the data unreadable without touching the media. **Degaussing** erases magnetic media with a strong magnetic field; it does nothing to solid-state drives or flash memory, which store data electronically. Overwriting is also unreliable on solid-state drives, which spread data across spare memory blocks that ordinary overwriting cannot reach. Crypto-shredding is often the only practical method in the cloud, where the customer cannot reach the provider's drives and copies of its data may sit in replicas and backups; it works only if the data was encrypted from the start and the keys were kept apart from it. Whatever the method, the organization should document the destruction.

**Example:** **Snow Cub Ski Rental** replaces a server and says that all of its old disks were shredded. Its list of the disks taken out, by serial number, has 12, and the shredding company's certificates of destruction cover 11. Comparing the two finds a disk that nobody can account for, which the question "Do you shred your old disks?" would not have found.

<RealExample logos="morgan-stanley" title="Old hard drives on an auction site">

In 2022, Morgan Stanley Smith Barney agreed to pay a \$35 million penalty to settle an SEC case about the personal information of about 15 million customers. The SEC's order, as its [press release](https://www.sec.gov/newsroom/press-releases/2022-168) describes it, found that the firm had hired a moving and storage company, with no experience or expertise in destroying data, to retire thousands of hard drives and servers. The mover sold devices to a third party, and some of them were resold on an internet auction site with customers' data still on them. The firm got some of the devices back, but not most of them. It consented to the order without admitting or denying the findings.

</RealExample>

<MultipleChoice id="MCQ-ISC-00555">

Polar Inc. must make a former client's data unrecoverable. Its cloud database encrypts everything it stores under keys that Polar alone controls. The provider's solid-state drives, which Polar cannot physically reach, also hold other customers' data, and the provider's backups hold copies. Which of the following methods should Polar use?

- Clearing by overwriting the data
  > Overwriting through the database reaches only the copy the database shows. It cannot reach the backups or the spare blocks of the solid-state drives, and clearing protects only against ordinary recovery tools.
- [o] Crypto-shredding
  > Destroying the keys makes every encrypted copy of the data unreadable, on the drives and in the backups alike, without touching the media.
- Degaussing
  > Degaussing erases magnetic media and does nothing to solid-state drives. Polar cannot reach the provider's drives in any case.
- Physical destruction of the drives
  > Destruction would work for media Polar owns, but Polar cannot reach the provider's drives, and destroying them would also destroy other customers' data.

NIST's media sanitization guidance describes clearing, purging, and destroying media. Crypto-shredding, a form of cryptographic erase, makes data unreadable by destroying the keys rather than the media, so it reaches every copy wherever it is stored. It is the practical choice here because the data was always encrypted, Polar alone holds the keys, and the media are out of Polar's reach. Polar should document the destruction of the keys.

```drawing
id: FIG-ISC-00387
# One key destroyed, and every copy goes dark
text: Destroy the keys: Only Polar holds them: The data on the provider's drives: Unreadable; The copies in its backups: Unreadable; Other customers' data: Not touched.
tree
- __Destroy the keys__ ;; Only Polar holds them
  - The data on the provider's drives ;; Unreadable
  - The copies in its backups ;; Unreadable
  - Other customers' data ;; Not touched
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00556">

Bear Co. is designing controls over how it collects, processes, stores, transmits, and deletes confidential and personal data. Its systems hold customer records, employee files, marketing materials, and unreleased financial statements, and Bear has not yet decided how sensitive each kind of data is. Which of the following steps should Bear take first?

- Encrypt all stored data and every backup with AES
  > Encryption is one control for stored data. Until Bear knows how sensitive each kind of data is, it cannot tell what else each needs, such as who may see it and how long to keep it.
- Write DLP rules for each kind of data it holds
  > DLP rules must track the classification scheme, because a tool protects only the kinds of data it is set to recognize. Written first, they leave gaps.
- Set a retention period for each type of record
  > A retention schedule sets how long each class of data is kept, so the classes must exist before the schedule can be written.
- [o] Classify each kind of data by its sensitivity
  > Controls start with classification. Bear cannot protect data appropriately until it knows how sensitive it is, and each later control is set by class.

Data classification comes first because every other control depends on it. A four-level scheme ranks data by the harm disclosure would cause: marketing materials are public, unreleased financial statements confidential, and customer and employee personal data restricted. Once each kind of data has a level, Bear can set controls for each activity by class: notice and consent at collection, least privilege at processing, encryption and retention periods at storage, TLS in transit, and secure deletion at the end of the retention period. DLP rules are then written for the classes that must not leave.

</MultipleChoice>

### Legal Holds {/* #legal-holds */}

<Picture name="courthouse" />

A retention schedule says when data must be destroyed, but one thing overrides it: a **legal hold**, also called a litigation hold. When an entity is sued, or reasonably expects to be, or faces a government investigation, it must preserve the records that may be relevant, even if its schedule calls for destroying them. Destroying them anyway is **spoliation** of evidence, which can bring court sanctions and badly damage the entity's case.

Legal counsel issues the hold, describing the matter, the records it covers, and the people who hold them. IT then exempts those records from automated deletion, and the hold is logged in a register. When the matter ends, counsel releases the hold, and the records go back on the normal schedule and are disposed of. A hold covers only the records relevant to the matter, not everything the entity keeps; holding everything would defeat the schedule and add the risks that come with keeping data too long. Privacy law allows for holds: the GDPR's right to erasure does not apply to data needed to establish, exercise, or defend legal claims. In a SOC 2® examination, records kept under an approved hold that the disposal control provides for are not a C1.2 deviation.

**Example:** **Bear Co.**'s schedule calls for deleting client files 90 days after an engagement ends. When a former client sues Bear, its general counsel places a hold on that client's files. The deletion job skips them, and every other client's files are deleted on schedule.

```drawing
id: FIG-ISC-00117
# A legal hold keeps one client's files, not all
text: What happens to Bear Co.'s client files after an engagement ends. Every other client's files are kept for 90 days and then deleted. The files of the client who sued pass the 90 days and stay under a legal hold until counsel releases it.
stack max=100 Every other client's files
- gray 40 90 days ;; Then deleted, on schedule
stack max=100 Files of the client who sued
- gray 40 90 days ;; The deletion job skips them
- green 60 Legal hold ;; Kept until counsel releases it
```

<MultipleChoice id="MCQ-ISC-00557">

Polar Inc.'s retention schedule calls for deleting clients' files 90 days after their engagements end. That date has passed for Grizzly Inc., which has threatened to sue Polar, and for 40 other clients. Polar's general counsel has placed a legal hold on Grizzly's files. What should the next deletion job do?

- [o] Skip Grizzly's files and delete the other 40 clients' files
  > The hold covers only the records relevant to the threatened suit. Grizzly's files are preserved until counsel releases the hold, and the other clients' files are deleted on schedule.
- Skip all 41 clients' files until the Grizzly matter ends
  > A hold covers only the records relevant to the matter. Keeping the other 40 clients' files past their retention period breaks the schedule and adds risk for no legal reason.
- Delete all 41 clients' files, as the retention schedule requires
  > A legal hold overrides the schedule. Deleting Grizzly's files while the hold is in place is spoliation of evidence and can bring court sanctions.
- Delete Grizzly's files after keeping an anonymized copy of them
  > Anonymizing strips out the details the hold exists to preserve, so it destroys the evidence as surely as deletion does.

A legal hold suspends the retention schedule for records relevant to a lawsuit or investigation that is pending or reasonably expected. Grizzly has threatened to sue, so its files must be kept until counsel releases the hold, even though they are past their 90 days. The hold does not reach the other 40 clients, whose files should be deleted as the schedule and criterion C1.2 require. The deletion job should exclude the files listed in Polar's legal hold register and run as usual for everything else.

```drawing
id: FIG-ISC-00388
# The hold stops one client's files from being deleted
text: Questions in order. Are the files past their 90 days? If no: Keep them. Are they free of a legal hold? If no: Keep Grizzly's files. At the end: Delete the other 40 clients' files.
fork
- Are the files past their 90 days? | No > Keep them
- Are they free of a legal hold? | No > __Keep Grizzly's files__
- (end) Delete the other 40 clients' files
```

</MultipleChoice>

---

## SOC 2® Confidentiality and Privacy Criteria {/* #soc-2-confidentiality-and-privacy-criteria */}

<Picture name="privacy-curtain" />

In a SOC 2® engagement that includes these categories, the service auditor evaluates the service organization's controls against additional criteria, on top of the common criteria. The controls over classification, retention, and disposal described above are the ones the auditor maps to them.

As in every SOC 2® category, a finding is either a **design deficiency** (**Bear Co.** has no requirement at all to encrypt confidential client data at rest) or an **operating deviation** (Bear Co. requires encryption, but an administrator turned it off for three months during a system migration). [Evaluating SOC 2® Controls](../soc-engagements/evaluating-soc-2-controls.md) explains the distinction and how a finding reaches the report, and the [confidentiality and privacy case](../soc-engagements/soc-2-control-cases.md#case-4-confidentiality-and-privacy) in SOC 2® Control Cases tests the deletion of customer data under C1.2 and P4.3.

### Confidentiality (C1) {/* #confidentiality-c1 */}

| Criterion | Focus |
|---|---|
| **C1.1** | The entity identifies and maintains confidential information to meet its confidentiality objectives, including setting how long it is retained and protecting it until then |
| **C1.2** | The entity disposes of confidential information to meet its confidentiality objectives, once its retention period ends |

<MultipleChoice id="MCQ-ISC-00558">

Bear Co. sets retention periods for confidential client data and protects the data throughout them, but it has no procedure to dispose of the data afterward, so old files remain on its servers. Which SOC 2® confidentiality criterion does this finding relate to, and how should it be classified, respectively?

- C1.1; design deficiency
  > C1.1 covers identifying and maintaining confidential information, including setting its retention period and protecting it until then, which Bear does. The gap is disposal, which is C1.2.
- C1.1; operating deviation
  > Bear's retention periods and protection work, so C1.1 is not the problem. And no disposal control failed to operate; none exists.
- [o] C1.2; design deficiency
  > C1.2 covers disposing of confidential information once its retention period ends. Bear has no procedure for it, so a needed control is missing, which is a design deficiency.
- C1.2; operating deviation
  > The criterion is right, but an operating deviation is a suitably designed control that was not performed as designed. Here there is no disposal control to perform.

The confidentiality category has two criteria: C1.1, identifying and maintaining confidential information, including its retention period and protection, and C1.2, disposing of it to meet the entity's objectives. Old client files that were never disposed of relate to C1.2. Because Bear has no disposal procedure at all, the finding is a design deficiency; had Bear's procedure existed but been skipped, it would be an operating deviation.

</MultipleChoice>

### Privacy (P1-P8) {/* #privacy-p1-p8 */}

| Criteria | Topic | Focus |
|---|---|---|
| **P1** | Notice | The entity tells people about its privacy practices |
| **P2** | Choice and consent | The entity offers choices and obtains consent where required |
| **P3** | Collection | Personal information is collected only for the purposes identified |
| **P4** | Use, retention, and disposal | Personal information is used only for the stated purposes, kept only as long as needed, and disposed of securely |
| **P5** | Access | People can see and correct their personal information |
| **P6** | Disclosure and notification | Personal information is disclosed to third parties only as permitted, and breaches are reported to the people affected |
| **P7** | Quality | Personal information is kept accurate, complete, and relevant |
| **P8** | Monitoring and enforcement | The entity monitors compliance and handles privacy inquiries and complaints |

P4 follows personal information to the end of its life in three criteria: P4.1 limits its use to the purposes identified, P4.2 is about keeping it no longer than those purposes need, and P4.3 is about disposing of it securely. So a finding about customer data that outlived its deletion date belongs to P4.3 for the personal information in it and to C1.2 for the confidential information.

<MultipleChoice id="MCQ-ISC-00559">

After an intrusion exposed 8,000 customers' records, Polar Inc. notified its regulator on time but never told the customers, although it had committed to do so within 30 days. Its privacy notice clearly describes how it collects and uses personal information. To which group of SOC 2® privacy criteria does this finding relate?

- Notice (P1)
  > P1 covers the privacy notice, which tells people about the entity's privacy practices. Polar's notice is adequate; what is missing is a breach notification, which is a different thing.
- Use, retention, and disposal (P4)
  > P4 covers using personal information only for the stated purposes, keeping it only as long as needed, and disposing of it securely. Nothing here shows misuse or over-retention.
- [o] Disclosure and notification (P6)
  > P6 includes notifying affected people of breaches as the entity has committed to do. Polar told the regulator but not the 8,000 customers.
- Monitoring and enforcement (P8)
  > P8 covers monitoring compliance and handling privacy inquiries and complaints. The finding is about a notice that was never sent, which falls under P6.

The privacy criteria follow personal information through its life. P1 deals with the privacy notice, the statement of the entity's practices, while P6 deals with disclosing personal information to third parties and notifying people when it is breached. The two words are easy to confuse. Polar's privacy notice was fine, but Polar broke its commitment to tell affected customers about the breach, so the finding relates to P6.

</MultipleChoice>

#### One Member From P1 to P8 {/* #one-member-from-p1-to-p8 */}

The eight groups come in the order in which a company meets a person's details, so the easiest way to learn them, and to test them, is to follow one person.

**Example:** Nora joins **Polar Fitness**, a gym, in February. An auditor follows her details through it:

- **Notice (P1).** The sign-up form says what the gym collects and why, before she hands anything over.
- **Choice and consent (P2).** The box for offers starts empty, and she leaves it empty. The gym's record shows her "no," with the date and the time.
- **Collection (P3).** The form asks for her employer, and nobody knows why. The gym should not collect it: a finding.
- **Use, retention, and disposal (P4).** In March she gets a text about a sale. Every night the gym copies its member list to the company that sends its texts, and the copy leaves out the column with the members' choices: a finding, and it affects every member who said no. A former member's record, past the gym's limit of 12 months, is gone from the member list, but a trainer still has the name and phone number in a folder of exercise plans: a second finding. Another former member is suing the gym, and the lawyers have told it in writing to keep everything. That **legal hold** overrides the 12 months, so keeping that record is not a finding.
- **Access (P5).** In April she asks what the gym holds about her and corrects her phone number. The gym confirms that it is her, searches every system, and answers in 19 days.
- **Disclosure and notification (P6).** The gym pays six companies that receive members' details, and five have signed a contract that protects them. The auditor starts from the payments, because the folder of contracts cannot show the one that is missing.
- **Quality (P7).** Her new number is right on the member list, in billing, and at the texting company.
- **Monitoring and enforcement (P8).** She had complained about the text in March. The gym apologized and took her off the list by hand, but nobody asked how it had happened, so the others who said no would get the next one: a finding.

```drawing
id: FIG-ISC-00811
# Nora's "no" never reached the company that texts
text: The path of a choice at Polar Fitness. The member list says no to offers. The copy made every night has names and phone numbers, and no column for the choice. So the texting company sends offers to everybody.
slide: isc/10.10/text
svg h=436
<picture name="customer-cards" x="220" y="200" width="200" height="200" /><picture name="broken-bridge" x="840" y="200" width="200" height="200" /><picture name="phone-return" x="1460" y="200" width="200" height="200" />
<trail y="268" stops="220, 840, 1460" />
<text x="220" y="358" text-anchor="middle" font-weight="500">The member list</text><text x="220" y="410" text-anchor="middle">Offers: no</text>
<text x="840" y="358" text-anchor="middle" font-weight="500">The nightly copy</text><text x="840" y="410" text-anchor="middle" hl="now=yellow">No column for "no"</text>
<text x="1460" y="358" text-anchor="middle" font-weight="500">The texting company</text><text x="1460" y="410" text-anchor="middle">Sends to everybody</text>
[phone]
timeline 0..2
- 0 The member list ;; Offers: no
- 1 The nightly copy ;; __=yellow No column for "no"__
- 2 The texting company ;; Sends to everybody
```

Nora's details were locked away the whole time, and no one broke in. The gym used them in a way that she had refused, which is why strong security does not by itself protect privacy. And the first screen looked fine: the choice was lost two systems later, so follow a choice to the last system that uses it.

---

## Walkthroughs of Confidentiality and Privacy Procedures {/* #walkthroughs-of-confidentiality-and-privacy-procedures */}

<Picture name="policy-and-practice-side-by-side" />

The blueprint asks you to walk through an organization's procedures relevant to confidentiality and privacy and compare what you observe with the documented policy. The method is the same as for security walkthroughs (see [Security Testing](../security/security-testing.md)): select a procedure, read the policy, trace an instance through the process, ask the people involved, and compare. For confidentiality and privacy, good procedures to choose include how personal data is collected and consent recorded, how access to confidential data is granted and removed, how data is disposed of, and how breaches are escalated and reported.

| Area | What to Look For |
|---|---|
| **IT risk management** | Risk assessments that include confidentiality and privacy risks |
| **Human resources** | Confidentiality agreements signed at hiring; access to confidential data removed promptly at termination |
| **Training and education** | Privacy and data handling training delivered as often as the policy requires |
| **Incident response** | Breach notification procedures that meet regulatory deadlines |
| **Vendor management** | Contracts with confidentiality and data protection terms for vendors that handle the data |

**Example:** **Illini Entertainment**'s policy requires access to customer personal data to be removed within 24 hours of an employee's termination. In a walkthrough, the auditor finds that two terminated employees kept access for 15 days. The policy is suitably designed but was not followed, so this is an **operating deviation**.

Two questions sort a finding. If everybody follows the procedure, does it keep the promise that the policy makes? If not, the finding is a design deficiency. If so, did they follow it? If not, it is an operating deviation. A nightly job that leaves customers' marketing choices out of the list it sends to a vendor runs exactly as built, every night, and still breaks the promise, so it is a matter of design. One vendor without the contract that the policy requires of every vendor is a matter of operation.

A walkthrough has a limit, too. Following one case shows that a procedure exists and makes sense. It does not show that the procedure worked all year, which takes a test of many cases from across the period.

<MultipleChoice id="MCQ-ISC-00560">

Kingfisher Industries' policy requires annual privacy training for every employee with access to customer personal data. The training system assigns the course only to customer service staff, all 140 of whom completed it, and not to 35 finance and IT employees with access. How should an auditor classify this finding?

- [o] A design deficiency, as the procedure misses staff the policy covers
  > The training procedure, as built, never reaches the finance and IT staff who have access, so it cannot meet the policy even when it runs perfectly.
- An operating deviation, as 35 employees with access went untrained
  > A deviation is a suitably designed procedure that was not followed. Here the procedure was followed exactly; it was never designed to include these employees.
- No finding, since every employee assigned the course completed it
  > Completion by everyone assigned shows that the procedure ran as built. The policy covers everyone with access, so the assignment rule itself falls short.
- No finding, since finance and IT staff do not deal with customers directly
  > The policy turns on access to customer personal data, not on dealing with customers. Finance and IT staff with access are covered.

A walkthrough compares the observed procedure with the documented requirement. Kingfisher's policy covers every employee with access to customer personal data, but its training system assigns the course by department, so 35 employees with access are left out by design. The finding is a design deficiency, not an operating deviation, because the procedure did exactly what it was built to do. Kingfisher should assign training from its access lists rather than by department, and then train the 35 employees.

</MultipleChoice>

### Walking Through a Data Subject Request {/* #walking-through-a-data-subject-request */}

<Picture name="show-me-my-data" />

Requests from people to see, correct, or erase their personal data make a good privacy procedure to walk through, because the requirements are specific and each step leaves a record. Privacy criterion P5 covers access and correction, and the GDPR sets out these rights, and how a controller must handle them, in Articles 12 to 22:

- **Timing.** The controller acts on a request without undue delay and within one month of receiving it. It may extend that by two further months when requests are complex or numerous, but it must tell the person of the extension, and the reasons, within the first month.
- **Identity.** If the controller has reasonable doubts about who is asking, it may ask for information to confirm the requester's identity. Sending one person's data to someone posing as that person would itself be a breach.
- **Recipients.** When it corrects or erases data, the controller tells each recipient to whom it disclosed the data, such as a vendor that mails its catalogs, unless that proves impossible or involves disproportionate effort (Article 19).

A walkthrough traces one request from start to finish and compares each step with the policy and these rules: when the request arrived and was logged, how the requester's identity was confirmed, which systems and vendors were searched or updated, when the reply went out, and how the request was closed.

<Picture name="erase-one-customer" />

**Example:** **Kingfisher Industries**, which is subject to the GDPR, receives an erasure request on March 3. The walkthrough shows the request logged that day, the requester's identity confirmed through her account, her data deleted from the customer database and the email platform, the catalog vendor told to delete her address, and a reply sent on March 24, within the one-month limit.

The auditor then picks a second request. Jonas, another customer, asked to be deleted as well, and Kingfisher says that his request was "logged on March 10 and answered within a month." Each step is compared with the procedure:

| Step | What the File Shows | Result |
|---|---|---|
| Log it the day it arrives | He emailed the help desk on March 5, and it was logged on March 10 | Not done: the month runs from March 5 |
| Confirm who is asking | He gave his name and address | Not done: anyone who has seen his mail knows both |
| Delete from every system | Deleted from both systems on March 18 | Done |
| Tell the recipients | Nothing in the file | Not done: the catalog vendor still has his address |
| Reply within one month | April 8 | Not done: the reply was due by April 5 |

```drawing
id: FIG-ISC-00797
# The month starts when the email arrives
text: A timeline of Jonas's request. His email reached the help desk on March 5, and Kingfisher logged it on March 10. The month runs from March 5, so the reply was due by April 5. It went out on April 8, three days late.
slide: isc/10.5/jonas/2
timeline 0..40 pad=150 h=440
- 2 March 5 ;; It arrived
- 7 ^ March 10 ;; It was logged
- 33 April 5 ;; Reply due
- 36 ^ April 8 ;; __=yellow 3 days late__
- span green 2..33 One month
```

Kingfisher's procedure has the right steps, and its people did not follow them, so these are **operating deviations**, and training is part of the answer. If the procedure had never said to tell the vendor, everybody could follow it and the vendor would still never be told. That would be a **design deficiency**, and only a change to the procedure would fix it. The log itself needs a check too, since it holds only the requests that someone logged: trace a sample from the help desk's mailbox into the log to find any that were missed.

The right to erasure also has limits. A controller may keep what it needs for a legal claim or to meet another law, such as the invoices that a tax law makes it keep. It may not keep the rest for that reason. If Kingfisher were suing a customer over an unpaid bill, it could keep the bill and the letters about it, and would still have to take her name off the catalog list. It would also reply within the month, saying what it kept and why, and that she may complain to a supervisory authority.

<MultipleChoice id="MCQ-ISC-00561">

Illini Entertainment is a controller subject to the GDPR, and its policy adopts the GDPR's rules for requests from data subjects. In a walkthrough, an auditor traces a request to erase a customer's data, which she was entitled to have erased. The file shows these steps:

| Date | Step |
|---|---|
| April 2 | Request received by email from the address on her account, and logged |
| April 3 | Identity confirmed with a code sent to that address |
| April 15 | Her records deleted from Illini's ticketing and customer databases |
| April 20 | Reply sent telling her the erasure is complete |

The marketing vendor that holds her email address to send Illini's newsletters was not told of the erasure. Which part of Illini's handling departs from the GDPR's requirements?

- Confirming her identity before acting on the request
  > A controller with reasonable doubts about a requester's identity may ask for information to confirm it. A code sent to the address on file is a proportionate check that keeps her data from an impostor.
- Deleting her records 13 days after her request arrived
  > The GDPR requires action without undue delay and within one month. Deleting the records 13 days after the request is within that period.
- Sending the reply 18 days after the request arrived
  > The reply went out well within the one-month limit and told her what action was taken, as the GDPR requires.
- [o] Leaving the marketing vendor uninformed of the erasure
  > A controller that erases data must tell each recipient to whom the data was disclosed, unless that is impossible or involves disproportionate effort. Nothing suggests either here, and the vendor still holds her address.

A walkthrough compares each observed step with the requirement. Illini logged the request at once, confirmed the requester's identity in a reasonable way, deleted her records, and replied within one month of receipt, all as Article 12 requires. But Article 19 also requires a controller that erases data to tell each recipient to whom it disclosed the data, unless that proves impossible or involves disproportionate effort. The newsletter vendor still holds her email address, so the erasure is incomplete. Illini should notify the vendor, and its procedure should list the recipients to be told of each erasure.

```drawing
id: FIG-ISC-00389
# Illini passes every test but the last
text: Questions in order. Was her identity confirmed? If no: Article 12. Did she get a reply within one month? If no: Article 12. Was her data erased at Illini? If no: Article 17. Were the recipients of her data told? If no: The vendor was not: Article 19. At the end: A complete erasure.
fork
- Was her identity confirmed? | No > Article 12
- Did she get a reply within one month? | No > Article 12
- Was her data erased at Illini? | No > Article 17
- Were the recipients of her data told? | No > __The vendor was not: Article 19__
- (end) A complete erasure
```

</MultipleChoice>

---

## Summary {/* #summary */}

| Topic | Key Takeaway |
|---|---|
| Encryption | Symmetric is fast for bulk data; asymmetric solves key exchange and enables signatures; hashing checks integrity |
| Confidentiality vs. privacy | Confidentiality protects sensitive information; privacy governs personal information and individuals' rights |
| Protecting data in applications | Masking, scrambling, tokenization, encryption, pseudonymization, and anonymization; never test with real sensitive data |
| DLP | Inspects content and context on networks, endpoints, and cloud services; only as good as its rules |
| Breach costs | Direct, regulatory, operational, reputational, and insurance costs; encryption with a safely kept key can remove notification costs |
| Data handling controls | Classify first, then control collection, processing, storage, transmission, and deletion |
| SOC 2® criteria | Confidentiality C1.1-C1.2; privacy P1-P8 |
| Walkthroughs | Compare observed procedures with documented policies |

---

## Practice Questions {/* #practice-questions */}

1. {/* #PRB-ISC-00062 */} **Bear Co.** stores customer payment data in a cloud database encrypted with AES-256 and sends it to its payment processor over TLS 1.3. A new developer proposes adding MD5 hashes to check that files are not altered in transfer. Should the security team approve?

2. {/* #PRB-ISC-00063 */} In a SOC 2® engagement at **Polar Inc.**, the auditor tests confidentiality controls. Polar Inc.'s retention policy requires client files to be securely deleted 90 days after an engagement ends, and a scheduled deletion procedure exists. The auditor finds client files from engagements that ended eight months ago still on the file server. Is this a design deficiency or an operating deviation?

3. {/* #PRB-ISC-00064 */} **Illini Security** installs a DLP tool with rules that block outbound email containing credit card numbers, but it creates no rules for Social Security numbers, health records, or source code. Six months later an employee emails 1,000 patient health records to an outside address and no alert fires. What went wrong, and what should the team have done?

:::tip[Answers]

1. **No.** MD5 is broken: attackers can create two different files with the same MD5 hash, so it cannot be trusted to show that a file is unchanged. Any integrity check should use **SHA-256** or stronger. TLS already protects the integrity of data in transit, so an additional check is useful mainly for files at rest or end-to-end verification, and it must use a current algorithm.

2. An **operating deviation**. The control (a 90-day retention rule with a scheduled deletion procedure) is suitably designed; it was not performed. The auditor would report a deviation and evaluate its effect on criterion C1.2, which covers disposal of confidential information.

3. The DLP **rules were incomplete**: the tool can block only the kinds of data it is set to recognize. Illini Security should have classified all of its sensitive data (card data, personal data, health information, intellectual property) first, written DLP rules for each class, and tested that each rule actually detects its data type.

:::

---

## Review Questions {/* #review-questions */}

These questions review the whole chapter. Some combine rules from more than one section.

<MultipleChoice id="MCQ-ISC-00562">

Every night, Bear Co. sends Polar Inc. a 40-gigabyte file of transaction data over the internet. Each company has its own public and private key pair, and each has the other's public key. Bear wants the file encrypted quickly and readable only by Polar. Which of the following approaches should Bear use?

- Encrypt the whole file with RSA under Polar's public key each night
  > Only Polar could read the file, but asymmetric encryption is slow and computationally heavy, which makes it a poor fit for 40 gigabytes a night.
- [o] Encrypt it with AES, and send the AES key under Polar's public key
  > The fast symmetric algorithm handles the bulk data, and encrypting its key with Polar's public key means only Polar's private key can unlock it. This is how real systems combine the two.
- Encrypt it with an AES key that Bear sends Polar by email every month
  > AES is fast enough, but sending the secret key by ordinary email exposes it. That is the key distribution problem asymmetric encryption solves.
- Hash it with SHA-256, and send the hash along with the file
  > A hash lets Polar check that the file was not changed, but it does not hide the file's contents from anyone who intercepts it.

Symmetric encryption is fast but needs a safe way to share its key; asymmetric encryption solves key distribution but is slow. Real systems combine them. Bear encrypts each night's file with a new AES key and encrypts that key with Polar's public key, so only Polar's private key can recover the AES key, and with it the file. RSA alone would be too slow for 40 gigabytes, emailing an AES key exposes it, and a hash protects integrity, not confidentiality.

```drawing
id: FIG-ISC-00390
# A fast key for the file, and a slow lock for the key
text: A table. The 40-gigabyte file, Locked with: An AES key; Opened with: The same AES key. The AES key, Locked with: Polar's public key; Opened with: Polar's private key.
table What Bear sends | Locked with | Opened with
- The 40-gigabyte file | An AES key | The same AES key
- __The AES key__ | Polar's public key | Polar's private key
[phone]
table Sent | Locked with | Opened with
- The file | AES key | AES key
- __The AES key__ | Polar's public key | Polar's private key
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00563">

When a customer's browser connects to Bear Co.'s website over TLS, Bear's server presents its public key so that the two can agree on a session key. What lets the browser trust that the public key really belongs to Bear?

- [o] A certificate for Bear's site, signed by a certificate authority
  > A certificate authority verifies Bear's identity and signs a certificate binding Bear's name to the public key. The browser checks that signature, and that the certificate has not expired or been revoked.
- The session key that the browser and the server agree on for the visit
  > The session key protects the data once the connection is set up. It is agreed on only after the browser accepts the server's public key, so it cannot vouch for that key.
- Bear's private key, which the server sends along with its public key
  > A private key never leaves its owner. A server that sent out its private key would let anyone impersonate it.
- A SHA-256 hash of the public key, posted on Bear's own home page
  > A hash posted on a website proves nothing about who posted it. An attacker who controls the connection could show a hash of the attacker's own key.

TLS uses asymmetric cryptography to authenticate the server and agree on a session key, then symmetric encryption for the data. Authentication rests on public key infrastructure: a certificate authority, sometimes relying on a registration authority, verifies that the site belongs to Bear and signs a digital certificate binding Bear's identity to its public key. The browser trusts the certificate authority, so it can trust the key, unless the certificate has expired or appears on a certificate revocation list. Without that signed certificate, a public key is only a claim.

```drawing
id: FIG-ISC-00391
# The browser trusts the key because it trusts the signer
text: Certificate authority: Verifies that the site is Bear's. Signed certificate: Ties Bear's name to its public key. Browser: Trusts the authority, so it trusts the key.
cards h=190
- ![approval-seal] Certificate authority ;; Verifies that the // site is Bear's
- ![form] Signed certificate ;; Ties Bear's name // to its public key
- ![laptops] Browser ;; Trusts the authority, // so it trusts the key
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00564">

Kingfisher Industries replaces customers' names and email addresses with random codes before giving purchase data to its analysts. It keeps the table that links codes to customers in a separate system that the analysts cannot reach. How should Kingfisher treat the analysts' data under its privacy commitments?

- As anonymized data, since the link table sits in another system
  > Anonymization removes identifying information permanently. Here the link still exists and Kingfisher holds it, so the data is pseudonymized, not anonymized.
- As confidential business data only, since it names no one
  > The data is confidential, but that does not end its privacy status. Privacy turns on whether the people can be identified, and Kingfisher can identify every one of them.
- [o] As personal information, since Kingfisher can link it back
  > Pseudonymization replaces identifiers but keeps a link back. Because Kingfisher can reidentify the customers, the data remains personal information, and its privacy commitments still apply.
- As tokenized data, which the vault keeps outside privacy rules
  > Tokenization, like pseudonymization, can be reversed by whoever controls the link. Neither takes personal data outside privacy rules.

Pseudonymization replaces identifiers with artificial ones and keeps the link back separately. It is a sound protection, since the analysts cannot see who the customers are, but the data still relates to identifiable people, because Kingfisher can use the link table to reidentify them. It therefore remains personal information, subject to Kingfisher's commitments on use, retention, and disposal, and it is still personal data under the GDPR. Only anonymization, which removes the link permanently, takes data outside privacy rules.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00565">

Bear Co.'s DLP tool lets an email with a spreadsheet of 300 employees' Social Security numbers go to Bear's payroll provider, but it blocks the same spreadsheet when an employee addresses it to a personal webmail account. Both emails are sent from the same laptop on the same day. Which of the following DLP steps accounts for the different treatment?

- Inspecting content for patterns such as Social Security numbers
  > Content inspection finds the same 300 numbers in both emails, so it cannot explain why one went through and the other was blocked.
- [o] Considering context, such as who is sending the data and to whom
  > The content is identical; the recipient is not. DLP weighs who is sending, to whom, and where, so a transfer to an approved payroll provider is allowed while the same data bound for personal webmail is blocked.
- Enforcing policy by blocking, quarantining, or encrypting messages
  > Enforcement carries out the decision. The decision itself, to allow one email and block the other, comes from weighing the context.
- Classifying the spreadsheet as restricted when it is first created
  > The spreadsheet has one classification, whichever email carries it. Classification tells DLP what to look for, not where the data may go.

DLP works in three steps. It inspects content for patterns such as Social Security numbers, considers context such as the sender, the recipient, and the destination, and enforces policy by blocking, quarantining, encrypting, or alerting. Both emails carry the same content from the same laptop, so the difference is the recipient: an approved payroll provider is an expected destination for payroll data, and personal webmail is not. Context lets DLP stop leaks without blocking the transfers the business relies on.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00566">

Polar Inc. expects two of its unencrypted sales laptops to be stolen each year. Each theft costs \$400,000: \$300,000 to notify customers and pay for credit monitoring, and \$100,000 to investigate and replace the laptop. With full-disk encryption and the keys kept elsewhere, a theft would require no notices. Measured with annualized loss expectancy, by how much would encryption reduce Polar's expected annual loss?

- \$200,000
  > This is the annualized loss expectancy that remains after encryption, two thefts a year at \$100,000 each, not the reduction.
- \$300,000
  > This is the notification cost avoided on one theft. Polar expects two thefts a year, so the annual saving is twice that.
- [o] \$600,000
  > Encryption removes \$300,000 of notification and monitoring costs from each theft, and Polar expects two a year, so the ALE falls from \$800,000 to \$200,000.
- \$800,000
  > This assumes encryption removes every cost of a theft. Polar still investigates each loss and replaces the laptop.

Before encryption, the single loss expectancy is \$400,000 and the annualized rate of occurrence is 2, so the ALE is \$800,000. Encryption with the keys kept elsewhere leaves the stolen data unreadable, so the notification and credit monitoring costs fall away, but Polar still investigates and replaces each laptop: the SLE falls to \$100,000 and the ALE to \$200,000. The reduction is \$800,000 - \$200,000 = \$600,000 a year, which Polar would compare with the annual cost of encrypting its laptops.

```drawing
id: FIG-ISC-00392
# Encryption takes away the notices, not the thefts
text: Bars to compare. Two thefts a year, unencrypted: $800,000: $200,000 (investigate and replace) and $600,000 (notices and credit monitoring). Two thefts a year, encrypted: $200,000: $200,000 (investigate and replace) and $600,000 saved.
stack max=800000 Two thefts a year, unencrypted: $800,000
- gray 200000 $200,000 ;; Investigate and replace
- dark 600000 $600,000 ;; Notices and credit monitoring
stack max=800000 Two thefts a year, encrypted: $200,000
- gray 200000 $200,000 ;; Investigate and replace
- (hatch) 600000 __$600,000__ saved
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00567">

Kingfisher Industries is disposing of 300 laptops with solid-state drives and 60 magnetic backup tapes, all of which it owns and none of which will be reused. The data on them was never encrypted. Kingfisher wants a single sanitization method that leaves the data unrecoverable on every item, even with laboratory techniques. Which of the following methods should it use?

- Clearing, by overwriting all of the stored data with zeros
  > Clearing defeats ordinary recovery tools, not laboratory techniques, and overwriting is unreliable on solid-state drives, which spread data across spare blocks that overwriting cannot reach.
- Crypto-shredding, by destroying the encryption keys
  > Crypto-shredding works only for data that was stored encrypted from the start. This data never was.
- Degaussing, by exposing the media to a strong magnetic field
  > Degaussing erases magnetic tapes but does nothing to solid-state drives, which store data electronically.
- [o] Destruction, by shredding or disintegrating the media
  > Physical destruction defeats every recovery technique on every kind of media, and Kingfisher will not reuse any of it.

NIST's media sanitization guidance describes three levels: clear, purge, and destroy. Degaussing purges magnetic media only, overwriting is unreliable on solid-state drives, and crypto-shredding needs data that was encrypted from the start. Shredding or disintegrating works on both the drives and the tapes and suits media that will not be reused. Whatever the method, Kingfisher should document the destruction of each item.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00568">

When a client's contract ends, Bear Co. deletes from its key management system the separate key that encrypts the client's data in a cloud database. The system also copies every key to a backup hardware security module, which deletions do not reach. Has Bear made former clients' data unrecoverable?

- [o] No, because the backup copy of each key can still decrypt the data
  > Crypto-shredding works only if every copy of the key is destroyed. The backup module still holds the keys, so the encrypted data in the database, its replicas, and its backups can still be read.
- No, because crypto-shredding works only on media that Bear owns
  > Crypto-shredding destroys keys, not media, which is why it is often the only practical method in the cloud, where the customer cannot reach the provider's drives.
- Yes, because the key in the key management system has been deleted
  > Deleting one copy of a key is not enough. As long as a backup copy survives, so does the ability to decrypt the data.
- Yes, because the data was encrypted from the start with a separate key
  > Encryption from the start and separate keys are what make crypto-shredding possible, but they do not complete it. Every copy of each key must also be destroyed.

Crypto-shredding makes data unrecoverable by destroying the keys that decrypt it, which reaches every encrypted copy, including replicas and backups the customer cannot touch. Key management also calls for backing keys up, so destroying a key means destroying every copy of it, backups included. Bear's backup module still holds the keys, so the former clients' data can still be decrypted. Bear should extend its deletion procedure to the backup module and document the destruction of every copy.

```drawing
id: FIG-ISC-00393
# One copy of the key is enough to open the data
text: A former client's key: Key management system: Deleted; Backup module: Still opens the data.
tree
- A former client's key
  - Key management system ;; Deleted
  - Backup module ;; __Still opens the data__
```

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00569">

Bear Co.'s privacy notice says that it collects personal information to fill orders. Its checkout page requires a date of birth and an employer's name, which Bear encrypts, never uses, and keeps no longer than the order records. Which group of SOC 2® privacy criteria does the page most directly fail to meet?

- Notice (P1)
  > Adding the fields to the notice would not cure the problem. The data serves none of Bear's purposes, and collection should be limited to what those purposes need.
- [o] Collection (P3)
  > Personal information is to be collected only for the purposes identified. Dates of birth and employers serve none of Bear's stated purposes, so collecting them fails the collection criteria.
- Use, retention, and disposal (P4)
  > Bear never uses the extra data and keeps it no longer than the order records, so nothing here is misuse or over-retention. The failure happens earlier, at collection.
- Access (P5)
  > Access covers people's ability to see and correct their personal information. Nothing in the facts concerns access.

Controls over personal data start at collection: an entity collects only the data its stated purposes need. Privacy criterion P3 makes the same point, requiring personal information to be collected only for the purposes identified. Bear's notice names filling orders as the purpose, and a date of birth and an employer do nothing for it, so the checkout page fails P3. Encrypting the extra data and limiting its retention reduce the harm, but every unneeded field is one more that can be breached. Bear should stop requiring the fields and dispose of what it has collected.

</MultipleChoice>

<MultipleChoice id="MCQ-ISC-00570">

As its policy requires, Kingfisher Industries logs website privacy complaints in a ticket system. None of the 25 complaints logged in Year 2 was assigned, investigated, or answered, because the procedure names no one to handle them. To which group of privacy criteria does this finding most directly relate?

- Notice (P1)
  > The notice tells people about the entity's privacy practices, perhaps including how to complain. The finding is that complaints received go unhandled, which is a different matter.
- Access (P5)
  > Access covers people's ability to see and correct their personal information. The finding concerns complaints, not access requests.
- Disclosure and notification (P6)
  > P6 covers disclosures to third parties and notices of breaches. No disclosure or breach is at issue.
- [o] Monitoring and enforcement (P8)
  > P8 covers monitoring compliance and handling privacy inquiries and complaints. Complaints that are logged but never answered fall squarely under it.

A walkthrough compares the observed procedure with the documented policy. Kingfisher's procedure logs complaints but stops there, because no one is assigned to handle them. Privacy criterion P8 calls for the entity to monitor compliance with its privacy commitments and to address inquiries and complaints. Because the procedure assigns no one, the finding is a design deficiency rather than an operating deviation, and Kingfisher should name an owner for complaints and set a deadline for answering them.

</MultipleChoice>
