---
uid: isc-confidentiality-and-privacy
description: "Encryption, data loss prevention, data breaches, and controls over confidential and private data. Free ISC chapter with practice questions."
---

# Confidentiality and Privacy

<Picture name="privacy-shredder-vault" />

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

<Picture name="two-key-encryption" />

With asymmetric encryption, the direction matters. To send someone a confidential message, encrypt it with the **recipient's public key**, so only the recipient's private key can open it. To sign a message, the sender uses the **sender's private key**, and anyone can verify the signature with the sender's public key.

```drawing
# Symmetric shared key vs. the two directions of an asymmetric key pair
text: Three key flows. First, symmetric encryption uses one shared secret key such as AES to encrypt and decrypt bulk data quickly, though sharing the key safely is hard. Second, asymmetric confidentiality encrypts with the recipient's public key so only the recipient's private key can decrypt it. Third, a digital signature signs with the sender's private key so anyone with the sender's public key can verify origin and integrity, though it does not keep the message secret.
svg h=680 w=1640
<text x="10" y="36" font-weight="600">1. Symmetric encryption (shared secret)</text><text class="ax sm" x="1630" y="36" text-anchor="end">Fast for bulk data; key exchange is hard</text>
<rect x="10" y="56" width="380" height="114" rx="10" fill="var(--track)" /><icon name="file-text" x="62" y="88" size="50" /><text x="108" y="106" font-weight="500">Sender</text><text class="ax sm" x="108" y="148">Plaintext</text>
<arrow x="415" y="75" width="810" height="76" class="gray" text="Same secret key (AES) ;; Both ways" />
<rect x="1250" y="56" width="380" height="114" rx="10" fill="var(--track)" /><icon name="unlock" x="1302" y="88" size="50" /><text x="1348" y="106" font-weight="500">Recipient</text><text class="ax sm" x="1348" y="148">Plaintext</text>
<line x1="10" y1="205" x2="1630" y2="205" stroke="var(--line)" stroke-width="2" />
<text x="10" y="254" font-weight="600">2. Asymmetric confidentiality (recipient's key pair)</text><text class="ax sm" x="1630" y="254" text-anchor="end">Only the recipient can read it</text>
<rect x="10" y="274" width="490" height="122" rx="10" fill="var(--tint)" /><icon name="lock" x="62" y="310" size="50" class="green" /><text x="108" y="324" font-weight="500">Sender encrypts</text><text class="ax sm" x="108" y="370">Recipient's public key</text>
<arrow x="524" y="297" width="592" height="76" class="green" text="Ciphertext in transit" />
<rect x="1140" y="274" width="490" height="122" rx="10" fill="var(--tint)" /><icon name="key-round" x="1192" y="310" size="50" class="green" /><text x="1238" y="324" font-weight="500">Recipient decrypts</text><text class="ax sm" x="1238" y="370">Recipient's private key</text>
<line x1="10" y1="431" x2="1630" y2="431" stroke="var(--line)" stroke-width="2" />
<text x="10" y="480" font-weight="600">3. Digital signature (sender's key pair)</text><text class="ax sm" x="1630" y="480" text-anchor="end">Proves origin and integrity, not secrecy</text>
<rect x="10" y="500" width="490" height="122" rx="10" fill="var(--track)" /><icon name="signature" x="62" y="536" size="50" /><text x="108" y="550" font-weight="500">Sender signs</text><text class="ax sm" x="108" y="596">Sender's private key</text>
<arrow x="524" y="523" width="592" height="76" class="gray" text="Message + signature" />
<rect x="1140" y="500" width="490" height="122" rx="10" fill="var(--track)" /><icon name="shield-check" x="1192" y="536" size="50" /><text x="1238" y="550" font-weight="500">Anyone verifies</text><text class="ax sm" x="1238" y="596">Sender's public key</text>
[phone]
svg h=790
<rect x="8" y="8" width="804" height="222" rx="10" fill="var(--track)" />
<icon name="key" x="56" y="36" size="46" /><text x="98" y="68" font-weight="600">1. Symmetric (AES)</text>
<text x="34" y="130">One shared secret key encrypts and decrypts</text>
<text class="ax sm" x="34" y="184">Fast for bulk data; key exchange is hard</text>
<rect x="8" y="256" width="804" height="248" rx="10" fill="var(--tint)" />
<icon name="lock" x="56" y="284" size="46" class="green" /><text x="98" y="316" font-weight="600">2. Asymmetric confidentiality</text>
<text x="34" y="378">Encrypt: recipient's public key</text>
<text x="34" y="428">Decrypt: recipient's private key</text>
<text class="ax sm" x="34" y="478">Only the recipient can open the message</text>
<rect x="8" y="530" width="804" height="248" rx="10" fill="var(--track)" />
<icon name="signature" x="56" y="558" size="46" /><text x="98" y="590" font-weight="600">3. Digital signature</text>
<text x="34" y="652">Sign: sender's private key</text>
<text x="34" y="702">Verify: sender's public key</text>
<text class="ax sm" x="34" y="752">Proves origin and integrity, not secrecy</text>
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

</MultipleChoice>

### Hashing {/* #hashing */}

**Hashing** is a one-way function: it turns any input into a fixed-length output (a **hash** or digest), and the input cannot be recovered from the hash. Changing even one character of the input produces a completely different hash. Hashing therefore checks **integrity** (has the data changed?) rather than providing confidentiality.

| Algorithm | Output Length | Status |
|---|---|---|
| **MD5** | 128 bits | Broken: attackers can create collisions (two inputs with the same hash) |
| **SHA-1** | 160 bits | Broken for the same reason; no longer acceptable |
| **SHA-256** (part of SHA-2) | 256 bits | Current standard |
| **SHA-3** | 224 to 512 bits | Newer standard, built on a different design |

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

<Picture name="zero-trust-keycard" />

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

</MultipleChoice>

### Public Key Infrastructure (PKI) {/* #public-key-infrastructure-pki */}

<Picture name="keys" />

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

</MultipleChoice>

### Key Management {/* #key-management */}

<Picture name="disaster-hot-site" />

Encryption turns the problem of protecting data into the problem of protecting keys: whoever holds a key can read the data, and whoever loses it loses the data. **Key management** covers a key's whole life. Keys are generated randomly, at the length the algorithm calls for, and distributed only through protected channels. They are stored apart from the data they protect, in a key management system or a **hardware security module (HSM)**, a tamper-resistant device that generates and stores keys and performs encryption inside itself, so the keys never leave it in readable form. They are **rotated**: replaced on a schedule, so that any one key protects a limited amount of data, and at once whenever a compromise is suspected, in which case the data is re-encrypted under the new key. They are backed up securely and separately, because data encrypted under a lost key cannot be recovered. And they are destroyed when they are no longer needed, along with every backup copy.

<Picture name="bank-umbrella" />

Key management also depends on **separation of duties**. The administrators who run a database should not also control the keys that protect it, or one person could read everything and hide having done so. Sensitive key operations often require **split knowledge**, so that no one person knows a whole key, and **dual control**, so that two people must act together.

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

<Picture name="alarm-watch" />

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
# Which data-disguise methods can be reversed?
text: Eight methods split into two groups. Reversible methods can recover the original value: encryption with the key, tokenization only through the token vault (which reduces PCI DSS scope), pseudonymization through a separate link table (still personal data under the GDPR), and dynamic masking (which hides characters on screen while keeping stored data intact). One-way methods cannot recover the original value: static masking, scrambling, hashing (for integrity checks and salted passwords), and anonymization (which permanently removes identifiers so privacy rules no longer apply).
svg h=650 w=1640
<rect x="10" y="10" width="790" height="66" rx="8" fill="var(--tint)" /><text x="34" y="54" font-weight="600" fill="var(--on-tint)">Reversible (original value can be recovered)</text>
<rect x="840" y="10" width="790" height="66" rx="8" fill="var(--track)" /><text x="864" y="54" font-weight="600">One-way (cannot recover original value)</text>
<line x1="820" y1="10" x2="820" y2="636" stroke="var(--road)" stroke-width="3" stroke-dasharray="10 10" />
<rect x="10" y="96" width="790" height="118" rx="8" fill="var(--track)" /><icon name="lock" x="56" y="130" size="46" class="green" /><text x="98" y="144" font-weight="600">Encryption</text><text class="ax sm" x="98" y="188">Reversible with key; still in PCI DSS scope</text>
<rect x="10" y="232" width="790" height="118" rx="8" fill="var(--tint)" /><icon name="key-round" x="56" y="266" size="46" class="green" /><text x="98" y="280" font-weight="600">Tokenization</text><text class="ax sm" x="98" y="324">Random token + vault; cuts PCI DSS scope</text>
<rect x="10" y="368" width="790" height="118" rx="8" fill="var(--track)" /><icon name="link" x="56" y="402" size="46" /><text x="98" y="416" font-weight="600">Pseudonymization</text><text class="ax sm" x="98" y="460">Separate link; still personal data (GDPR)</text>
<rect x="10" y="504" width="790" height="118" rx="8" fill="var(--track)" /><icon name="eye-off" x="56" y="538" size="46" /><text x="98" y="552" font-weight="600">Dynamic masking</text><text class="ax sm" x="98" y="596">Hides on screen; stored data stays intact</text>
<rect x="840" y="96" width="790" height="118" rx="8" fill="var(--track)" /><icon name="eye" x="886" y="130" size="46" /><text x="928" y="144" font-weight="600">Static masking</text><text class="ax sm" x="928" y="188">Permanently replaces digits in test data</text>
<rect x="840" y="232" width="790" height="118" rx="8" fill="var(--track)" /><icon name="refresh-cw" x="886" y="266" size="46" /><text x="928" y="280" font-weight="600">Scrambling (shuffling)</text><text class="ax sm" x="928" y="324">Mixes characters or swaps test values</text>
<rect x="840" y="368" width="790" height="118" rx="8" fill="var(--track)" /><icon name="shield-check" x="886" y="402" size="46" /><text x="928" y="416" font-weight="600">Hashing (SHA-256)</text><text class="ax sm" x="928" y="460">Fixed digest for integrity and passwords</text>
<rect x="840" y="504" width="790" height="118" rx="8" fill="var(--tint)" /><icon name="ban" x="886" y="538" size="46" class="green" /><text x="928" y="552" font-weight="600">Anonymization</text><text class="ax sm" x="928" y="596">Removes identity; leaves privacy scope</text>
[phone]
svg h=1090
<rect x="8" y="8" width="804" height="58" rx="8" fill="var(--tint)" /><text x="30" y="48" font-weight="600" fill="var(--on-tint)">Reversible (original value recoverable)</text>
<rect x="8" y="80" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="122" font-weight="600">Encryption</text><text class="ax sm" x="30" y="162">With key; still in PCI DSS scope</text>
<rect x="8" y="194" width="804" height="100" rx="8" fill="var(--tint)" /><text x="30" y="236" font-weight="600">Tokenization</text><text class="ax sm" x="30" y="276">Only via vault; reduces PCI DSS scope</text>
<rect x="8" y="308" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="350" font-weight="600">Pseudonymization</text><text class="ax sm" x="30" y="390">Via separate link; still personal data (GDPR)</text>
<rect x="8" y="422" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="464" font-weight="600">Dynamic masking</text><text class="ax sm" x="30" y="504">Hides on screen; stored data stays intact</text>
<rect x="8" y="554" width="804" height="58" rx="8" fill="var(--track)" /><text x="30" y="594" font-weight="600">One-way (cannot recover original)</text>
<rect x="8" y="626" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="668" font-weight="600">Static masking</text><text class="ax sm" x="30" y="708">Permanently replaces digits in test data</text>
<rect x="8" y="740" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="782" font-weight="600">Scrambling (shuffling)</text><text class="ax sm" x="30" y="822">Swaps values or mixes characters for testing</text>
<rect x="8" y="854" width="804" height="100" rx="8" fill="var(--track)" /><text x="30" y="896" font-weight="600">Hashing (SHA-256)</text><text class="ax sm" x="30" y="936">Integrity checks and salted password storage</text>
<rect x="8" y="968" width="804" height="100" rx="8" fill="var(--tint)" /><text x="30" y="1010" font-weight="600">Anonymization</text><text class="ax sm" x="30" y="1050">Removes identity forever; leaves privacy scope</text>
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

<Picture name="cabinet-guard" />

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

```drawing
# Where DLP watches sensitive data and how it decides
text: Three data loss prevention checkpoints on the left feed into a three-step engine on the right. Endpoint DLP watches data in use on laptops for USB copies, printing, and local uploads, even off the corporate network. Network DLP watches data in transit at the network perimeter for email, web uploads, and file transfers, using TLS inspection for encrypted connections. Cloud DLP watches data stored and shared inside SaaS and cloud services. Each checkpoint runs three steps: inspect content for patterns and labels, consider context such as sender and destination, and enforce policy by blocking, quarantining, encrypting, or alerting.
svg h=570 w=1640
<text x="10" y="34" font-weight="600">Three egress checkpoints</text><text x="850" y="34" font-weight="600">Three-step DLP engine</text>
<rect x="10" y="56" width="740" height="146" rx="10" fill="var(--track)" /><icon name="laptop" x="62" y="102" size="50" /><text x="110" y="114" font-weight="600">Endpoint DLP (data in use)</text><text class="ax sm" x="110" y="154">Laptops: USB drives, printing, uploads</text><text class="ax sm" x="110" y="188">Works off-network before encryption</text>
<rect x="10" y="224" width="740" height="146" rx="10" fill="var(--track)" /><icon name="network" x="62" y="270" size="50" /><text x="110" y="282" font-weight="600">Network DLP (data in transit)</text><text class="ax sm" x="110" y="322">Gateway: email, web, file transfers</text><text class="ax sm" x="110" y="356">Needs TLS inspection for HTTPS</text>
<rect x="10" y="392" width="740" height="146" rx="10" fill="var(--track)" /><icon name="cloud" x="62" y="438" size="50" /><text x="110" y="450" font-weight="600">Cloud DLP (at rest and shared)</text><text class="ax sm" x="110" y="490">SaaS platforms and sharing links</text><text class="ax sm" x="110" y="524">Watches data moving between clouds</text>
<pointer from="762 129" to="844 129" class="gray" bend="0" />
<pointer from="762 297" to="844 297" class="gray" bend="0" />
<pointer from="762 465" to="844 465" class="gray" bend="0" />
<rect x="854" y="56" width="776" height="130" rx="10" fill="var(--track)" /><icon name="search" x="904" y="96" size="46" /><text x="948" y="114" font-weight="600">1. Inspect content</text><text class="ax sm" x="948" y="158">Match SSNs, card numbers, and labels</text>
<pointer from="1242 190" to="1242 226" class="gray" bend="0" />
<rect x="854" y="232" width="776" height="130" rx="10" fill="var(--track)" /><icon name="users" x="904" y="272" size="46" /><text x="948" y="290" font-weight="600">2. Consider context</text><text class="ax sm" x="948" y="334">Weigh sender, recipient, and channel</text>
<pointer from="1242 366" to="1242 402" class="green" bend="0" />
<rect x="854" y="408" width="776" height="130" rx="10" fill="var(--tint)" /><icon name="shield-alert" x="904" y="448" size="46" class="green" /><text x="948" y="466" font-weight="600">3. Enforce policy</text><text class="ax sm" x="948" y="510">Block, quarantine, encrypt, or alert</text>
[phone]
svg h=960
<text x="10" y="34" font-weight="600">Three egress checkpoints</text>
<rect x="8" y="54" width="804" height="118" rx="10" fill="var(--track)" /><text x="32" y="98" font-weight="600">Endpoint DLP (in use on device)</text><text class="ax sm" x="32" y="144">USB drives, printing, off-network laptops</text>
<rect x="8" y="188" width="804" height="118" rx="10" fill="var(--track)" /><text x="32" y="232" font-weight="600">Network DLP (in transit at gateway)</text><text class="ax sm" x="32" y="278">Email, web uploads; needs TLS inspection</text>
<rect x="8" y="322" width="804" height="118" rx="10" fill="var(--track)" /><text x="32" y="366" font-weight="600">Cloud DLP (at rest and shared)</text><text class="ax sm" x="32" y="412">SaaS sharing links and cloud-to-cloud moves</text>
<pointer from="410 448" to="410 494" class="green" bend="0" />
<text x="10" y="534" font-weight="600">Three-step DLP engine</text>
<rect x="8" y="554" width="804" height="114" rx="10" fill="var(--track)" /><text x="32" y="598" font-weight="600">1. Inspect content</text><text class="ax sm" x="32" y="642">Match SSNs, card numbers, and data labels</text>
<rect x="8" y="688" width="804" height="114" rx="10" fill="var(--track)" /><text x="32" y="732" font-weight="600">2. Consider context</text><text class="ax sm" x="32" y="776">Check who sends, to whom, and where</text>
<rect x="8" y="822" width="804" height="118" rx="10" fill="var(--tint)" /><text x="32" y="866" font-weight="600">3. Enforce policy</text><text class="ax sm" x="32" y="912">Block, quarantine, encrypt, or alert</text>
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

