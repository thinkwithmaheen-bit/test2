// ─────────────────────────────────────────────────
//  Constants & Data
// ─────────────────────────────────────────────────
const STORAGE_KEY = "caRevisionTracker.v1";
const REVISION_DAYS = [1, 7, 21, 30];

const FINAL_SUBJECT_OPTIONS = [
  { value: "Financial Reporting", label: "Financial Reporting (FR)" },
  { value: "Advanced Financial Management", label: "Advanced Financial Management (AFM)" },
  { value: "Advanced Auditing, Assurance and Professional Ethics", label: "Advanced Auditing, Assurance and Professional Ethics" },
  { value: "Direct Tax Laws & International Taxation", label: "Direct Tax Laws & International Taxation (DT)" },
  { value: "Indirect Tax Laws", label: "Indirect Tax Laws (IDT)" },
  { value: "Integrated Business Solutions", label: "Integrated Business Solutions (IBS)" },
];
const INTERMEDIATE_SUBJECT_OPTIONS = [
  { value: "Advanced Accounting", label: "Advanced Accounting" },
  { value: "Corporate and Other Laws", label: "Corporate and Other Laws" },
  { value: "Taxation (Section A: Income-tax Law)", label: "Taxation (Section A: Income-tax Law)" },
  { value: "Taxation (Section B: Goods and Services Tax)", label: "Taxation (Section B: Goods and Services Tax)" },
  { value: "Cost and Management Accounting", label: "Cost and Management Accounting" },
  { value: "Auditing and Ethics", label: "Auditing and Ethics" },
  { value: "Financial Management", label: "Financial Management" },
  { value: "Strategic Management", label: "Strategic Management" },
];

const STANDARD_DETAILS = {
  "AS 1": "Disclosure of Accounting Policies",
  "AS 2": "Valuation of Inventories",
  "AS 3": "Cash Flow Statements",
  "AS 4": "Contingencies and Events Occurring After the Balance Sheet Date",
  "AS 5": "Net Profit or Loss for the Period, Prior Period Items and Changes in Accounting Policies",
  "AS 7": "Construction Contracts",
  "AS 9": "Revenue Recognition",
  "AS 10": "Property, Plant and Equipment",
  "AS 11": "The Effects of Changes in Foreign Exchange Rates",
  "AS 12": "Accounting for Government Grants",
  "AS 13": "Accounting for Investments",
  "AS 14": "Accounting for Amalgamations",
  "AS 15": "Employee Benefits",
  "AS 16": "Borrowing Costs",
  "AS 17": "Segment Reporting",
  "AS 18": "Related Party Disclosures",
  "AS 19": "Leases",
  "AS 20": "Earnings Per Share",
  "AS 21": "Consolidated Financial Statements",
  "AS 22": "Accounting for Taxes on Income",
  "AS 23": "Accounting for Investments in Associates in Consolidated Financial Statements",
  "AS 24": "Discontinuing Operations",
  "AS 25": "Interim Financial Reporting",
  "AS 26": "Intangible Assets",
  "AS 27": "Financial Reporting of Interests in Joint Ventures",
  "AS 28": "Impairment of Assets",
  "AS 29": "Provisions, Contingent Liabilities and Contingent Assets",
  "Ind AS 1": "Presentation of Financial Statements",
  "Ind AS 7": "Statement of Cash Flows",
  "Ind AS 8": "Accounting Policies, Changes in Accounting Estimates and Errors",
  "Ind AS 10": "Events after the Reporting Period",
  "Ind AS 12": "Income Taxes",
  "Ind AS 16": "Property, Plant and Equipment",
  "Ind AS 19": "Employee Benefits",
  "Ind AS 20": "Accounting for Government Grants and Disclosure of Government Assistance",
  "Ind AS 21": "The Effects of Changes in Foreign Exchange Rates",
  "Ind AS 23": "Borrowing Costs",
  "Ind AS 24": "Related Party Disclosures",
  "Ind AS 27": "Separate Financial Statements",
  "Ind AS 28": "Investments in Associates and Joint Ventures",
  "Ind AS 32": "Financial Instruments: Presentation",
  "Ind AS 33": "Earnings per Share",
  "Ind AS 34": "Interim Financial Reporting",
  "Ind AS 36": "Impairment of Assets",
  "Ind AS 37": "Provisions, Contingent Liabilities and Contingent Assets",
  "Ind AS 38": "Intangible Assets",
  "Ind AS 40": "Investment Property",
  "Ind AS 41": "Agriculture",
  "Ind AS 101": "First-time Adoption of Indian Accounting Standards",
  "Ind AS 102": "Share Based Payment",
  "Ind AS 103": "Business Combinations",
  "Ind AS 105": "Non-current Assets Held for Sale and Discontinued Operations",
  "Ind AS 107": "Financial Instruments: Disclosures",
  "Ind AS 108": "Operating Segments",
  "Ind AS 109": "Financial Instruments",
  "Ind AS 110": "Consolidated Financial Statements",
  "Ind AS 111": "Joint Arrangements",
  "Ind AS 112": "Disclosure of Interests in Other Entities",
  "Ind AS 113": "Fair Value Measurement",
  "Ind AS 115": "Revenue from Contracts with Customers",
  "Ind AS 116": "Leases",
  "SA 220": "Quality Control for an Audit of Financial Statements",
  "SA 200": "Overall Objectives of the Independent Auditor and the Conduct of an Audit in Accordance with Standards on Auditing",
  "SA 210": "Agreeing the Terms of Audit Engagements",
  "SA 230": "Audit Documentation",
  "SA 240": "The Auditor's Responsibilities Relating to Fraud in an Audit of Financial Statements",
  "SA 250": "Consideration of Laws and Regulations in an Audit of Financial Statements",
  "SA 260": "Communication with Those Charged with Governance",
  "SA 265": "Communicating Deficiencies in Internal Control to Those Charged with Governance and Management",
  "SA 299": "Joint Audit of Financial Statements",
  "SA 300": "Planning an Audit of Financial Statements",
  "SA 315": "Identifying and Assessing the Risks of Material Misstatement",
  "SA 320": "Materiality in Planning and Performing an Audit",
  "SA 330": "The Auditor's Responses to Assessed Risks",
  "SA 402": "Audit Considerations Relating to an Entity Using a Service Organisation",
  "SA 450": "Evaluation of Misstatements Identified During the Audit",
  "SA 500": "Audit Evidence",
  "SA 501": "Audit Evidence - Specific Considerations for Selected Items",
  "SA 505": "External Confirmations",
  "SA 510": "Initial Audit Engagements - Opening Balances",
  "SA 520": "Analytical Procedures",
  "SA 530": "Audit Sampling",
  "SA 540": "Auditing Accounting Estimates, Including Fair Value Accounting Estimates and Related Disclosures",
  "SA 550": "Related Parties",
  "SA 560": "Subsequent Events",
  "SA 570": "Going Concern",
  "SA 580": "Written Representations",
  "SA 600": "Using the Work of Another Auditor",
  "SA 610": "Using the Work of Internal Auditors",
  "SA 620": "Using the Work of an Auditor's Expert",
  "SA 700": "Forming an Opinion and Reporting on Financial Statements",
  "SA 701": "Communicating Key Audit Matters in the Independent Auditor's Report",
  "SA 705": "Modifications to the Opinion in the Independent Auditor's Report",
  "SA 706": "Emphasis of Matter Paragraphs and Other Matter Paragraphs in the Independent Auditor's Report",
  "SA 710": "Comparative Information - Corresponding Figures and Comparative Financial Statements",
  "SA 720": "The Auditor's Responsibility in Relation to Other Information",
  "SA 800": "Special Considerations - Audits of Financial Statements Prepared in Accordance with Special Purpose Frameworks",
  "SA 805": "Special Considerations - Audits of Single Financial Statements and Specific Elements, Accounts or Items of a Financial Statement",
  "SA 810": "Engagements to Report on Summary Financial Statements",
  "SQC 1": "Quality Control for Firms that Perform Audits and Reviews of Historical Financial Information and Other Assurance and Related Services Engagements",
  "SRS 4400": "Engagements to Perform Agreed-upon Procedures Regarding Financial Information",
  "SRS 4410": "Compilation Engagements",
  "SRE 2400": "Engagements to Review Historical Financial Statements",
  "SRE 2410": "Review of Interim Financial Information Performed by the Independent Auditor of the Entity",
  "SAE 3400": "The Examination of Prospective Financial Information",
  "SAE 3402": "Assurance Reports on Controls at a Service Organisation",
  "SAE 3420": "Assurance Engagements to Report on the Compilation of Pro Forma Financial Information Included in a Prospectus",
};

