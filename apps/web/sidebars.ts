import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  farSidebar: [
    "far/index",
    {
      type: "category",
      label: "Foundations",
      items: [
        "far/foundations/introduction",
        "far/foundations/types-of-accounts",
        "far/foundations/adjusting-journal-entries",
        "far/foundations/conceptual-framework",
      ],
    },
    {
      type: "category",
      label: "Financial Statement Presentation",
      items: [
        "far/financial-statement-presentation/balance-sheet",
        "far/financial-statement-presentation/income-statement",
        "far/financial-statement-presentation/comprehensive-income",
        "far/financial-statement-presentation/statement-of-changes-in-stockholders-equity",
        "far/financial-statement-presentation/statement-of-cash-flows",
        "far/financial-statement-presentation/notes-to-financial-statements",
        "far/financial-statement-presentation/sample-financial-statements",
      ],
    },
    {
      type: "category",
      label: "Assets",
      items: [
        "far/assets/cash-and-receivables",
        "far/assets/inventory",
        "far/assets/property-plant-and-equipment",
        "far/assets/investments",
        "far/assets/intangible-assets",
      ],
    },
    {
      type: "category",
      label: "Liabilities",
      items: [
        "far/liabilities/current-liabilities",
        "far/liabilities/contingencies",
        "far/liabilities/commitments-and-warranties",
        "far/liabilities/long-term-liabilities-and-bonds",
      ],
    },
    {
      type: "category",
      label: "Account Reconciliations and Rollforwards",
      items: [
        "far/reconciliations/reconciliations-and-rollforwards",
        "far/reconciliations/reconciling-inventory-ppe-and-payables",
      ],
    },
    {
      type: "category",
      label: "Equity",
      items: ["far/equity/stockholders-equity", "far/equity/partnerships"],
    },
    {
      type: "category",
      label: "Special Topics and Transactions",
      items: [
        "far/special-topics-and-transactions/revenue-recognition",
        "far/special-topics-and-transactions/revenue-contract-costs-and-special-arrangements",
        "far/special-topics-and-transactions/lease-accounting",
        "far/special-topics-and-transactions/accounting-for-income-taxes",
        "far/special-topics-and-transactions/accounting-changes-and-error-corrections",
        "far/special-topics-and-transactions/subsequent-events",
        "far/special-topics-and-transactions/fair-value-measurement",
        "far/special-topics-and-transactions/business-combinations",
        "far/special-topics-and-transactions/consolidated-financial-statements",
        "far/special-topics-and-transactions/foreign-currency-issues",
      ],
    },
    {
      type: "category",
      label: "Specialized Reporting",
      items: [
        "far/specialized-reporting/not-for-profit-financial-statements",
        "far/specialized-reporting/not-for-profit-contributions",
        "far/specialized-reporting/nfp-statement-of-financial-position",
        "far/specialized-reporting/governmental-accounting",
        "far/specialized-reporting/modified-cash-basis",
        "far/specialized-reporting/public-company-reporting",
        "far/specialized-reporting/financial-ratio-analysis",
      ],
    },
  ],
  audSidebar: [
    "aud/index",
    {
      type: "category",
      label: "Ethics, Professional Responsibilities, and General Principles",
      items: [
        "aud/ethics-professional-responsibilities-and-general-principles/code-of-professional-conduct",
        "aud/ethics-professional-responsibilities-and-general-principles/sec-pcaob-and-other-independence-rules",
        "aud/ethics-professional-responsibilities-and-general-principles/independence-cases",
        "aud/ethics-professional-responsibilities-and-general-principles/professional-skepticism-and-professional-judgment",
        "aud/ethics-professional-responsibilities-and-general-principles/nature-and-scope-of-engagements",
        "aud/ethics-professional-responsibilities-and-general-principles/engagement-acceptance-and-terms",
        "aud/ethics-professional-responsibilities-and-general-principles/engagement-documentation",
        "aud/ethics-professional-responsibilities-and-general-principles/communication-with-management-and-governance",
        "aud/ethics-professional-responsibilities-and-general-principles/quality-management",
      ],
    },
    {
      type: "category",
      label: "Audit Planning and Risk Assessment",
      items: [
        "aud/audit-planning-and-risk-assessment/planning-the-audit",
        "aud/audit-planning-and-risk-assessment/financial-statement-assertions",
        "aud/audit-planning-and-risk-assessment/understanding-the-entity-and-its-environment",
        "aud/audit-planning-and-risk-assessment/materiality",
        "aud/audit-planning-and-risk-assessment/risk-assessment-procedures",
        "aud/audit-planning-and-risk-assessment/fraud-risk",
        "aud/audit-planning-and-risk-assessment/compliance-with-laws-and-regulations",
      ],
    },
    {
      type: "category",
      label: "Internal Control",
      items: [
        "aud/internal-control/coso-framework",
        "aud/internal-control/limitations-of-controls-and-management-override",
        "aud/internal-control/information-technology-controls",
        "aud/internal-control/business-processes-and-walkthroughs",
        "aud/internal-control/controls-in-business-processes",
        "aud/internal-control/risk-and-control-matrices",
        "aud/internal-control/soc-reports",
      ],
    },
    {
      type: "category",
      label: "Audit Evidence and Procedures",
      items: [
        "aud/audit-evidence-and-procedures/audit-evidence",
        "aud/audit-evidence-and-procedures/reliability-of-data-and-information",
        "aud/audit-evidence-and-procedures/tests-of-controls",
        "aud/audit-evidence-and-procedures/substantive-procedures",
        "aud/audit-evidence-and-procedures/analytical-procedures",
        "aud/audit-evidence-and-procedures/audit-data-analytics",
        "aud/audit-evidence-and-procedures/external-confirmations",
        "aud/audit-evidence-and-procedures/using-the-work-of-others",
        "aud/audit-evidence-and-procedures/group-audits",
      ],
    },
    {
      type: "category",
      label: "Audit Sampling",
      items: [
        "aud/audit-sampling/audit-sampling-concepts",
        "aud/audit-sampling/sampling-for-tests-of-controls",
        "aud/audit-sampling/sampling-for-substantive-tests",
      ],
    },
    {
      type: "category",
      label: "Auditing Specific Accounts and Transactions",
      items: [
        "aud/auditing-specific-accounts-and-transactions/auditing-cash-and-investments",
        "aud/auditing-specific-accounts-and-transactions/auditing-receivables-and-revenue",
        "aud/auditing-specific-accounts-and-transactions/auditing-inventory-and-cost-of-sales",
        "aud/auditing-specific-accounts-and-transactions/auditing-property-plant-and-equipment",
        "aud/auditing-specific-accounts-and-transactions/auditing-payables-and-expenses",
        "aud/auditing-specific-accounts-and-transactions/auditing-debt-and-equity",
        "aud/auditing-specific-accounts-and-transactions/auditing-accounting-estimates",
        "aud/auditing-specific-accounts-and-transactions/litigation-claims-and-assessments",
        "aud/auditing-specific-accounts-and-transactions/auditing-related-parties",
      ],
    },
    {
      type: "category",
      label: "Completing the Audit",
      items: [
        "aud/completing-the-audit-and-reporting/subsequent-events",
        "aud/completing-the-audit-and-reporting/going-concern",
        "aud/completing-the-audit-and-reporting/written-representations",
        "aud/completing-the-audit-and-reporting/misstatements-and-internal-control-deficiencies",
        "aud/completing-the-audit-and-reporting/communications-with-audit-committees",
      ],
    },
    {
      type: "category",
      label: "Audit Reporting",
      items: [
        "aud/completing-the-audit-and-reporting/forming-an-opinion-and-reporting",
        "aud/completing-the-audit-and-reporting/audit-reports-unmodified-and-modified-opinions",
        "aud/completing-the-audit-and-reporting/sample-audit-reports",
        "aud/completing-the-audit-and-reporting/sample-audit-letters",
        "aud/completing-the-audit-and-reporting/emphasis-of-matter-and-other-matter-paragraphs",
        "aud/completing-the-audit-and-reporting/reporting-on-internal-control",
        "aud/completing-the-audit-and-reporting/comparative-statements-and-consistency",
        "aud/completing-the-audit-and-reporting/other-information-in-audited-documents",
        "aud/completing-the-audit-and-reporting/supplementary-information",
        "aud/completing-the-audit-and-reporting/review-of-interim-financial-information",
        "aud/completing-the-audit-and-reporting/special-purpose-frameworks",
      ],
    },
    {
      type: "category",
      label: "Attestation and Review Engagements",
      items: [
        "aud/attestation-and-review-engagements/attestation-engagements",
        "aud/attestation-and-review-engagements/accounting-and-review-services",
        "aud/attestation-and-review-engagements/sample-accountant-reports",
        "aud/attestation-and-review-engagements/governmental-auditing",
        "aud/attestation-and-review-engagements/uniform-guidance-for-single-audits",
        "aud/attestation-and-review-engagements/reporting-on-compliance",
      ],
    },
  ],
  regSidebar: [
    "reg/index",
    {
      type: "category",
      label:
        "Ethics, Professional Responsibilities, and Federal Tax Procedures",
      items: [
        "reg/ethics-and-federal-tax-procedures/ethics-and-responsibilities-in-tax-practice",
        "reg/ethics-and-federal-tax-procedures/licensing-and-disciplinary-systems",
        "reg/ethics-and-federal-tax-procedures/federal-tax-procedures",
        "reg/ethics-and-federal-tax-procedures/legal-duties-and-responsibilities",
      ],
    },
    {
      type: "category",
      label: "Business Law",
      items: [
        "reg/business-law/agency",
        "reg/business-law/contracts",
        "reg/business-law/debtor-creditor-relationships",
        "reg/business-law/government-regulation-of-business",
        "reg/business-law/business-structures",
        "reg/business-law/sales-article-of-the-ucc",
      ],
    },
    {
      type: "category",
      label: "Federal Taxation of Property Transactions",
      items: [
        "reg/property-transactions/determination-of-basis",
        "reg/property-transactions/gains-and-losses",
        "reg/property-transactions/cost-recovery-depreciation-and-amortization",
        "reg/property-transactions/how-to-review-a-depreciation-schedule",
        "reg/property-transactions/reviewing-a-depreciation-schedule",
      ],
    },
    {
      type: "category",
      label: "Federal Taxation of Individuals",
      items: [
        "reg/taxation-of-individuals/gross-income",
        "reg/taxation-of-individuals/filing-status",
        "reg/taxation-of-individuals/adjustments-and-deductions",
        "reg/taxation-of-individuals/pass-through-entity-reporting",
        "reg/taxation-of-individuals/loss-limitations",
        "reg/taxation-of-individuals/tax-computation-and-credits",
        "reg/taxation-of-individuals/other-individual-taxes",
        "reg/taxation-of-individuals/how-to-review-form-1040",
        "reg/taxation-of-individuals/reviewing-form-1040",
      ],
    },
    {
      type: "category",
      label: "Federal Taxation of Entities",
      items: [
        "reg/taxation-of-entities/book-tax-differences",
        "reg/taxation-of-entities/sole-proprietorship",
        "reg/taxation-of-entities/general-partnership",
        "reg/taxation-of-entities/limited-partnership",
        "reg/taxation-of-entities/limited-liability-company",
        "reg/taxation-of-entities/c-corporation",
        "reg/taxation-of-entities/s-corporation",
        "reg/taxation-of-entities/reviewing-forms-1120-s-and-1065",
        "reg/taxation-of-entities/tax-exempt-organizations",
        "reg/taxation-of-entities/state-and-local-taxation",
        "reg/taxation-of-entities/venture-capital-and-emerging-growth-structures",
      ],
    },
  ],
  barSidebar: [
    "bar/index",
    {
      type: "category",
      label: "Business Analysis: Historical Analysis",
      items: [
        "bar/business-analysis-historical/financial-statement-analysis",
        "bar/business-analysis-historical/non-financial-and-non-gaap-measures",
        "bar/business-analysis-historical/managerial-and-cost-accounting",
        "bar/business-analysis-historical/costing-methods",
        "bar/business-analysis-historical/activity-based-and-variable-costing",
        "bar/business-analysis-historical/variance-analysis",
        "bar/business-analysis-historical/mix-yield-and-sales-variances",
      ],
    },
    {
      type: "category",
      label: "Business Analysis: Prospective Analysis",
      items: [
        "bar/business-analysis-prospective/budgeting-forecasting-and-projection",
        "bar/business-analysis-prospective/planning-techniques",
        "bar/business-analysis-prospective/sensitivity-scenarios-and-predictive-analytics",
        "bar/business-analysis-prospective/capital-structure",
        "bar/business-analysis-prospective/investment-alternatives",
        "bar/business-analysis-prospective/risk-management",
        "bar/business-analysis-prospective/working-capital-management",
        "bar/business-analysis-prospective/managing-receivables-inventory-and-payables",
        "bar/business-analysis-prospective/economic-and-market-influences",
      ],
    },
    {
      type: "category",
      label: "Technical Accounting: Assets, Revenue, and Compensation",
      items: [
        "bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets",
        "bar/technical-accounting-assets-and-revenue/internally-developed-software",
        "bar/technical-accounting-assets-and-revenue/revenue-recognition",
        "bar/technical-accounting-assets-and-revenue/stock-compensation",
        "bar/technical-accounting-assets-and-revenue/research-and-development-costs",
      ],
    },
    {
      type: "category",
      label: "Technical Accounting: Combinations, Derivatives, and Reporting",
      items: [
        "bar/technical-accounting-combinations-and-reporting/business-combinations",
        "bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements",
        "bar/technical-accounting-combinations-and-reporting/foreign-currency-translation",
        "bar/technical-accounting-combinations-and-reporting/foreign-currency-remeasurement-and-consolidation",
        "bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting",
        "bar/technical-accounting-combinations-and-reporting/leases",
        "bar/technical-accounting-combinations-and-reporting/public-company-reporting-topics",
        "bar/technical-accounting-combinations-and-reporting/employee-benefit-plans",
      ],
    },
    {
      type: "category",
      label: "Governmental Financial Statements",
      items: [
        "bar/governmental-financial-statements/government-wide-financial-statements",
        "bar/governmental-financial-statements/governmental-funds-financial-statements",
        "bar/governmental-financial-statements/proprietary-funds-financial-statements",
        "bar/governmental-financial-statements/fiduciary-funds-financial-statements",
        "bar/governmental-financial-statements/notes-to-financial-statements",
        "bar/governmental-financial-statements/managements-discussion-and-analysis",
        "bar/governmental-financial-statements/budgetary-comparison-reporting",
        "bar/governmental-financial-statements/required-supplementary-information",
        "bar/governmental-financial-statements/financial-reporting-entity",
      ],
    },
    {
      type: "category",
      label: "Governmental Transactions and Items",
      items: [
        "bar/governmental-transactions-and-items/deriving-government-wide-financial-statements",
        "bar/governmental-transactions-and-items/net-position-and-components",
        "bar/governmental-transactions-and-items/fund-balances-and-components",
        "bar/governmental-transactions-and-items/capital-assets-and-infrastructure",
        "bar/governmental-transactions-and-items/general-and-proprietary-long-term-liabilities",
        "bar/governmental-transactions-and-items/interfund-activity-and-transfers",
        "bar/governmental-transactions-and-items/nonexchange-revenue-transactions",
        "bar/governmental-transactions-and-items/expenditures-and-expenses",
        "bar/governmental-transactions-and-items/budgetary-accounting-and-encumbrances",
      ],
    },
  ],
  iscSidebar: [
    "isc/index",
    {
      type: "category",
      label: "Information Systems",
      items: [
        "isc/information-systems/it-infrastructure",
        "isc/information-systems/enterprise-and-accounting-information-systems",
        "isc/information-systems/availability",
        "isc/information-systems/change-management",
      ],
    },
    {
      type: "category",
      label: "Data Management",
      items: [
        "isc/data-management/data-management",
        "isc/data-management/relational-databases",
        "isc/data-management/normalization-and-database-review",
        "isc/data-management/sql-queries",
        "isc/data-management/sql-joins-and-query-review",
        "isc/data-management/business-process-models",
        "isc/data-management/reconciling-and-improving-processes",
      ],
    },
    {
      type: "category",
      label: "Regulations, Standards, and Frameworks",
      items: [
        "isc/regulations-standards-and-frameworks/regulations-standards-and-frameworks",
        "isc/regulations-standards-and-frameworks/nist-cis-and-cobit",
      ],
    },
    {
      type: "category",
      label: "Security",
      items: [
        "isc/security/threats-and-attacks",
        "isc/security/mitigation",
        "isc/security/security-testing",
      ],
    },
    {
      type: "category",
      label: "Confidentiality, Privacy, and Incident Response",
      items: [
        "isc/confidentiality-privacy-and-incident-response/confidentiality-and-privacy",
        "isc/confidentiality-privacy-and-incident-response/incident-response",
      ],
    },
    {
      type: "category",
      label: "System and Organization Controls (SOC) Engagements",
      items: [
        "isc/soc-engagements/planning-and-performing-soc-engagements",
        "isc/soc-engagements/the-system-description",
        "isc/soc-engagements/evaluating-the-system-description",
        "isc/soc-engagements/evaluating-soc-2-controls",
        "isc/soc-engagements/soc-2-control-cases",
        "isc/soc-engagements/reporting-on-soc-engagements",
      ],
    },
  ],
  tcpSidebar: [
    "tcp/index",
    {
      type: "category",
      label: "Individual Compliance and Tax Planning",
      items: [
        "tcp/individual-compliance-and-tax-planning/individual-compliance-and-tax-planning",
        "tcp/individual-compliance-and-tax-planning/health-accounts-deductions-and-estimated-tax",
        "tcp/individual-compliance-and-tax-planning/year-end-tax-planning",
        "tcp/individual-compliance-and-tax-planning/year-end-planning-for-investments-and-retirement",
      ],
    },
    {
      type: "category",
      label: "Passive Activity and At-Risk Loss Limitations",
      items: [
        "tcp/passive-activity-and-at-risk-loss-limitations/passive-activity-and-at-risk-loss-limitations",
      ],
    },
    {
      type: "category",
      label: "Gift Taxation",
      items: ["tcp/gift-taxation/gift-taxation"],
    },
    {
      type: "category",
      label: "Personal Financial Planning",
      items: ["tcp/personal-financial-planning/personal-financial-planning"],
    },
    {
      type: "category",
      label: "Entity Tax Compliance",
      items: [
        "tcp/entity-tax-compliance/c-corporations",
        "tcp/entity-tax-compliance/consolidated-returns",
        "tcp/entity-tax-compliance/intercompany-transactions-in-consolidated-returns",
        "tcp/entity-tax-compliance/s-corporations",
        "tcp/entity-tax-compliance/partnerships",
        "tcp/entity-tax-compliance/how-to-review-basis-schedules",
        "tcp/entity-tax-compliance/reviewing-basis-schedules",
        "tcp/entity-tax-compliance/trusts",
        "tcp/entity-tax-compliance/tax-exempt-organizations",
      ],
    },
    {
      type: "category",
      label: "Entity Tax Planning",
      items: [
        "tcp/entity-tax-planning/formation-and-liquidation",
        "tcp/entity-tax-planning/tax-planning-for-c-corporations",
        "tcp/entity-tax-planning/tax-planning-for-s-corporations",
        "tcp/entity-tax-planning/tax-planning-for-partnerships",
      ],
    },
    {
      type: "category",
      label: "Property Transactions (Disposition of Assets)",
      items: [
        "tcp/property-transactions/nontaxable-disposition-of-assets",
        "tcp/property-transactions/gains-and-losses-on-asset-disposition",
        "tcp/property-transactions/how-to-review-asset-disposition-schedules",
        "tcp/property-transactions/reviewing-asset-disposition-schedules",
        "tcp/property-transactions/related-party-transactions",
      ],
    },
  ],
};

export default sidebars;