<Picture name="firewall-shield-wall" />

DLP inspects content, so it is blind to content it cannot read, and the largest blind spot is encryption. Most web traffic and much email now travel over TLS, and to a network DLP tool an encrypted session is unreadable: it can see where the traffic is going but not what it carries. The same is true of a file that the user encrypts, or puts in a password-protected archive, before sending it.

Organizations close these gaps in several ways. **TLS inspection** at a web proxy decrypts outbound traffic, lets the DLP tool inspect it, and re-encrypts it before sending it on; because it exposes employees' traffic, policies usually exempt sites such as banks and health care providers and tell employees about the monitoring. **Endpoint DLP** sees data on the device before it is encrypted for sending. And many organizations block, or hold for review, outbound files that DLP cannot open, such as encrypted or password-protected attachments. Content inside images, such as a photo of a document, can be read only if the tool applies optical character recognition first.

**Example:** **Illini Security**'s network DLP blocks email containing Social Security numbers. An employee uploads a spreadsheet of customer Social Security numbers to a personal file-sharing site over HTTPS, and no alert fires, because the upload was encrypted. Turning on TLS inspection at the web proxy, with the usual exemptions, lets the DLP tool see such uploads.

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

<Picture name="siem-log-radar" />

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

**Example:** **Bear Co.** values its customer database at \$4,000,000 and estimates that a breach would cost 50% of that value, so the SLE is \$2,000,000. It expects a breach once every 10 years, an ARO of 0.1, so the ALE is \$200,000. Encrypting the database and adding endpoint DLP would cost \$50,000 a year and cut the expected rate to once every 25 years (an ARO of 0.04), for an ALE of \$80,000. The controls are worth \$200,000 - \$80,000 - \$50,000 = \$70,000 a year, so Bear should adopt them.