const FINAL_SYLLABUS = {
  "Financial Reporting": [
    "Introduction to Indian Accounting Standards",
    "Conceptual Framework for Financial Reporting under Indian Accounting Standards (Ind AS)",
    "Ind AS on Presentation of Items in the Financial Statements",
    "Ind AS on Measurement based on Accounting Policies",
    "Ind AS on Assets of the Financial Statements",
    "Ind AS on Liabilities of the Financial Statements",
    "Ind AS on Items impacting the Financial Statements",
    "Ind AS on Disclosures in the Financial Statements",
    "Ind AS 115 Revenue from Contracts with Customers",
    "Other Indian Accounting Standards",
    "Accounting and Reporting of Financial Instruments",
    "Ind AS 103 Business Combinations",
    "Consolidated and Separate Financial Statements of Group Entities",
    "Ind AS 101 First-time Adoption of Indian Accounting Standards",
    "Analysis of Financial Statements",
    "Professional and Ethical Duty of a Chartered Accountant",
    "Accounting and Technology",
  ],
  "Advanced Financial Management": [
    "Financial Policy and Corporate Strategy",
    "Risk Management",
    "Advanced Capital Budgeting Decisions",
    "Security Analysis",
    "Security Valuation",
    "Portfolio Management",
    "Securitization",
    "Mutual Fund",
    "Derivatives Analysis and Valuation",
    "Foreign Exchange Exposure and Risk Management",
    "International Financial Management",
    "Interest Rate Risk Management",
    "Business Valuation",
    "Mergers, Acquisitions and Corporate Restructuring",
    "Startup Finance",
  ],
  "Advanced Auditing, Assurance and Professional Ethics": [
    "Quality Control",
    "General Auditing Principles and Auditors Responsibilities",
    "Audit Planning, Strategy, and Execution",
    "Materiality, Risk Assessment and Internal Control",
    "Audit Evidence",
    "Completion and Review",
    "Reporting",
    "Specialised Areas",
    "Related Services",
    "Review of Financial Information",
    "Prospective Financial Information and Other Assurance Services",
    "Digital Auditing and Assurance",
    "Group Audits",
    "Special Features of Audit of Banks & NBFCs",
    "Overview of Audit of Public Sector Undertakings",
    "Internal Audit",
    "Due Diligence, Investigation and Forensic Accounting",
    "Emerging Areas",
    "Professional Ethics and Liabilities of Auditors",
  ],
  "Direct Tax Laws & International Taxation": [
    "Comprehensive computation of income-tax liabilities of companies and other entities under alternative tax regimes",
    "Special Provisions relating to charitable and religious trusts, political parties, business trusts, securitisation trusts, investment funds and other funds/trusts",
    "Anti-avoidance provisions under the Act",
    "Provisions to address tax challenges on digitalization",
    "Tax Administration and Appellate Mechanism: Deduction, Collection and Recovery of Tax",
    "Tax Administration and Appellate Mechanism: Income-tax Authorities",
    "Assessment Procedures",
    "Appeals and Revision; and Dispute Resolution",
    "Provisions to counteract unethical tax practices",
    "Miscellaneous Provisions",
    "Tax Audit and Ethical Compliances",
    "International Taxation: Taxation of cross border transactions and Non-resident taxation",
    "Other Aspects of International Taxation",
  ],
  "Indirect Tax Laws": [
    "Goods and Services Tax (GST) Law: Levy and collection of CGST and IGST",
    "Goods and Services Tax (GST) Law: Procedures under GST",
    "Goods and Services Tax (GST) Law: Refunds",
    "Goods and Services Tax (GST) Law: Job work",
    "Goods and Services Tax (GST) Law: Liability to pay in certain cases",
    "Goods and Services Tax (GST) Law: Administration of GST; Assessment and Audit",
    "Goods and Services Tax (GST) Law: Inspection, Search, Seizure and Arrest",
    "Goods and Services Tax (GST) Law: Demand and Recovery; Offences and Penalties",
    "Goods and Services Tax (GST) Law: Appeals and Revision",
    "Goods and Services Tax (GST) Law: Advance Ruling",
    "Goods and Services Tax (GST) Law: Ethics under GST",
    "Goods and Services Tax (GST) Law: Other provisions",
    "Customs Law as contained in the Customs Act, 1962 and the Customs Tariff Act, 1975",
    "Foreign Trade Policy",
  ],
  "Integrated Business Solutions": [
    "Financial Reporting",
    "Advanced Financial Management",
    "Advanced Auditing, Assurance and Professional Ethics",
    "Direct Tax Laws & International Taxation",
    "Indirect Tax Laws",
    "Corporate and Economic Laws",
    "Strategic Cost & Performance Management",
  ],
};

