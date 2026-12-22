---
chapter: isc-evaluating-the-system-description
---

## comparison-first-step
title: First step in the comparison
section: comparing-the-description-to-the-criteria

When comparing management's draft system description with the criteria, what does the service auditor do before mapping the draft, and why?

???

**Sets expectations** from its own understanding of the system. For SOC 2®, that means the vendors that belong under DC7, the incidents under DC4, and the changes under DC9.

Comparing the draft with those expectations is how omissions show up.

## four-description-misstatements
title: Kinds of description misstatement
section: comparing-the-description-to-the-criteria

What four kinds of description misstatement does the SOC 2® guide list?

???

1. Inappropriate information
2. Omission of necessary information
3. A change without reasonable justification
4. Misstatement of fact

## advertising-claim
title: Advertising in a description
section: comparing-the-description-to-the-criteria

A draft SOC 2® description says the system has "unmatched, military-grade protection." Which kind of description misstatement is this, and why?

???

**Inappropriate information.** The claim cannot be objectively evaluated against any criterion, so management should delete it.

If management refuses, the service auditor modifies the opinion on the description and explains the claim in a paragraph.

## description-materiality
title: Materiality of a description misstatement
section: materiality-and-the-effect-on-the-report

What question decides whether a misstatement in a system description is material?

???

Is there a **substantial likelihood** that the misstatement, alone or with others, would influence the judgments of the report's **specified parties**?

The answer is mostly qualitative, because the description is mostly narrative.

## material-omission-examples
title: Which omission is material
section: materiality-and-the-effect-on-the-report

Which omission from a SOC 2® description is material: the CSOCs for a carved-out vendor that runs the back office, or the physical controls over a site that stores encrypted backup tapes?

???

**The CSOCs for the back-office vendor.** Omitting the physical controls over the tapes is not material, because the encryption protects the data.

## qualified-vs-adverse-description
title: Qualified vs. adverse on the description
section: materiality-and-the-effect-on-the-report

Management refuses to correct a material misstatement in the system description. When is the opinion on the description qualified, and when is it adverse?

???

- **Qualified** ("except for"): the misstatement is confined to a specific part of the description.
- **Adverse:** it is also **pervasive**: not confined, a substantial part of the description, or fundamental to users' understanding.

## undisclosed-subservice-organization
title: Undisclosed subservice organization
section: materiality-and-the-effect-on-the-report

Management refuses to disclose a subservice organization in its SOC 2® description. Why is this misstatement often pervasive, and what opinion on the description would follow?

???

It distorts the system components (DC3), the controls (DC5), and the subservice organization disclosures (DC7) **all at once**. A material and pervasive misstatement calls for an **adverse** opinion on the description.

## omitted-applicable-criterion
title: Omitted Trust Services criterion
section: materiality-and-the-effect-on-the-report

Management leaves out a Trust Services criterion that applies to its system and refuses to add it. What does the service auditor do?

???

**Disclaims an opinion or withdraws from the engagement.** Other material misstatements of the description lead to a qualified or adverse opinion instead.

## adverse-opinion-spillover
title: Effect of one opinion on the others
section: materiality-and-the-effect-on-the-report

A SOC 2® Type 2 report gives opinions on the description, design, and operating effectiveness. What happens to the other two if the opinion on the description is qualified, and what if it is adverse?

???

- **Qualified:** the others can still be unmodified, because each opinion is separate.
- **Adverse:** the SOC 2® guide says the others **should be adverse too**.

## intentional-misstatement
title: Intentional misstatement
section: intentional-misstatements

Management deletes a system incident from the draft description to protect contract renewals. How does intent affect whether the omission is material?

???

It makes the omission **more likely to be material** than the same omission made by oversight, because the description was shaped to influence the users who rely on it.

## deliberate-omission-response
title: Response to a deliberate omission
section: intentional-misstatements

Management deliberately left an incident out of its system description. Beyond the omission itself, what does the service auditor reconsider, and what further steps might it take?

???

How far it can **rely on management's representations** and other evidence from management, whose integrity is now in doubt.

It considers **extending its procedures** or, if the doubt is serious enough, **withdrawing** where law or regulation permits.

## scope-limitation-vs-misstatement
title: Lost records behind a disclosure
section: scope-limitations-on-the-description

Four months of help desk records were lost, and no other evidence shows whether the incident disclosures are complete. Is this a description misstatement, and which opinions can result?

???

**No, it is a scope limitation:** an unknown, not a known difference from the criteria. If the possible effects are:

- Material but confined to part of the description: **qualified** opinion.
- Material and pervasive: **disclaimer** of opinion.

## corrected-misstatement-vs-deviation
title: Corrected before the report is issued
section: when-management-corrects-the-description

Before a SOC 2® Type 2 report is issued, management corrects an omission in the description and fixes a control that had deviations. Which of the two does the service auditor's report still mention?

???

**The deviations.** The results of tests describe what happened during the period, and a later fix does not change that.

The corrected omission leaves no trace, because the opinion addresses the description as finally presented.

## overstated-backup-frequency
title: Overstated backup frequency
section: comparing-the-description-to-the-criteria

A draft description says customer data is backed up hourly. Backups actually run every 24 hours. What kind of description misstatement is this, and is it likely to be material?

???

**A misstatement of fact:** the description says a control operates in a way it does not.

It is **likely material**, because backup frequency determines how much data customers could lose.

## refusal-to-correct-backups
title: Refusal to correct the description
section: materiality-and-the-effect-on-the-report

Management will not correct a material misstatement about how often backups run. The rest of its SOC 2® description is accurate. Which opinion is modified, and what does the service auditor evaluate separately?

???

The opinion on the **description**, usually **qualified** because the problem is confined to backups.

Separately, the service auditor evaluates whether the backups as they really run meet the availability commitments.

## missed-commitment-and-dc2
title: Missed commitment and DC2
section: solution

A provider's SOC 2® description states its uptime commitment, but an outage caused it to miss that commitment. Is DC2, on service commitments, still met?

???

**Yes.** DC2 asks only that the principal commitments be disclosed, not that they were achieved.

The outage belongs in the description under DC4, and the service auditor evaluates the controls behind it separately.

## licensed-tool-inside-boundaries
title: Licensed software and the boundaries
section: solution

Customers report outages through a help desk portal that Kodiak licenses from another software company. Is the portal inside the boundaries of Kodiak's system?

???

**Yes.** It is how customers report outages and security problems, so it is needed to provide the service and meet the commitments. That the software belongs to another company does not move it outside.

## availability-computation
title: Measuring a missed availability commitment
section: solution

Koala Co. commits to 99.5% availability each month. In a 30-day month (720 hours), its platform was down for 18 hours. What was its availability, and how much downtime did the commitment allow?

???

Availability was **97.5%** (702 ÷ 720). The commitment allowed only **3.6 hours** (0.5% × 720).

At five times the downtime allowed, this is likely a significant failure to meet a commitment, which DC4 requires a SOC 2® description to disclose even when security was not involved.

## control-only-in-policy
title: Control that exists only in policy
section: solution

A SOC 2® description says the network team reviews firewall rules every month. The review is written into policy, but it has never been performed. Is this an operating deviation?

???

**No, it is a misstatement of fact** in the description: a control that was never put in place cannot deviate.

The statement comes out, and the service auditor then judges whether the criterion is met without the control.

## identity-provider-cuec
title: Customers who use their own sign-in
section: solution

Some customers sign in to a provider's application through their own identity provider, which bypasses the application's multi-factor authentication. What should the provider's SOC 2® description add?

???

A **complementary user entity control (CUEC)**: those customers enforce strong authentication, including multi-factor authentication, in their own identity provider. The provider's access controls depend on it.

## confined-refusal
title: Support console left out
section: conclusions-and-report-effect

Management refuses to include its support console in the system boundaries, though 15 agents use it to view customer data. The rest of the SOC 2® description meets the criteria. What is the opinion on the description?

???

**Qualified.** The misstatement is material, because it bears directly on the commitment to restrict access to customer data. It is not pervasive, because it is confined to the support function.

## soc-1-services-to-cover
title: Services a SOC 1® description covers
section: a-shorter-soc-1-comparison-bear-co

Grizzly Inc. calculates and files sales taxes for its clients, and it also sells them training videos. Which service must its SOC 1® description cover, and what else must be included for that service?

???

**The sales tax service**, because it creates liabilities that clients record. The description also needs a **control objective** for it, or the objectives are not reasonable in the circumstances.

A service with no effect on clients' accounting may stay out.

## it-general-control-objectives
title: IT objectives in a SOC 1® description
section: control-objectives-for-it-general-controls

Why does the SOC 1® description of a heavily automated service usually need control objectives for logical access and program changes?

???

An automated control keeps working the same way only if no one can **change the program without authorization** or **reach the programs and data without permission**. If either fails, the automated controls under the business process objectives cannot be relied on.