The inputs are estimates, often rough ones, and a control can lower the SLE as well as the ARO, as encryption does when it removes notification costs. The method's value is that it states the cost of a control and the risk it removes in the same units.

```drawing
# Bear Co.'s controls cut expected annual loss by more than they cost
text: A running total for Bear Co.'s customer database. Before controls, single loss expectancy of $2,000,000 ($4,000,000 asset value times 50% exposure factor) times an annualized rate of occurrence of 0.10 gives an annualized loss expectancy (ALE) of $200,000. After encryption and endpoint DLP lower the rate to 0.04, residual ALE is $80,000. Subtracting the $80,000 residual ALE and the $50,000 annual control cost leaves a net annual value of $70,000.
bridge h=420 $
- (start) ALE before // (ARO 0.10) | 200000
- Residual ALE // (ARO 0.04) | -80000
- Annual // control cost | -50000
- (total) green Net annual // value | 70000
small SLE = $4,000,000 × 50% = $2,000,000. The $120,000 risk reduction exceeds the $50,000 control cost.
[phone]
stack max=200 Before controls: $200,000 ALE
- dark 200 $200,000 ;; Expected annual loss (ARO 0.10)
stack max=200 After controls ($50,000 annual cost)
- gray 80 $80,000 ;; Residual ALE
- dark 50 $50,000 ;; Control cost
- green 70 $70,000 ;; Net value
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

</MultipleChoice>

---

## Controls Over Confidential and Personal Data {/* #controls-over-confidential-and-personal-data */}

<Picture name="three-folders" />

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

<Picture name="filing-cabinet" />

A **retention schedule** sets how long each class of data is kept: long enough to meet legal, regulatory, contractual, and business needs, and no longer. Data kept past its purpose adds cost and risk without adding value, since every extra record is one more that can be breached. Privacy rules make the point directly: the GDPR's storage limitation principle and privacy criterion P4 both require personal information to be kept only as long as needed, and the confidentiality criteria expect confidential information to be protected from erasure during its retention period (C1.1) and destroyed when that period ends (C1.2).

Deletion deserves care, because ordinary deletion usually leaves the data recoverable. NIST's guidance on media sanitization (SP 800-88, revised in 2025) describes three levels: **clear** (overwriting data so ordinary tools cannot recover it), **purge** (techniques such as cryptographic erase or degaussing that defeat even laboratory recovery), and **destroy** (shredding, disintegrating, or incinerating the media). **Crypto-shredding**, destroying the encryption keys for data that was always stored encrypted, makes the data unreadable without touching the media. **Degaussing** erases magnetic media with a strong magnetic field; it does nothing to solid-state drives or flash memory, which store data electronically. Overwriting is also unreliable on solid-state drives, which spread data across spare memory blocks that ordinary overwriting cannot reach. Crypto-shredding is often the only practical method in the cloud, where the customer cannot reach the provider's drives and copies of its data may sit in replicas and backups; it works only if the data was encrypted from the start and the keys were kept apart from it. Whatever the method, the organization should document the destruction.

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

<Picture name="policy-office" />

A retention schedule says when data must be destroyed, but one thing overrides it: a **legal hold**, also called a litigation hold. When an entity is sued, or reasonably expects to be, or faces a government investigation, it must preserve the records that may be relevant, even if its schedule calls for destroying them. Destroying them anyway is **spoliation** of evidence, which can bring court sanctions and badly damage the entity's case.

Legal counsel issues the hold, describing the matter, the records it covers, and the people who hold them. IT then exempts those records from automated deletion, and the hold is logged in a register. When the matter ends, counsel releases the hold, and the records go back on the normal schedule and are disposed of. A hold covers only the records relevant to the matter, not everything the entity keeps; holding everything would defeat the schedule and add the risks that come with keeping data too long. Privacy law allows for holds: the GDPR's right to erasure does not apply to data needed to establish, exercise, or defend legal claims. In a SOC 2® examination, records kept under an approved hold that the disposal control provides for are not a C1.2 deviation.

**Example:** **Bear Co.**'s schedule calls for deleting client files 90 days after an engagement ends. When a former client sues Bear, its general counsel places a hold on that client's files. The deletion job skips them, and every other client's files are deleted on schedule.

```drawing
# Data lifecycle, legal hold override, and media sanitization
text: Five data lifecycle stages run across the top: collect (classify, notice, consent), process (least privilege, logging), store (encrypt, retention schedule), transmit (TLS, VPN), and delete when retention ends. Before deletion, a legal hold override pauses automated disposal for only the records relevant to a lawsuit or investigation until counsel releases the hold, avoiding spoliation. At disposal, NIST SP 800-88 defines three sanitization levels: clear (overwriting; unreliable on SSDs), purge (crypto-shredding every copy of the key for cloud data, or degaussing magnetic media), and destroy (shredding or disintegrating physical media).
svg h=726 w=1640
<text x="10" y="34" font-weight="600">Data handling lifecycle (classify first)</text>
<trail y="144" stops="140, 480, 820, 1160, 1500" />
<icon name="file-text" x="140" y="64" size="50" /><text x="140" y="196" text-anchor="middle" font-weight="600">1. Collect</text><text class="ax sm" x="140" y="234" text-anchor="middle">Classify, notice</text>
<icon name="cpu" x="480" y="64" size="50" /><text x="480" y="196" text-anchor="middle" font-weight="600">2. Process</text><text class="ax sm" x="480" y="234" text-anchor="middle">Least privilege</text>
<icon name="database" x="820" y="64" size="50" /><text x="820" y="196" text-anchor="middle" font-weight="600">3. Store</text><text class="ax sm" x="820" y="234" text-anchor="middle">Encrypt, retain</text>
<icon name="globe" x="1160" y="64" size="50" /><text x="1160" y="196" text-anchor="middle" font-weight="600">4. Transmit</text><text class="ax sm" x="1160" y="234" text-anchor="middle">TLS, VPN</text>
<icon name="trash-2" x="1500" y="64" size="50" class="green" /><text x="1500" y="196" text-anchor="middle" font-weight="600">5. Delete</text><text class="ax sm" x="1500" y="234" text-anchor="middle">Retention ends</text>
<pointer from="1500 248" to="1500 288" class="green" bend="0" />
<rect x="10" y="294" width="1620" height="156" rx="10" fill="var(--tint)" />
<icon name="gavel" x="62" y="346" size="50" class="green" />
<text x="114" y="344" font-weight="600" fill="var(--on-tint)">Legal hold override (counsel suspends automated deletion)</text>
<text class="ax sm" x="114" y="388">Preserves only records relevant to pending or expected litigation, preventing spoliation.</text>
<text class="ax sm" x="114" y="426">Not a C1.2 deviation while approved; once counsel releases the hold, normal disposal resumes.</text>
<text x="10" y="504" font-weight="600">Media sanitization at disposal (NIST SP 800-88)</text>
<rect x="10" y="526" width="520" height="184" rx="10" fill="var(--track)" />
<text x="34" y="574" font-weight="600">Clear</text><text class="ax sm" x="34" y="618">Overwrites stored data against</text><text class="ax sm" x="34" y="656">ordinary tools; unreliable on SSDs</text><text class="ax sm" x="34" y="694">and misses cloud backups</text>
<rect x="560" y="526" width="520" height="184" rx="10" fill="var(--tint)" />
<text x="584" y="574" font-weight="600" fill="var(--on-tint)">Purge (crypto-shredding)</text><text class="ax sm" x="584" y="618">Destroys every copy of keys</text><text class="ax sm" x="584" y="656">(cloud option) or degausses</text><text class="ax sm" x="584" y="694">magnetic tapes (not SSDs)</text>
<rect x="1110" y="526" width="520" height="184" rx="10" fill="var(--track)" />
<text x="1134" y="574" font-weight="600">Destroy</text><text class="ax sm" x="1134" y="618">Shreds, disintegrates, or</text><text class="ax sm" x="1134" y="656">incinerates owned media;</text><text class="ax sm" x="1134" y="694">works on SSDs and tapes</text>
[phone]
svg h=1030
<text x="10" y="34" font-weight="600">Five data lifecycle stages</text>
<rect x="8" y="54" width="804" height="226" rx="10" fill="var(--track)" />
<text x="30" y="98">1. Collect: classify, notice, consent</text>
<text x="30" y="140">2. Process: least privilege, audit logs</text>
<text x="30" y="182">3. Store: encrypt, retention schedule</text>
<text x="30" y="224">4. Transmit: TLS, VPN, secure transfer</text>
<text x="30" y="266" font-weight="600">5. Delete: dispose when retention ends</text>
<rect x="8" y="306" width="804" height="176" rx="10" fill="var(--tint)" />
<text x="30" y="352" font-weight="600" fill="var(--on-tint)">Legal hold override</text>
<text class="ax sm" x="30" y="396">Counsel suspends deletion only for records</text>
<text class="ax sm" x="30" y="434">relevant to litigation; release resumes disposal</text>
<text class="ax sm" x="30" y="470">Prevents spoliation; not a C1.2 deviation</text>
<text x="10" y="534" font-weight="600">Media sanitization (NIST SP 800-88)</text>
<rect x="8" y="556" width="804" height="136" rx="10" fill="var(--track)" />
<text x="30" y="600" font-weight="600">Clear</text>
<text class="ax sm" x="30" y="642">Overwrites data against ordinary tools;</text>
<text class="ax sm" x="30" y="678">unreliable on SSDs and cloud replicas</text>
<rect x="8" y="712" width="804" height="142" rx="10" fill="var(--tint)" />
<text x="30" y="756" font-weight="600" fill="var(--on-tint)">Purge (crypto-shredding / degaussing)</text>
<text class="ax sm" x="30" y="798">Destroy every key copy for cloud data;</text>
<text class="ax sm" x="30" y="836">degaussing works on magnetic tapes only</text>
<rect x="8" y="874" width="804" height="136" rx="10" fill="var(--track)" />
<text x="30" y="918" font-weight="600">Destroy</text>
<text class="ax sm" x="30" y="960">Shred or disintegrate owned physical media;</text>
<text class="ax sm" x="30" y="996">works on both SSDs and magnetic tapes</text>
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