const INTERMEDIATE_SYLLABUS = {
  "Advanced Accounting": [
    "Introduction to Accounting Standards",
    "Framework for Preparation and Presentation of Financial Statements",
    "Applicability of Accounting Standards",
    "Presentation and Disclosures Based Accounting Standards",
    "Assets Based Accounting Standards",
    "Liabilities Based Accounting Standards",
    "Accounting Standards Based on Items Impacting Financial Statement",
    "Revenue Based Accounting Standards",
    "Other Accounting Standards",
    "Accounting Standards for Consolidated Financial Statement",
    "Financial Statements of Companies",
    "Buyback of Securities",
    "Amalgamation of Companies",
    "Internal Reconstruction",
    "Accounting for Branches including Foreign Branches",
  ],
  "Corporate and Other Laws": [
    "Part I: Preliminary",
    "Part I: Incorporation of Company and Matters Incidental Thereto",
    "Part I: Prospectus and Allotment of Securities",
    "Part I: Share Capital and Debentures",
    "Part I: Acceptance of Deposits by Companies",
    "Part I: Registration of Charges",
    "Part I: Management and Administration",
    "Part I: Declaration and Payment of Dividend",
    "Part I: Accounts of Companies",
    "Part I: Audit and Auditors",
    "Part I: Companies Incorporated Outside India",
    "Part I: The Limited Liability Partnership Act, 2008",
    "Part II: The General Clauses Act, 1897",
    "Part II: Interpretation of Statutes",
    "Part II: The Foreign Exchange Management Act, 1999",
  ],
  "Taxation (Section A: Income-tax Law)": [
    "Basic Concepts",
    "Residence and Scope of Total Income",
    "Heads of Income",
    "Income of Other Persons Included in Assessee's Total Income",
    "Aggregation of Income, Set-Off and Carry Forward of Losses",
    "Deductions from Gross Total Income",
    "Advance Tax, Tax Deduction at Source and Tax Collection at Source",
    "Provisions for Filing Return of Income and Self Assessment",
    "Income Tax Liability - Computation and Optimisation",
  ],
  "Taxation (Section B: Goods and Services Tax)": [
    "GST in India - An Introduction",
    "Supply under GST",
    "Charge of GST",
    "Place of Supply",
    "Exemptions from GST",
    "Time of Supply",
    "Value of Supply",
    "Input Tax Credit",
    "Registration",
    "Tax Invoice; Credit and Debit Notes",
    "Accounts and Records",
    "E-Way Bill",
    "Payment of Tax",
    "Tax Deduction at Source and Collection of Tax at Source",
    "Returns",
  ],
  "Cost and Management Accounting": [
    "Introduction to Cost and Management Accounting",
    "Material Cost",
    "Employee Cost and Direct Expenses",
    "Overheads: Absorption Costing Method",
    "Activity Based Costing",
    "Cost Sheet",
    "Cost Accounting Systems",
    "Unit and Batch Costing",
    "Job Costing",
    "Process and Operation Costing",
    "Joint Products and By Products",
    "Service Costing",
    "Standard Costing",
    "Marginal Costing",
    "Budget and Budgetary Control",
  ],
  "Auditing and Ethics": [
    "Nature, Objective and Scope of Audit",
    "Audit Strategy, Audit Planning and Audit Programme",
    "Risk Assessment and Internal Control",
    "Audit Evidence",
    "Audit of Items of Financial Statements",
    "Audit Documentation",
    "Completion and Review",
    "Audit Report",
    "Special Features of Audit of Different Type of Entities",
    "Audit of Banks",
    "Ethics and Terms of Audit Engagements",
  ],
  "Financial Management": [
    "Scope and Objectives of Financial Management",
    "Types of Financing",
    "Financial Analysis and Planning - Ratio Analysis",
    "Cost of Capital",
    "Financing Decisions - Capital Structure",
    "Financing Decisions - Leverages",
    "Investment Decisions",
    "Dividend Decision",
    "Management of Working Capital",
  ],
  "Strategic Management": [
    "Introduction to Strategic Management",
    "Strategic Analysis: External Environment",
    "Strategic Analysis: Internal Environment",
    "Strategic Choices",
    "Strategy Implementation and Evaluation",
  ],
};

const FINAL_CHAPTER_STANDARDS = {
  "Financial Reporting": {
    "Ind AS on Presentation of Items in the Financial Statements": { label: "IND AS", options: ["Ind AS 1", "Ind AS 7", "Ind AS 34"] },
    "Ind AS on Measurement based on Accounting Policies": { label: "IND AS", options: ["Ind AS 8", "Ind AS 10", "Ind AS 113"] },
    "Ind AS on Assets of the Financial Statements": { label: "IND AS", options: ["Ind AS 2", "Ind AS 16", "Ind AS 23", "Ind AS 36", "Ind AS 38", "Ind AS 40", "Ind AS 105", "Ind AS 116"] },
    "Ind AS on Liabilities of the Financial Statements": { label: "IND AS", options: ["Ind AS 19", "Ind AS 37"] },
    "Ind AS on Items impacting the Financial Statements": { label: "IND AS", options: ["Ind AS 12", "Ind AS 21"] },
    "Ind AS on Disclosures in the Financial Statements": { label: "IND AS", options: ["Ind AS 24", "Ind AS 33", "Ind AS 108"] },
    "Other Ind AS": { label: "IND AS", options: ["Ind AS 20", "Ind AS 41", "Ind AS 102"] },
    "Ind AS 115 Revenue from Contracts with Customers": { label: "IND AS", options: ["Ind AS 115"] },
    "Other Indian Accounting Standards": { label: "IND AS", options: ["Ind AS 41", "Ind AS 20", "Ind AS 102"] },
    "Accounting and Reporting of Financial Instruments": { label: "IND AS", options: ["Ind AS 32", "Ind AS 107", "Ind AS 109"] },
    "Ind AS 103 Business Combinations": { label: "IND AS", options: ["Ind AS 103"] },
    "Consolidated and Separate Financial Statements of Group Entities": { label: "IND AS", options: ["Ind AS 103", "Ind AS 27", "Ind AS 28", "Ind AS 110", "Ind AS 111", "Ind AS 112"] },
    "Ind AS 101 First-time Adoption of Indian Accounting Standards": { label: "IND AS", options: ["Ind AS 101"] },
  },
  "Advanced Auditing, Assurance and Professional Ethics": {
    "Quality Control": { label: "SA / SQC", options: ["SQC 1", "SA 220"] },
    "General Auditing Principles and Auditors Responsibilities": { label: "SA", options: ["SA 240", "SA 250", "SA 260", "SA 299", "SA 402"] },
    "Audit Planning, Strategy, and Execution": { label: "SA", options: ["SA 300", "SA 450", "SA 520", "SA 540", "SA 610", "SA 620"] },
    "Materiality, Risk Assessment and Internal Control": { label: "SA", options: ["SA 265", "SA 330"] },
    "Audit Evidence": { label: "SA", options: ["SA 500", "SA 501", "SA 505", "SA 510", "SA 530", "SA 550"] },
    "Completion and Review": { label: "SA", options: ["SA 560", "SA 570", "SA 580"] },
    "Reporting": { label: "SA", options: ["SA 700", "SA 701", "SA 705", "SA 706", "SA 710", "SA 720"] },
    "Specialised Areas": { label: "SA", options: ["SA 800", "SA 805", "SA 810"] },
    "Related Services": { label: "SRS", options: ["SRS 4400", "SRS 4410"] },
    "Review of Financial Information": { label: "SRE", options: ["SRE 2400", "SRE 2410"] },
    "Prospective Financial Information and Other Assurance Services": { label: "SAE", options: ["SAE 3400", "SAE 3420", "SAE 3402"] },
    "Group Audits": { label: "SA", options: ["SA 600"] },
    "Special Features of Audit of Banks & NBFCs": { label: "SA", options: ["SA 540", "SA 610", "SA 620"] },
  },
};

