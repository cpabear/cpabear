---
chapter: isc-confidentiality-and-privacy
---

## symmetric-vs-asymmetric
title: Symmetric vs. asymmetric encryption
section: symmetric-and-asymmetric-encryption

Symmetric vs. asymmetric encryption

???

- **Symmetric:** one shared secret key encrypts and decrypts. It is fast, so it suits large volumes of data. The hard part is getting the key to the other party safely.
- **Asymmetric:** a public and private key pair. It is slower, so it suits exchanging keys and digital signatures.

## encrypting-to-a-recipient
title: Key for a confidential message
section: symmetric-and-asymmetric-encryption

Polar sends Bear a confidential file: which asymmetric keys?

???

**Bear's public key** encrypts it, and only **Bear's private key** can open it. Both keys belong to the recipient.

## signing-a-message
title: Key for a digital signature
section: symmetric-and-asymmetric-encryption

Digital signature: signing and verifying keys

???

The **sender's private key** signs it, and anyone can verify it with the **sender's public key**. Both keys belong to the sender, the reverse of encrypting a confidential message.

## hashing-vs-encryption
title: Hashing vs. encryption
section: hashing

Hashing vs. encryption

???

Hashing checks **integrity** (has the data changed?), not confidentiality.

It is **one-way**: the input cannot be recovered from the hash. Encryption can be reversed by anyone with the right key.

## acceptable-hash-algorithms
title: Status of hash algorithms
section: hashing

MD5, SHA-1, SHA-256, SHA-3: broken vs. current

???

- **Broken:** MD5 and SHA-1. Attackers can create collisions, two inputs with the same hash.
- **Current:** SHA-256 (part of SHA-2) and SHA-3.

## salted-passwords
title: Salted password hashes
section: storing-passwords-as-salted-hashes

Password salt

???

A **random value, different for each user**, combined with the password before hashing and stored beside the hash. It is not secret.

It makes every stored hash unique, so precomputed lists of hashes (**rainbow tables**) no longer match and the attacker must guess each password separately.

## why-not-encrypt-passwords
title: Storing passwords
section: storing-passwords-as-salted-hashes

Why hash passwords instead of encrypting them?

???

Anyone who obtained the encryption key could **decrypt every password**. With hashes, the system hashes what the user enters and compares the results, so it never keeps the password at all.

## pki-roles
title: Parts of a public key infrastructure
section: public-key-infrastructure-pki

PKI roles: certificate, CA, RA, CRL

???

- **Certificate:** binds a public key to an identity.
- **CA:** verifies the identity and signs the certificate.
- **RA:** may do the verification for the CA.
- **CRL:** lists certificates that have been revoked.

## tls-uses-both
title: How TLS encrypts data
section: data-at-rest-and-data-in-transit

TLS: role of asymmetric vs. symmetric encryption

???

**Asymmetric** cryptography authenticates the server and agrees on a session key. **Symmetric** encryption, which is faster, then encrypts the data itself.

TLS replaced SSL, which is insecure.

## key-separation-of-duties
title: Who controls the encryption keys
section: key-management

Database administrators hold its encryption keys: problem?

???

It breaks **separation of duties**: one person could read everything and hide having done so.

Someone else should control the keys, stored apart from the data in a key management system or a **hardware security module (HSM)**, a tamper-resistant device the keys never leave in readable form.

## split-knowledge-vs-dual-control
title: Split knowledge vs. dual control
section: key-management

Split knowledge vs. dual control

???

- **Split knowledge:** no one person **knows** a whole key.
- **Dual control:** two people must **act** together to perform a key operation.

## md5-for-integrity
title: Checking files with MD5
section: hashing

Why not use MD5 to prove file integrity?

???

MD5 is broken: attackers can make two different files with the same hash. Use **SHA-256** or stronger.

## integrity-check-beyond-tls
title: Integrity checks and TLS
section: data-at-rest-and-data-in-transit

Files sent over TLS: use of an extra SHA-256 check

???

TLS already protects integrity **in transit**. The extra check helps mainly with files **at rest**, or to verify a file end to end.

## confidentiality-vs-privacy
title: Confidentiality vs. privacy
section: confidentiality-and-privacy-compared

Confidentiality vs. privacy

???

- **Confidentiality:** any sensitive information, such as trade secrets, plans, and personal data, from unauthorized access or disclosure.
- **Privacy:** personal information about identifiable people.

Privacy also covers notice, consent, limits on use, and people's rights to see and correct their data.

## reversible-techniques
title: Which disguised data can be restored
section: protecting-confidential-data-in-applications

Reversible: tokenization, encryption, pseudonymization, anonymization?

???

- **Tokenization:** yes, but only through the secured token vault.
- **Encryption:** yes, with the key.
- **Pseudonymization:** yes, with the link that is kept separately.
- **Anonymization:** no. It removes identifying information permanently.

## static-vs-dynamic-masking
title: Static vs. dynamic masking
section: protecting-confidential-data-in-applications

Static vs. dynamic data masking

???

- **Static:** the substitution cannot be reversed. It suits test data.
- **Dynamic:** hides the data on screen but **leaves the stored value intact**. It is used in production.

## tokenization-vs-encryption
title: Tokenization vs. encryption for PCI DSS
section: tokenization-and-pci-dss-scope

PCI DSS scope: tokens vs. encrypted card numbers

???

A token is **random**, with no mathematical relationship to the card number. The only way back is through the token vault, which stays in scope.

An encrypted card number is still cardholder data, because anyone with the key can recover it.

## dlp-types
title: Types of data loss prevention
section: data-loss-prevention-dlp