</MultipleChoice>

---

## SOC 2® Confidentiality and Privacy Criteria {/* #soc-2-confidentiality-and-privacy-criteria */}

<Picture name="law-books" />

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

```drawing
# Confidentiality vs. privacy overlap and the AICPA Privacy Criteria (P1-P8)
text: On the left, two overlapping circles compare confidentiality and privacy. Confidentiality alone covers sensitive business information such as trade secrets, merger plans, and source code under C1.1 and C1.2. The overlap covers personal data kept secret from unauthorized viewers. Privacy alone covers individual rights over personal data, such as notice, consent, use limits, and correction. On the right, the eight AICPA Privacy Criteria (P1 through P8) trace personal information across its life: P1 Notice, P2 Choice and consent, P3 Collection, P4 Use, retention, and disposal, P5 Access, P6 Disclosure and breach notification, P7 Quality, and P8 Monitoring and enforcement.
svg h=620 w=1640
<text x="10" y="34" font-weight="600">How confidentiality and privacy overlap</text><text x="774" y="34" font-weight="600">AICPA Privacy Criteria (P1-P8) lifecycle</text>
<circle cx="222" cy="274" r="206" fill="var(--track)" fill-opacity="0.72" stroke="var(--quiet)" stroke-width="3" />
<circle cx="508" cy="274" r="206" fill="var(--tint)" fill-opacity="0.78" stroke="var(--green)" stroke-width="3" />
<text class="sm" x="150" y="198" text-anchor="middle" font-weight="600">Confidentiality</text><text class="ax sm" x="150" y="242" text-anchor="middle">Trade secrets</text><text class="ax sm" x="150" y="280" text-anchor="middle">Merger plans</text><text class="ax sm" x="150" y="318" text-anchor="middle">Source code</text><text class="ax sm" x="150" y="362" text-anchor="middle">(C1.1, C1.2)</text>
<text class="sm" x="365" y="246" text-anchor="middle" font-weight="600" fill="var(--on-tint)">Both</text><text class="sm" x="365" y="288" text-anchor="middle">Personal</text><text class="sm" x="365" y="324" text-anchor="middle">data secret</text>
<text class="sm" x="580" y="198" text-anchor="middle" font-weight="600" fill="var(--on-tint)">Privacy</text><text class="ax sm" x="580" y="242" text-anchor="middle">Notice, consent</text><text class="ax sm" x="580" y="280" text-anchor="middle">Use limits</text><text class="ax sm" x="580" y="318" text-anchor="middle">Access rights</text><text class="ax sm" x="580" y="362" text-anchor="middle">(P1-P8)</text>
<rect x="10" y="506" width="720" height="96" rx="10" fill="var(--track)" />
<text x="32" y="548" font-weight="600">Confidentiality (C1): C1.1 &amp; C1.2</text>
<text class="ax sm" x="32" y="586">C1.1 retain &amp; protect; C1.2 dispose securely</text>
<rect x="774" y="64" width="416" height="114" rx="8" fill="var(--tint)" /><text x="794" y="110" font-weight="600" fill="var(--on-tint)">P1  Notice</text><text class="ax sm" x="794" y="152">State privacy practices</text>
<rect x="1214" y="64" width="416" height="114" rx="8" fill="var(--tint)" /><text x="1234" y="110" font-weight="600" fill="var(--on-tint)">P2  Choice &amp; consent</text><text class="ax sm" x="1234" y="152">Offer choices; consent</text>
<rect x="774" y="204" width="416" height="114" rx="8" fill="var(--track)" /><text x="794" y="250" font-weight="600">P3  Collection</text><text class="ax sm" x="794" y="292">Only stated purposes</text>
<rect x="1214" y="204" width="416" height="114" rx="8" fill="var(--track)" /><text x="1234" y="250" font-weight="600">P4  Use &amp; disposal</text><text class="ax sm" x="1234" y="292">Use, retain, dispose</text>
<rect x="774" y="344" width="416" height="114" rx="8" fill="var(--track)" /><text x="794" y="390" font-weight="600">P5  Access</text><text class="ax sm" x="794" y="432">See and correct data</text>
<rect x="1214" y="344" width="416" height="114" rx="8" fill="var(--tint)" /><text x="1234" y="390" font-weight="600" fill="var(--on-tint)">P6  Disclosure</text><text class="ax sm" x="1234" y="432">Sharing &amp; breach notice</text>
<rect x="774" y="484" width="416" height="118" rx="8" fill="var(--track)" /><text x="794" y="530" font-weight="600">P7  Quality</text><text class="ax sm" x="794" y="572">Accurate &amp; complete</text>
<rect x="1214" y="484" width="416" height="118" rx="8" fill="var(--track)" /><text x="1234" y="530" font-weight="600">P8  Monitoring</text><text class="ax sm" x="1234" y="572">Audit &amp; complaints</text>
[phone]
svg h=1060
<text x="10" y="34" font-weight="600">Confidentiality vs. privacy</text>
<rect x="8" y="54" width="804" height="106" rx="8" fill="var(--track)" /><text x="30" y="96" font-weight="600">Confidentiality only (C1.1-C1.2)</text><text class="ax sm" x="30" y="138">Trade secrets, merger plans, source code</text>
<rect x="8" y="176" width="804" height="106" rx="8" fill="var(--tint)" /><text x="30" y="218" font-weight="600" fill="var(--on-tint)">Overlap: personal data kept secret</text><text class="ax sm" x="30" y="260">Customer SSNs, payroll, health records</text>
<rect x="8" y="298" width="804" height="106" rx="8" fill="var(--track)" /><text x="30" y="340" font-weight="600">Privacy rights beyond secrecy (P1-P8)</text><text class="ax sm" x="30" y="382">Notice, consent, use limits, access, breach notice</text>
<text x="10" y="460" font-weight="600">AICPA Privacy Criteria (P1-P8)</text>
<rect x="8" y="480" width="392" height="126" rx="8" fill="var(--tint)" /><text x="28" y="528" font-weight="600" fill="var(--on-tint)">P1 Notice</text><text class="ax sm" x="28" y="572">State privacy practices</text>
<rect x="420" y="480" width="392" height="126" rx="8" fill="var(--tint)" /><text x="440" y="528" font-weight="600" fill="var(--on-tint)">P2 Consent</text><text class="ax sm" x="440" y="572">Choice and consent</text>
<rect x="8" y="624" width="392" height="126" rx="8" fill="var(--track)" /><text x="28" y="672" font-weight="600">P3 Collection</text><text class="ax sm" x="28" y="716">Only needed purposes</text>
<rect x="420" y="624" width="392" height="126" rx="8" fill="var(--track)" /><text x="440" y="672" font-weight="600">P4 Use &amp; disposal</text><text class="ax sm" x="440" y="716">Use, retain, dispose</text>
<rect x="8" y="768" width="392" height="126" rx="8" fill="var(--track)" /><text x="28" y="816" font-weight="600">P5 Access</text><text class="ax sm" x="28" y="860">See and correct data</text>
<rect x="420" y="768" width="392" height="126" rx="8" fill="var(--tint)" /><text x="440" y="816" font-weight="600" fill="var(--on-tint)">P6 Disclosure</text><text class="ax sm" x="440" y="860">Sharing &amp; breach notice</text>
<rect x="8" y="912" width="392" height="126" rx="8" fill="var(--track)" /><text x="28" y="960" font-weight="600">P7 Quality</text><text class="ax sm" x="28" y="1004">Accurate &amp; complete</text>
<rect x="420" y="912" width="392" height="126" rx="8" fill="var(--track)" /><text x="440" y="960" font-weight="600">P8 Monitoring</text><text class="ax sm" x="440" y="1004">Compliance &amp; complaints</text>
```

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