const INTERMEDIATE_CHAPTER_STANDARDS = {
  "Advanced Accounting": {
    "Presentation and Disclosures Based Accounting Standards": { label: "AS", options: ["AS 1", "AS 3", "AS 17", "AS 18", "AS 20", "AS 24", "AS 25"] },
    "Assets Based Accounting Standards": { label: "AS", options: ["AS 2", "AS 10", "AS 13", "AS 16", "AS 19", "AS 26", "AS 28"] },
    "Liabilities Based Accounting Standards": { label: "AS", options: ["AS 15", "AS 29"] },
    "Accounting Standards Based on Items Impacting Financial Statement": { label: "AS", options: ["AS 4", "AS 5", "AS 11", "AS 22"] },
    "Revenue Based Accounting Standards": { label: "AS", options: ["AS 7", "AS 9"] },
    "Other Accounting Standards": { label: "AS", options: ["AS 12", "AS 14"] },
    "Accounting Standards for Consolidated Financial Statement": { label: "AS", options: ["AS 21", "AS 23", "AS 27"] },
  },
  "Auditing and Ethics": {
    "Nature, Objective and Scope of Audit": { label: "SA", options: ["SA 200"] },
    "Audit Strategy, Audit Planning and Audit Programme": { label: "SA", options: ["SA 300"] },
    "Risk Assessment and Internal Control": { label: "SA", options: ["SA 315", "SA 320", "SA 330"] },
    "Audit Evidence": { label: "SA", options: ["SA 500", "SA 501", "SA 505", "SA 520", "SA 530"] },
    "Audit of Items of Financial Statements": { label: "SA", options: ["SA 510", "SA 540", "SA 550", "SA 560", "SA 570", "SA 580"] },
    "Audit Documentation": { label: "SA", options: ["SA 230"] },
    "Completion and Review": { label: "SA", options: ["SA 560", "SA 570", "SA 580"] },
    "Audit Report": { label: "SA", options: ["SA 700", "SA 705", "SA 706", "SA 710"] },
    "Special Features of Audit of Different Type of Entities": { label: "SA", options: ["SA 250", "SA 299", "SA 402", "SA 600"] },
    "Audit of Banks": { label: "SA", options: ["SA 240", "SA 505", "SA 540", "SA 620"] },
    "Ethics and Terms of Audit Engagements": { label: "SA", options: ["SA 210", "SA 220", "SA 260"] },
  },
};

const COURSE_DATA = {
  Final: { subjectOptions: FINAL_SUBJECT_OPTIONS, syllabus: FINAL_SYLLABUS, chapterStandards: FINAL_CHAPTER_STANDARDS },
  Intermediate: { subjectOptions: INTERMEDIATE_SUBJECT_OPTIONS, syllabus: INTERMEDIATE_SYLLABUS, chapterStandards: INTERMEDIATE_CHAPTER_STANDARDS },
};

const CUSTOM_CHAPTER_VALUE = "__custom__";

// ─────────────────────────────────────────────────
//  State
// ─────────────────────────────────────────────────
const state = {
  entries: [],
  courseLevel: "Final",
  activeTab: "revise",
  revisionFilter: "all",
  activePage: "home",
  editingEntryId: null,
  allLogsTab: "logs", // "logs" or "progress"
};

// ─────────────────────────────────────────────────
//  Element references
// ─────────────────────────────────────────────────
const els = {
  courseLevel: document.querySelector("#courseLevel"),
  studyDate: document.querySelector("#studyDate"),
  studyForm: document.querySelector("#studyForm"),
  subject: document.querySelector("#subject"),
  chapter: document.querySelector("#chapter"),
  standard: document.querySelector("#standard"),
  standardField: document.querySelector("#standardField"),
  chapterCustom: document.querySelector("#chapterCustom"),
  customChapterField: document.querySelector("#customChapterField"),
  studyTable: document.querySelector("#studyTable"),
  revisionTable: document.querySelector("#revisionTable"),
  topicsCount: document.querySelector("#topicsCount"),
  dueCount: document.querySelector("#dueCount"),
  doneCount: document.querySelector("#doneCount"),
  pendingCount: document.querySelector("#pendingCount"),
  exportBackupButton: document.querySelector("#exportBackupButton"),
  importBackupButton: document.querySelector("#importBackupButton"),
  importBackupInput: document.querySelector("#importBackupInput"),
  backupStatus: document.querySelector("#backupStatus"),
  emptyTemplate: document.querySelector("#emptyTemplate"),
  logDateLabel: document.querySelector("#logDateLabel"),
  // Menu
  menuBtn: document.querySelector("#menuBtn"),
  menuOverlay: document.querySelector("#menuOverlay"),
  menuCloseBtn: document.querySelector("#menuCloseBtn"),
  // Edit modal
  editOverlay: document.querySelector("#editOverlay"),
  editCloseBtn: document.querySelector("#editCloseBtn"),
  editCancelBtn: document.querySelector("#editCancelBtn"),
  editForm: document.querySelector("#editForm"),
  editSubject: document.querySelector("#editSubject"),
  editChapter: document.querySelector("#editChapter"),
  editStandard: document.querySelector("#editStandard"),
  editStandardField: document.querySelector("#editStandardField"),
  editTopic: document.querySelector("#editTopic"),
  editConcept: document.querySelector("#editConcept"),
  editChapterCustom: document.querySelector("#editChapterCustom"),
  editCustomChapterField: document.querySelector("#editCustomChapterField"),
  // All logs page
  allLogsTable: document.querySelector("#allLogsTable"),
  allLogsSubjectFilter: document.querySelector("#allLogsSubjectFilter"),
  allLogsDateFrom: document.querySelector("#allLogsDateFrom"),
  allLogsDateTo: document.querySelector("#allLogsDateTo"),
  allLogsSearch: document.querySelector("#allLogsSearch"),
  allLogsClear: document.querySelector("#allLogsClear"),
  allLogsCount: document.querySelector("#allLogsCount"),
  allLogsProgressTable: document.querySelector("#allLogsProgressTable"),
  allLogsProgressCount: document.querySelector("#allLogsProgressCount"),
  // Upcoming page
  upcomingTable: document.querySelector("#upcomingTable"),
  upcomingSubjectFilter: document.querySelector("#upcomingSubjectFilter"),
  upcomingStatus: document.querySelector("#upcomingStatus"),
  upcomingDateFrom: document.querySelector("#upcomingDateFrom"),
  upcomingDateTo: document.querySelector("#upcomingDateTo"),
  upcomingSearch: document.querySelector("#upcomingSearch"),
  upcomingClear: document.querySelector("#upcomingClear"),
  upcomingCount: document.querySelector("#upcomingCount"),
};

// ─────────────────────────────────────────────────
//  Utility
// ─────────────────────────────────────────────────
function todayString() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function dateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function addDays(dateText, days) {
  const date = new Date(`${dateText}T00:00:00`);
  date.setDate(date.getDate() + days);
  return dateString(date);
}

function formatDate(dateText) {
  return new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(`${dateText}T00:00:00`));
}

function escapeHtml(value) {
  return (value || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
}

function getStandardNameFromCode(code) {
  if (!code) return "";
  if (code === "General") return "Not specific";
  return STANDARD_DETAILS[code] || "";
}

function getEntryChapterNumber(entry) { return entry.chapterNumber || ""; }
function getEntryStandardCode(entry) { return entry.standardCode || entry.standard || ""; }
function getEntryStandardName(entry) { return entry.standardName || getStandardNameFromCode(getEntryStandardCode(entry)); }

// ─────────────────────────────────────────────────
//  State persistence
// ─────────────────────────────────────────────────
function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;
  try {
    const parsed = JSON.parse(saved);
    state.entries = Array.isArray(parsed.entries) ? parsed.entries : [];
    state.courseLevel = parsed.courseLevel || "Final";
  } catch {
    state.entries = [];
    state.courseLevel = "Final";
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ entries: state.entries, courseLevel: state.courseLevel }));
}