DLP type: outbound email, USB files, SaaS sharing links

???

- Traffic leaving the network: **network DLP**.
- USB drives and printing: **endpoint DLP**.
- SaaS sharing links: **cloud DLP**.

DLP recognizes only the kinds of data it is configured for, so its rules must track the data classification scheme.

## dlp-blind-spot
title: Blind spot of network DLP
section: what-dlp-cannot-see

Why network DLP misses an HTTPS upload

???

The session is **encrypted**, so the tool can see where the traffic is going but not what it carries.

1. **TLS inspection** at a web proxy decrypts outbound traffic, lets DLP inspect it, and re-encrypts it.
2. **Endpoint DLP** sees the data on the device before it is encrypted.

## dlp-incomplete-rules
title: DLP tool that raised no alert
section: data-loss-prevention-dlp

Card-only DLP rules miss emailed health records: why?

???

The **rules were incomplete**. A DLP tool can block only the kinds of data it is set to recognize, and no rule covered health records.

## setting-up-dlp-rules
title: Steps before relying on DLP
section: data-loss-prevention-dlp

DLP rules: three setup steps

???

1. **Classify** all of its sensitive data first, such as card data, health information, and intellectual property.
2. **Write rules** for each class.
3. **Test** that each rule detects its type of data.

## annualized-loss-expectancy
title: Annualized loss expectancy
section: putting-a-number-on-breach-risk

Database worth \$600,000. A breach destroys 25% of its value, once every five years.

SLE and ALE?

???

- **SLE:** \$600,000 × 25% = **\$150,000**.
- **ALE:** SLE × annualized rate of occurrence (1 ÷ 5 = 0.2) = **\$30,000** a year.

## value-of-a-control
title: Annual value of a control
section: putting-a-number-on-breach-risk

A \$40,000-a-year control cuts annualized loss expectancy from \$90,000 to \$25,000.

Worth adopting?

???

**Yes, by \$25,000 a year.** \$90,000 - \$25,000 - \$40,000 = \$25,000.

A control is worth its cost when it lowers the annualized loss expectancy by more than it costs each year.

## data-classification-levels
title: Data classification levels
section: controls-over-confidential-and-personal-data

Four data classification levels, least to most harm

???

1. **Public:** none (marketing materials).
2. **Internal:** minor (internal memos).
3. **Confidential:** significant (unreleased financial statements).
4. **Restricted:** severe (personal data, health information, trade secrets).

Classification comes first, because it determines how the data must be protected.

## clear-purge-destroy
title: Clear, purge, and destroy
section: controls-over-confidential-and-personal-data

NIST media sanitization: three levels

???

- **Clear:** overwrites data so that **ordinary tools** cannot recover it.
- **Purge:** uses techniques, such as cryptographic erase or degaussing, that defeat even **laboratory** recovery.
- **Destroy:** shreds, disintegrates, or incinerates the media.

## sanitizing-solid-state-drives
title: Erasing solid-state drives
section: controls-over-confidential-and-personal-data

Solid-state drives: why degaussing and overwriting fail

???

- **Degaussing** erases magnetic media, and solid-state drives store data electronically, so it does nothing.
- **Overwriting** is unreliable, because the drive spreads data across spare memory blocks that ordinary overwriting cannot reach.

## crypto-shredding
title: Crypto-shredding
section: controls-over-confidential-and-personal-data

Crypto-shredding

???

**Destroying the encryption keys**, which makes the data unreadable without touching the media. It works only if:

1. The data was **encrypted from the start**.
2. The keys were **kept apart** from the data.

It is often the only practical method in the cloud, where the customer cannot reach the provider's drives.

## legal-hold-and-disposal-test
title: Records skipped by a deletion job
section: legal-holds

Files past retention under legal hold: a SOC 2® deviation?

???

**No**, as long as the disposal control provides for approved holds. A legal hold overrides the retention schedule until counsel releases it.

The hold covers only the records relevant to the matter, so other clients' files kept past the period would still be a deviation.

## confidentiality-criteria
title: Confidentiality criteria in SOC 2®
section: confidentiality-c1

Confidentiality criteria: C1.1 vs. C1.2

???

- **C1.1:** **identifying and maintaining** confidential information, including setting how long it is retained and protecting it until then.
- **C1.2:** **disposing** of it once its retention period ends.

## privacy-criteria-first-half
title: Privacy criteria P1 to P4
section: privacy-p1-p8

Privacy criteria P1 to P4: topics

???

- **P1:** notice.
- **P2:** choice and consent.
- **P3:** collection, only for the purposes identified.
- **P4:** use, retention, and disposal.

## privacy-criteria-second-half
title: Privacy criteria P5 to P8
section: privacy-p1-p8

Privacy criteria P5 to P8: topics

???

- **P5:** access, so that people can see and correct their information.
- **P6:** disclosure to third parties and breach notification.
- **P7:** quality (accurate, complete, and relevant).
- **P8:** monitoring and enforcement, including complaints.

## files-kept-past-retention
title: Client files kept too long
section: confidentiality-c1

Job deletes files at 90 days, yet some are eight months old, no legal hold.

Design deficiency or operating deviation?

???

An **operating deviation**. The control is suitably designed but was not performed. The auditor evaluates its effect on criterion **C1.2**, disposal of confidential information.

## erasure-recipients
title: Telling others about an erasure
section: walking-through-a-data-subject-request

GDPR erasure: whom else must the controller tell?

???

**Each recipient to whom it disclosed the data**, such as a vendor that mails its catalogs, unless that proves impossible or involves disproportionate effort. The same applies when it corrects data.