---

## Walkthroughs of Confidentiality and Privacy Procedures {/* #walkthroughs-of-confidentiality-and-privacy-procedures */}

<Picture name="hourglass" />

The blueprint asks you to walk through an organization's procedures relevant to confidentiality and privacy and compare what you observe with the documented policy. The method is the same as for security walkthroughs (see [Security Testing](../security/security-testing.md)): select a procedure, read the policy, trace an instance through the process, ask the people involved, and compare. For confidentiality and privacy, good procedures to choose include how personal data is collected and consent recorded, how access to confidential data is granted and removed, how data is disposed of, and how breaches are escalated and reported.

| Area | What to Look For |
|---|---|
| **IT risk management** | Risk assessments that include confidentiality and privacy risks |
| **Human resources** | Confidentiality agreements signed at hiring; access to confidential data removed promptly at termination |
| **Training and education** | Privacy and data handling training delivered as often as the policy requires |
| **Incident response** | Breach notification procedures that meet regulatory deadlines |
| **Vendor management** | Contracts with confidentiality and data protection terms for vendors that handle the data |

**Example:** **Illini Entertainment**'s policy requires access to customer personal data to be removed within 24 hours of an employee's termination. In a walkthrough, the auditor finds that two terminated employees kept access for 15 days. The policy is suitably designed but was not followed, so this is an **operating deviation**.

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