function createBackupPayload() {
  return { version: 1, exportedAt: new Date().toISOString(), app: "CA Revision Tracker", data: { entries: state.entries, courseLevel: state.courseLevel } };
}

function setBackupStatus(message, tone = "info") {
  if (!els.backupStatus) return;
  els.backupStatus.textContent = message;
  els.backupStatus.dataset.tone = tone;
}

// ─────────────────────────────────────────────────
//  Course / subject helpers
// ─────────────────────────────────────────────────
function getCurrentCourseData() { return COURSE_DATA[state.courseLevel] || COURSE_DATA.Final; }

function getChaptersForSubject(subject) {
  return (getCurrentCourseData().syllabus[subject] || []).map((title, index) => ({ number: index + 1, title }));
}

function getVisibleEntries() {
  return state.entries.filter((e) => (e.courseLevel || "Final") === state.courseLevel);
}

function getEntriesForSelectedDate() {
  const date = els.studyDate.value;
  return getVisibleEntries().filter((e) => e.studiedOn === date);
}

// ─────────────────────────────────────────────────
//  Form helpers
// ─────────────────────────────────────────────────
function getSelectedChapterMeta(chapterEl) {
  const option = chapterEl.selectedOptions[0];
  return { number: option?.dataset.number || "", title: option?.value || "" };
}

function getSelectedStandardMeta(standardEl) {
  const option = standardEl.selectedOptions[0];
  return { code: option?.value || "", name: option?.dataset.name || "" };
}

function populateSubjectOptions() {
  [els.subject, els.editSubject, els.allLogsSubjectFilter, els.upcomingSubjectFilter].forEach((sel) => {
    if (!sel) return;
    const isFilter = sel === els.allLogsSubjectFilter || sel === els.upcomingSubjectFilter;
    sel.replaceChildren();
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = isFilter ? "All subjects" : "Select subject";
    sel.append(placeholder);
    getCurrentCourseData().subjectOptions.forEach(({ value, label }) => {
      const opt = document.createElement("option");
      opt.value = value;
      opt.textContent = label;
      sel.append(opt);
    });
  });
}

function populateChapterOptions(subjectEl, chapterEl) {
  const subject = subjectEl.value;
  const chapters = getChaptersForSubject(subject);
  chapterEl.replaceChildren();
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = subject ? "Select chapter" : "Select subject first";
  chapterEl.append(placeholder);
  chapters.forEach((ch) => {
    const opt = document.createElement("option");
    opt.value = ch.title;
    opt.textContent = `${ch.number}. ${ch.title}`;
    opt.dataset.number = ch.number;
    chapterEl.append(opt);
  });
  const customOpt = document.createElement("option");
  customOpt.value = CUSTOM_CHAPTER_VALUE;
  customOpt.textContent = "Other / type manually";
  chapterEl.append(customOpt);
  chapterEl.disabled = !subject;
}

function populateStandardOptions(subjectEl, chapterEl, standardEl, standardFieldEl) {
  const subject = subjectEl.value;
  const chapter = chapterEl.value;
  const standardConfig = getCurrentCourseData().chapterStandards[subject]?.[chapter];
  standardEl.replaceChildren();
  if (!standardConfig) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = chapter ? "No standard linked to this chapter" : "Select chapter first";
    standardEl.append(opt);
    standardEl.value = "";
    standardEl.disabled = true;
    standardFieldEl.classList.add("hidden");
    return;
  }
  const lbl = standardFieldEl.querySelector("label");
  if (lbl) lbl.textContent = standardConfig.label;
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = `Select ${standardConfig.label}`;
  placeholder.dataset.name = "";
  standardEl.append(placeholder);
  standardConfig.options.forEach((code) => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = `${code} - ${getStandardNameFromCode(code)}`;
    opt.dataset.name = getStandardNameFromCode(code);
    standardEl.append(opt);
  });
  const customOpt = document.createElement("option");
  customOpt.value = "General";
  customOpt.textContent = `${standardConfig.label} not specific`;
  customOpt.dataset.name = `${standardConfig.label} not specific`;
  standardEl.append(customOpt);
  standardEl.disabled = false;
  standardFieldEl.classList.remove("hidden");
}

function updateCustomChapterVisibility(chapterEl, customChapterFieldEl, chapterCustomEl) {
  const isCustom = chapterEl.value === CUSTOM_CHAPTER_VALUE;
  customChapterFieldEl.classList.toggle("hidden", !isCustom);
  chapterCustomEl.required = isCustom;
  if (!isCustom) chapterCustomEl.value = "";
}

// ─────────────────────────────────────────────────
//  Entry creation
// ─────────────────────────────────────────────────
function createEntry(formData, chapterEl, standardEl) {
  const studiedOn = els.studyDate.value || todayString();
  const selectedChapter = getSelectedChapterMeta(chapterEl);
  const standardMeta = getSelectedStandardMeta(standardEl);
  const chapter = formData.get("chapter") === CUSTOM_CHAPTER_VALUE
    ? formData.get("chapterCustom").trim()
    : formData.get("chapter").trim();
  return {
    id: crypto.randomUUID(),
    studiedOn,
    courseLevel: state.courseLevel,
    subject: formData.get("subject").trim(),
    chapterNumber: formData.get("chapter") === CUSTOM_CHAPTER_VALUE ? "" : selectedChapter.number,
    chapter,
    standardCode: standardMeta.code,
    standardName: standardMeta.name,
    topic: formData.get("topic").trim(),
    concept: formData.get("concept").trim(),
    revisions: REVISION_DAYS.map((day) => ({
      id: crypto.randomUUID(),
      day,
      dueOn: addDays(studiedOn, day),
      completedOn: null,
    })),
  };
}

// ─────────────────────────────────────────────────
//  Revision data helpers
// ─────────────────────────────────────────────────
function getAllRevisionRows() {
  return getVisibleEntries().flatMap((entry) =>
    entry.revisions.map((revision) => ({ entry, revision, isDone: Boolean(revision.completedOn) }))
  );
}

function getDueRows() {
  const today = todayString(); // always real system date — never changes with the date picker
  return getAllRevisionRows()
    .filter(({ revision, isDone }) => !isDone && revision.dueOn <= today)
    .filter(({ revision }) => {
      if (state.revisionFilter === "today") return revision.dueOn === today;
      if (state.revisionFilter === "overdue") return revision.dueOn < today;
      return true;
    })
    .sort((a, b) => a.revision.dueOn.localeCompare(b.revision.dueOn));
}

// ─────────────────────────────────────────────────
//  Page navigation
// ─────────────────────────────────────────────────
function navigateTo(page) {
  document.querySelectorAll(".page").forEach((el) => el.classList.remove("active"));
  const target = document.querySelector(`#page-${page}`);
  if (target) target.classList.add("active");
  state.activePage = page;
  closeMenu();
  window.scrollTo(0, 0);

  if (page === "allLogs") renderAllLogs();
  if (page === "upcoming") renderUpcoming();
}

function switchAllLogsTab(tab) {
  state.allLogsTab = tab;
  const logsPanel = document.getElementById("allLogsLogsPanel");
  const progressPanel = document.getElementById("allLogsProgressPanel");
  if (logsPanel) logsPanel.classList.toggle("active", tab === "logs");
  if (progressPanel) progressPanel.classList.toggle("active", tab === "progress");
  document.querySelectorAll(".tab-button[data-alltab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.alltab === tab);
  });
}

