---
chapter: isc-evaluating-the-system-description
---

## comparison-first-step
title: First step in the comparison
section: comparing-the-description-to-the-criteria

SOC 2®: first step before mapping a draft description

???

**Sets expectations** from its own understanding of the system. For SOC 2®, that means the vendors that belong under DC7, the incidents under DC4, and the changes under DC9.

Comparing the draft with those expectations is how omissions show up.

## four-description-misstatements
title: Kinds of description misstatement
section: comparing-the-description-to-the-criteria

SOC 2® description misstatements: four kinds

???

1. Inappropriate information
2. Omission of necessary information
3. A change without reasonable justification
4. Misstatement of fact

## advertising-claim
title: Advertising in a description
section: comparing-the-description-to-the-criteria

"Military-grade protection" in a SOC 2® description: kind of misstatement?

???

**Inappropriate information.** The claim cannot be objectively evaluated against any criterion, so management should delete it.

If management refuses, the service auditor modifies the opinion on the description and explains the claim in a paragraph.

## description-materiality
title: Materiality of a description misstatement
section: materiality-and-the-effect-on-the-report

Material system description misstatement: deciding question

???

Is there a **substantial likelihood** that the misstatement, alone or with others, would influence the judgments of the report's **specified parties**?

The answer is mostly qualitative, because the description is mostly narrative.

## material-omission-examples
title: Which omission is material
section: materiality-and-the-effect-on-the-report

Material SOC 2® omission: vendor's CSOCs or physical controls over encrypted tapes?

???

**The CSOCs for the back-office vendor.** Omitting the physical controls over the tapes is not material, because the encryption protects the data.

## qualified-vs-adverse-description
title: Qualified vs. adverse on the description
section: materiality-and-the-effect-on-the-report

SOC description misstatement: qualified vs. adverse

???

- **Qualified** ("except for"): the misstatement is confined to a specific part of the description.
- **Adverse:** it is also **pervasive**: not confined, a substantial part of the description, or fundamental to users' understanding.

## undisclosed-subservice-organization
title: Undisclosed subservice organization
section: materiality-and-the-effect-on-the-report

SOC 2®: undisclosed subservice organization. Why often pervasive?

???

It distorts the system components (DC3), the controls (DC5), and the subservice organization disclosures (DC7) **all at once**. A material and pervasive misstatement calls for an **adverse** opinion on the description.

## omitted-applicable-criterion
title: Omitted Trust Services criterion
section: materiality-and-the-effect-on-the-report

Refusal to add an applicable Trust Services criterion: response

???

**Disclaims an opinion or withdraws from the engagement.** Other material misstatements of the description lead to a qualified or adverse opinion instead.

## adverse-opinion-spillover
title: Effect of one opinion on the others
section: materiality-and-the-effect-on-the-report

SOC 2® description opinion qualified vs. adverse: effect on the other two

???

- **Qualified:** the others can still be unmodified, because each opinion is separate.
- **Adverse:** the SOC 2® guide says the others **should be adverse too**.

## intentional-misstatement
title: Intentional misstatement
section: intentional-misstatements

System description omission: effect of intent on materiality

???

It makes the omission **more likely to be material** than the same omission made by oversight, because the description was shaped to influence the users who rely on it.

## deliberate-omission-response
title: Response to a deliberate omission
section: intentional-misstatements

Deliberate description omission: what the auditor reconsiders

???

How far it can **rely on management's representations** and other evidence from management, whose integrity is now in doubt.

It considers **extending its procedures** or, if the doubt is serious enough, **withdrawing** where law or regulation permits.

## scope-limitation-vs-misstatement
title: Lost records behind a disclosure
section: scope-limitations-on-the-description

Four months of incident records lost: description misstatement?

???

**No, it is a scope limitation:** an unknown, not a known difference from the criteria. If the possible effects are:

- Material but confined to part of the description: **qualified** opinion.
- Material and pervasive: **disclaimer** of opinion.

## corrected-misstatement-vs-deviation
title: Corrected before the report is issued
section: when-management-corrects-the-description

SOC 2® Type 2: still reported after a fix, a description omission or deviations?

???

**The deviations.** The results of tests describe what happened during the period, and a later fix does not change that.

The corrected omission leaves no trace, because the opinion addresses the description as finally presented.

## overstated-backup-frequency
title: Overstated backup frequency
section: comparing-the-description-to-the-criteria

Description says hourly backups; they run every 24 hours.

Kind of misstatement?

???

**A misstatement of fact:** the description says a control operates in a way it does not.

It is **likely material**, because backup frequency determines how much data customers could lose.

## refusal-to-correct-backups
title: Refusal to correct the description
section: materiality-and-the-effect-on-the-report

SOC 2® description misstates only backup frequency, uncorrected.

Which opinion is modified?

???

The opinion on the **description**, usually **qualified** because the problem is confined to backups.

Separately, the service auditor evaluates whether the backups as they really run meet the availability commitments.

## missed-commitment-and-dc2
title: Missed commitment and DC2
section: solution

Is DC2 met if a disclosed uptime commitment was missed?

???

**Yes.** DC2 asks only that the principal commitments be disclosed, not that they were achieved.

The outage belongs in the description under DC4, and the service auditor evaluates the controls behind it separately.

## licensed-tool-inside-boundaries
title: Licensed software and the boundaries
section: solution

Licensed outage-reporting portal: inside the system boundaries?

???

**Yes.** It is how customers report outages and security problems, so it is needed to provide the service and meet the commitments. That the software belongs to another company does not move it outside.

## availability-computation
title: Measuring a missed availability commitment
section: solution

99.5% monthly availability commitment; 720-hour month; 18 hours down.

Actual availability, and downtime allowed?

???

Availability was **97.5%** (702 ÷ 720). The commitment allowed only **3.6 hours** (0.5% × 720).

At five times the downtime allowed, this is likely a significant failure to meet a commitment, which DC4 requires a SOC 2® description to disclose even when security was not involved.

## control-only-in-policy
title: Control that exists only in policy
section: solution

Described control never once performed: operating deviation?

???

**No, it is a misstatement of fact** in the description: a control that was never put in place cannot deviate.

The statement comes out, and the service auditor then judges whether the criterion is met without the control.

## identity-provider-cuec
title: Customers who use their own sign-in
section: solution

SOC 2® description: what to add if customers' own sign-in bypasses the app's MFA

???

A **complementary user entity control (CUEC)**: those customers enforce strong authentication, including multi-factor authentication, in their own identity provider. The provider's access controls depend on it.

## confined-refusal
title: Support console left out
section: conclusions-and-report-effect

SOC 2® description omits only a support console showing customer data, uncorrected.

Opinion on the description?

???

**Qualified.** The misstatement is material, because it bears directly on the commitment to restrict access to customer data. It is not pervasive, because it is confined to the support function.

## soc-1-services-to-cover
title: Services a SOC 1® description covers
section: a-shorter-soc-1-comparison-bear-co

SOC 1®: Grizzly files clients' sales taxes and sells them training videos.

Service to describe?

???

**The sales tax service**, because it creates liabilities that clients record. The description also needs a **control objective** for it, or the objectives are not reasonable in the circumstances.

A service with no effect on clients' accounting may stay out.

## it-general-control-objectives
title: IT objectives in a SOC 1® description
section: control-objectives-for-it-general-controls

SOC 1®, automated service: why access and program change objectives?

???

An automated control keeps working the same way only if no one can **change the program without authorization** or **reach the programs and data without permission**. If either fails, the automated controls under the business process objectives cannot be relied on.