<Picture name="servers" />

Requests from people to see, correct, or erase their personal data make a good privacy procedure to walk through, because the requirements are specific and each step leaves a record. Privacy criterion P5 covers access and correction, and the GDPR sets out these rights, and how a controller must handle them, in Articles 12 to 22:

- **Timing.** The controller acts on a request without undue delay and within one month of receiving it. It may extend that by two further months when requests are complex or numerous, but it must tell the person of the extension, and the reasons, within the first month.
- **Identity.** If the controller has reasonable doubts about who is asking, it may ask for information to confirm the requester's identity. Sending one person's data to someone posing as that person would itself be a breach.
- **Recipients.** When it corrects or erases data, the controller tells each recipient to whom it disclosed the data, such as a vendor that mails its catalogs, unless that proves impossible or involves disproportionate effort (Article 19).

A walkthrough traces one request from start to finish and compares each step with the policy and these rules: when the request arrived and was logged, how the requester's identity was confirmed, which systems and vendors were searched or updated, when the reply went out, and how the request was closed.

**Example:** **Kingfisher Industries**, which is subject to the GDPR, receives an erasure request on March 3. The walkthrough shows the request logged that day, the requester's identity confirmed through her account, her data deleted from the customer database and the email platform, the catalog vendor told to delete her address, and a reply sent on March 24, within the one-month limit.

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