// ─────────────────────────────────────────────────
//  Menu
// ─────────────────────────────────────────────────
function openMenu() { els.menuOverlay.classList.remove("hidden"); }
function closeMenu() { els.menuOverlay.classList.add("hidden"); }

// ─────────────────────────────────────────────────
//  Edit modal
// ─────────────────────────────────────────────────
function openEditModal(entryId) {
  const entry = state.entries.find((e) => e.id === entryId);
  if (!entry) return;
  state.editingEntryId = entryId;

  // Populate subject
  populateSubjectOptions();
  els.editSubject.value = entry.subject;

  // Populate chapters
  populateChapterOptions(els.editSubject, els.editChapter);

  // Set chapter (handle custom)
  const syllabusChapters = getChaptersForSubject(entry.subject);
  const matchedChapter = syllabusChapters.find((c) => c.title === entry.chapter);
  if (matchedChapter) {
    els.editChapter.value = entry.chapter;
  } else {
    els.editChapter.value = CUSTOM_CHAPTER_VALUE;
    els.editChapterCustom.value = entry.chapter;
  }
  updateCustomChapterVisibility(els.editChapter, els.editCustomChapterField, els.editChapterCustom);

  // Populate standards
  populateStandardOptions(els.editSubject, els.editChapter, els.editStandard, els.editStandardField);
  if (entry.standardCode) els.editStandard.value = entry.standardCode;

  els.editTopic.value = entry.topic;
  els.editConcept.value = entry.concept;

  els.editOverlay.classList.remove("hidden");
  els.editOverlay.classList.add("edit-mode");
}

function closeEditModal() {
  els.editOverlay.classList.add("hidden");
  els.editOverlay.classList.remove("edit-mode");
  state.editingEntryId = null;
}

// ─────────────────────────────────────────────────
//  Summary
// ─────────────────────────────────────────────────
function renderSummary() {
  const rows = getAllRevisionRows();
  const today = todayString();
  const dueRows = rows.filter(({ revision, isDone }) => !isDone && revision.dueOn <= today);
  const doneRows = rows.filter(({ isDone }) => isDone);
  els.topicsCount.textContent = getEntriesForSelectedDate().length;
  els.dueCount.textContent = dueRows.length;
  els.doneCount.textContent = doneRows.length;
  els.pendingCount.textContent = rows.length - doneRows.length;
}

// ─────────────────────────────────────────────────
//  Study table (home – selected date only)
// ─────────────────────────────────────────────────
function renderStudyTable() {
  els.studyTable.replaceChildren();
  const selectedDate = els.studyDate.value;
  if (els.logDateLabel) els.logDateLabel.textContent = selectedDate ? formatDate(selectedDate) : "";

  const entries = getEntriesForSelectedDate().sort((a, b) => b.studiedOn.localeCompare(a.studiedOn));

  if (entries.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="10" class="muted">No study logs for this date. Add one above.</td>`;
    els.studyTable.append(row);
    return;
  }

  entries.forEach((entry) => {
    const completed = entry.revisions.filter((r) => r.completedOn).length;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(entry.studiedOn)}</td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(getEntryChapterNumber(entry) || "-")}</td>
      <td>${escapeHtml(entry.chapter)}</td>
      <td>${escapeHtml(getEntryStandardCode(entry) || "-")}</td>
      <td>${escapeHtml(getEntryStandardName(entry) || "-")}</td>
      <td>${escapeHtml(entry.topic)}</td>
      <td>${escapeHtml(entry.concept)}</td>
      <td>${completed}/${entry.revisions.length} done</td>
      <td>
        <div class="action-cell">
          <button class="edit-button" type="button" data-edit-entry="${entry.id}">Edit</button>
          <button class="delete-button" type="button" data-delete-entry="${entry.id}">Delete</button>
        </div>
      </td>
    `;
    els.studyTable.append(row);
  });
}

// ─────────────────────────────────────────────────
//  Revision table (home – tabular)
// ─────────────────────────────────────────────────
function renderRevisions() {
  els.revisionTable.replaceChildren();
  const dueRows = getDueRows();
  const today = todayString();

  if (dueRows.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="8" class="muted" style="text-align:center;padding:24px;">No revisions pending. All caught up!</td>`;
    els.revisionTable.append(row);
    return;
  }

  dueRows.forEach(({ entry, revision }) => {
    const isOverdue = revision.dueOn < today;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(revision.dueOn)}</td>
      <td>Day ${revision.day}</td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(entry.chapter)}</td>
      <td>${escapeHtml(entry.topic)}</td>
      <td>${escapeHtml(entry.concept)}</td>
      <td><span class="badge ${isOverdue ? "overdue" : "today"}">${isOverdue ? "Overdue" : "Today"}</span> <span class="badge pending">Pending</span></td>
      <td>
        <button class="done-button" type="button" data-entry="${entry.id}" data-revision="${revision.id}">Mark done</button>
      </td>
    `;
    els.revisionTable.append(row);
  });
}

// ─────────────────────────────────────────────────
//  Panels
// ─────────────────────────────────────────────────
function renderPanels() {
  // Home page only has the revise panel now (progress moved to All Logs page)
  document.querySelectorAll(".tab-button[data-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });
}

// ─────────────────────────────────────────────────
//  All logs page
// ─────────────────────────────────────────────────
function getFilteredAllLogsEntries() {
  const subjectFilter = els.allLogsSubjectFilter.value;
  const dateFrom = els.allLogsDateFrom.value;
  const dateTo = els.allLogsDateTo.value;
  const search = (els.allLogsSearch.value || "").toLowerCase().trim();

  // Default: show ALL entries. Filters narrow from there.
  let entries = getVisibleEntries().sort((a, b) => b.studiedOn.localeCompare(a.studiedOn));

  if (subjectFilter) entries = entries.filter((e) => e.subject === subjectFilter);
  if (dateFrom) entries = entries.filter((e) => e.studiedOn >= dateFrom);
  if (dateTo) entries = entries.filter((e) => e.studiedOn <= dateTo);
  if (search) entries = entries.filter((e) =>
    e.topic.toLowerCase().includes(search) ||
    e.concept.toLowerCase().includes(search) ||
    e.chapter.toLowerCase().includes(search) ||
    e.subject.toLowerCase().includes(search)
  );
  return entries;
}

function renderAllLogs() {
  renderAllLogsLogsTab();
  renderAllLogsProgressTab();
}

function renderAllLogsLogsTab() {
  const entries = getFilteredAllLogsEntries();
  els.allLogsTable.replaceChildren();

  if (entries.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="10" class="muted" style="text-align:center;padding:24px;">No logs match the current filters.</td>`;
    els.allLogsTable.append(row);
    els.allLogsCount.textContent = "0 entries found";
    return;
  }

  entries.forEach((entry) => {
    const completed = entry.revisions.filter((r) => r.completedOn).length;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(entry.studiedOn)}</td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(getEntryChapterNumber(entry) || "-")}</td>
      <td>${escapeHtml(entry.chapter)}</td>
      <td>${escapeHtml(getEntryStandardCode(entry) || "-")}</td>
      <td>${escapeHtml(getEntryStandardName(entry) || "-")}</td>
      <td>${escapeHtml(entry.topic)}</td>
      <td>${escapeHtml(entry.concept)}</td>
      <td>${completed}/${entry.revisions.length} done</td>
      <td>
        <div class="action-cell">
          <button class="edit-button" type="button" data-edit-entry="${entry.id}">Edit</button>
          <button class="delete-button" type="button" data-delete-entry="${entry.id}">Delete</button>
        </div>
      </td>
    `;
    els.allLogsTable.append(row);
  });

  const total = getVisibleEntries().length;
  els.allLogsCount.textContent = `Showing ${entries.length} of ${total} entr${total === 1 ? "y" : "ies"}`;
}

function renderAllLogsProgressTab() {
  if (!els.allLogsProgressTable) return;
  const entries = getFilteredAllLogsEntries();
  els.allLogsProgressTable.replaceChildren();

  if (entries.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="9" class="muted" style="text-align:center;padding:24px;">No entries match the current filters.</td>`;
    els.allLogsProgressTable.append(row);
    if (els.allLogsProgressCount) els.allLogsProgressCount.textContent = "0 entries found";
    return;
  }

  entries.forEach((entry) => {
    const dayCell = (day) => {
      const rev = entry.revisions.find((r) => r.day === day);
      if (!rev) return `<td>-</td>`;
      if (rev.completedOn) return `<td><span class="badge done">✓ Done</span><br><span style="font-size:0.72rem;color:var(--muted)">${formatDate(rev.completedOn)}</span></td>`;
      return `<td><span class="badge pending">Pending</span><br><span style="font-size:0.72rem;color:var(--muted)">Due ${formatDate(rev.dueOn)}</span></td>`;
    };
    const completed = entry.revisions.filter((r) => r.completedOn).length;
    const total = entry.revisions.length;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(entry.studiedOn)}</td>
      <td><strong>${escapeHtml(entry.topic)}</strong></td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(entry.chapter)}</td>
      ${dayCell(1)}${dayCell(7)}${dayCell(21)}${dayCell(30)}
      <td><strong>${completed}/${total}</strong></td>
    `;
    els.allLogsProgressTable.append(row);
  });

  if (els.allLogsProgressCount) {
    els.allLogsProgressCount.textContent = `Showing ${entries.length} of ${getVisibleEntries().length} entries`;
  }
}
// ─────────────────────────────────────────────────
//  Upcoming revisions page
// ─────────────────────────────────────────────────
function renderUpcoming() {
  const today = todayString();
  const subjectFilter = els.upcomingSubjectFilter.value;
  const statusFilter = els.upcomingStatus.value; // default is "pending" in HTML
  const dateFrom = els.upcomingDateFrom.value;
  const dateTo = els.upcomingDateTo.value;
  const search = (els.upcomingSearch.value || "").toLowerCase().trim();

  // Start with all revision rows
  let rows = getVisibleEntries().flatMap((entry) =>
    entry.revisions.map((revision) => ({ entry, revision }))
  );

  // Apply status filter — default "pending" = everything not yet marked done
  if (statusFilter === "all") {
    // no status filter
  } else if (statusFilter === "done") {
    rows = rows.filter(({ revision }) => revision.completedOn);
  } else if (statusFilter === "overdue") {
    rows = rows.filter(({ revision }) => !revision.completedOn && revision.dueOn < today);
  } else if (statusFilter === "today") {
    rows = rows.filter(({ revision }) => !revision.completedOn && revision.dueOn === today);
  } else if (statusFilter === "future") {
    rows = rows.filter(({ revision }) => !revision.completedOn && revision.dueOn > today);
  } else {
    // "pending" = all revisions not yet done (overdue + today + future)
    rows = rows.filter(({ revision }) => !revision.completedOn);
  }

  if (subjectFilter) rows = rows.filter(({ entry }) => entry.subject === subjectFilter);
  if (search) rows = rows.filter(({ entry }) =>
    entry.topic.toLowerCase().includes(search) ||
    entry.chapter.toLowerCase().includes(search) ||
    entry.subject.toLowerCase().includes(search)
  );
  if (dateFrom) rows = rows.filter(({ revision }) => revision.dueOn >= dateFrom);
  if (dateTo) rows = rows.filter(({ revision }) => revision.dueOn <= dateTo);

  rows.sort((a, b) => a.revision.dueOn.localeCompare(b.revision.dueOn));

  els.upcomingTable.replaceChildren();

  if (rows.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="8" class="muted" style="text-align:center;padding:24px;">No revisions match the current filters.</td>`;
    els.upcomingTable.append(row);
    els.upcomingCount.textContent = "0 revisions found";
    return;
  }

  rows.forEach(({ entry, revision }) => {
    const isDone = Boolean(revision.completedOn);
    const isOverdue = !isDone && revision.dueOn < today;
    const isFuture = !isDone && revision.dueOn > today;
    const isToday = !isDone && revision.dueOn === today;

    let statusBadge = "";
    if (isDone) statusBadge = `<span class="badge done">Done</span>`;
    else if (isOverdue) statusBadge = `<span class="badge overdue">Overdue</span>`;
    else if (isToday) statusBadge = `<span class="badge today">Today</span>`;
    else if (isFuture) statusBadge = `<span class="badge upcoming-future">Upcoming</span>`;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDate(revision.dueOn)}</td>
      <td>Day ${revision.day}</td>
      <td>${escapeHtml(entry.subject)}</td>
      <td>${escapeHtml(entry.chapter)}</td>
      <td>${escapeHtml(entry.topic)}</td>
      <td>${formatDate(entry.studiedOn)}</td>
      <td>${statusBadge}</td>
      <td>
        ${!isDone
          ? `<button class="done-button" style="font-size:0.8rem;min-height:28px;" type="button" data-entry="${entry.id}" data-revision="${revision.id}">Mark done</button>`
          : `<span class="muted">—</span>`
        }
      </td>
    `;
    els.upcomingTable.append(row);
  });

  const totalPending = getVisibleEntries().flatMap((e) => e.revisions).filter((r) => !r.completedOn).length;
  els.upcomingCount.textContent = `Showing ${rows.length} revision${rows.length === 1 ? "" : "s"} · ${totalPending} total pending`;
}

// ─────────────────────────────────────────────────
//  Actions
// ─────────────────────────────────────────────────
function markRevisionDone(entryId, revisionId) {
  const entry = state.entries.find((e) => e.id === entryId);
  const revision = entry?.revisions.find((r) => r.id === revisionId);
  if (!revision) return;
  revision.completedOn = els.studyDate.value || todayString();
  saveState();
  render();
  if (state.activePage === "upcoming") renderUpcoming();
}

function deleteEntry(entryId) {
  if (!confirm("Delete this study log and all its revisions?")) return;
  state.entries = state.entries.filter((e) => e.id !== entryId);
  saveState();
  render();
  if (state.activePage === "allLogs") renderAllLogs();
}

// ─────────────────────────────────────────────────
//  Backup
// ─────────────────────────────────────────────────
function exportBackup() {
  const payload = createBackupPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const date = todayString();
  link.href = url;
  link.download = `ca-revision-backup-${date}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setBackupStatus(`Backup downloaded successfully. Last export: ${date}.`, "success");
}

function applyImportedBackup(payload) {
  const imported = payload?.data || payload;
  if (!imported || !Array.isArray(imported.entries)) throw new Error("Invalid backup file");
  state.entries = imported.entries;
  state.courseLevel = imported.courseLevel || "Final";
  saveState();
  els.courseLevel.value = state.courseLevel;
  populateSubjectOptions();
  els.subject.value = "";
  populateChapterOptions(els.subject, els.chapter);
  render();
}

// ─────────────────────────────────────────────────
//  Master render
// ─────────────────────────────────────────────────
function render() {
  renderPanels();
  renderSummary();
  renderRevisions();
  renderStudyTable();
}

// ─────────────────────────────────────────────────
//  Event listeners – Menu
// ─────────────────────────────────────────────────
els.menuBtn.addEventListener("click", openMenu);
els.menuCloseBtn.addEventListener("click", closeMenu);
els.menuOverlay.addEventListener("click", (e) => { if (e.target === els.menuOverlay) closeMenu(); });

document.querySelectorAll(".menu-item").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.page));
});

document.querySelectorAll(".home-btn").forEach((btn) => {
  btn.addEventListener("click", () => navigateTo("home"));
});

// ─────────────────────────────────────────────────
//  Event listeners – Edit modal
// ─────────────────────────────────────────────────
els.editCloseBtn.addEventListener("click", closeEditModal);
els.editCancelBtn.addEventListener("click", closeEditModal);
els.editOverlay.addEventListener("click", (e) => { if (e.target === els.editOverlay) closeEditModal(); });

els.editSubject.addEventListener("change", () => {
  populateChapterOptions(els.editSubject, els.editChapter);
  populateStandardOptions(els.editSubject, els.editChapter, els.editStandard, els.editStandardField);
});

els.editChapter.addEventListener("change", () => {
  updateCustomChapterVisibility(els.editChapter, els.editCustomChapterField, els.editChapterCustom);
  populateStandardOptions(els.editSubject, els.editChapter, els.editStandard, els.editStandardField);
});

els.editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entry = state.entries.find((en) => en.id === state.editingEntryId);
  if (!entry) return;
  const formData = new FormData(els.editForm);
  const chapter = formData.get("chapter") === CUSTOM_CHAPTER_VALUE
    ? formData.get("chapterCustom").trim()
    : formData.get("chapter").trim();
  const selectedChapter = getSelectedChapterMeta(els.editChapter);
  const standardMeta = getSelectedStandardMeta(els.editStandard);
  entry.subject = formData.get("subject").trim();
  entry.chapter = chapter;
  entry.chapterNumber = formData.get("chapter") === CUSTOM_CHAPTER_VALUE ? "" : selectedChapter.number;
  entry.standardCode = standardMeta.code;
  entry.standardName = standardMeta.name;
  entry.topic = formData.get("topic").trim();
  entry.concept = formData.get("concept").trim();
  saveState();
  closeEditModal();
  render();
  if (state.activePage === "allLogs") renderAllLogs();
});

// ─────────────────────────────────────────────────
//  Event listeners – Add log form
// ─────────────────────────────────────────────────
els.studyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(els.studyForm);
  if (formData.get("chapter") === CUSTOM_CHAPTER_VALUE && !formData.get("chapterCustom").trim()) return;
  state.entries.unshift(createEntry(formData, els.chapter, els.standard));
  saveState();
  els.studyForm.reset();
  populateChapterOptions(els.subject, els.chapter);
  render();
});

els.studyDate.addEventListener("change", render);
els.courseLevel.addEventListener("change", () => {
  state.courseLevel = els.courseLevel.value;
  saveState();
  populateSubjectOptions();
  els.subject.value = "";
  populateChapterOptions(els.subject, els.chapter);
  render();
});

els.subject.addEventListener("change", () => populateChapterOptions(els.subject, els.chapter));
els.chapter.addEventListener("change", () => {
  updateCustomChapterVisibility(els.chapter, els.customChapterField, els.chapterCustom);
  populateStandardOptions(els.subject, els.chapter, els.standard, els.standardField);
});

// ─────────────────────────────────────────────────
//  Event listeners – Tabs & filters
// ─────────────────────────────────────────────────
document.querySelector(".tabs").addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-button[data-tab]");
  if (!btn) return;
  state.activeTab = btn.dataset.tab;
  render();
});

// All Logs page tab switching
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-button[data-alltab]");
  if (!btn) return;
  switchAllLogsTab(btn.dataset.alltab);
});

document.querySelector(".quick-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  state.revisionFilter = btn.dataset.filter;
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.toggle("active", chip === btn));
  render();
});

document.querySelector("#refreshRevisions").addEventListener("click", render);

// ─────────────────────────────────────────────────
//  Event listeners – delegated (mark done / delete / edit)
// ─────────────────────────────────────────────────
document.body.addEventListener("click", (e) => {
  const doneBtn = e.target.closest("[data-revision]");
  if (doneBtn) {
    markRevisionDone(doneBtn.dataset.entry, doneBtn.dataset.revision);
    return;
  }
  const deleteBtn = e.target.closest("[data-delete-entry]");
  if (deleteBtn) {
    deleteEntry(deleteBtn.dataset.deleteEntry);
    return;
  }
  const editBtn = e.target.closest("[data-edit-entry]");
  if (editBtn) {
    openEditModal(editBtn.dataset.editEntry);
  }
});

// ─────────────────────────────────────────────────
//  Event listeners – All logs filters
// ─────────────────────────────────────────────────
[els.allLogsSubjectFilter, els.allLogsDateFrom, els.allLogsDateTo, els.allLogsSearch].forEach((el) => {
  el?.addEventListener("input", renderAllLogs);
  el?.addEventListener("change", renderAllLogs);
});

els.allLogsClear?.addEventListener("click", () => {
  els.allLogsSubjectFilter.value = "";
  els.allLogsDateFrom.value = "";
  els.allLogsDateTo.value = "";
  els.allLogsSearch.value = "";
  renderAllLogs();
});

// ─────────────────────────────────────────────────
//  Event listeners – Upcoming filters
// ─────────────────────────────────────────────────
[els.upcomingSubjectFilter, els.upcomingStatus, els.upcomingDateFrom, els.upcomingDateTo, els.upcomingSearch].forEach((el) => {
  el?.addEventListener("input", renderUpcoming);
  el?.addEventListener("change", renderUpcoming);
});

els.upcomingClear?.addEventListener("click", () => {
  els.upcomingSubjectFilter.value = "";
  els.upcomingStatus.value = "pending"; // reset to default pending view
  els.upcomingDateFrom.value = "";
  els.upcomingDateTo.value = "";
  els.upcomingSearch.value = "";
  renderUpcoming();
});

// ─────────────────────────────────────────────────
//  Event listeners – Backup
// ─────────────────────────────────────────────────
els.exportBackupButton.addEventListener("click", exportBackup);
els.importBackupButton.addEventListener("click", () => els.importBackupInput.click());
els.importBackupInput.addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const payload = JSON.parse(text);
    applyImportedBackup(payload);
    setBackupStatus("Backup restored successfully. Your study data is now loaded.", "success");
  } catch {
    setBackupStatus("This backup file could not be restored. Please select a valid backup.", "error");
  } finally {
    els.importBackupInput.value = "";
  }
});

// ─────────────────────────────────────────────────
//  Init
// ─────────────────────────────────────────────────
loadState();
els.courseLevel.value = state.courseLevel;
populateSubjectOptions();
els.subject.value = "";
populateChapterOptions(els.subject, els.chapter);
els.studyDate.value = todayString();
render();
