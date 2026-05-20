export const TABS = [
  "Overview",
  "All Use Cases",
  "By Quarter",
  "Charter View",
  "Strategy & KPIs",
  "Value & Impact Library"
];

export const STATUS_OPTIONS = [
  "New Request",
  "Triage",
  "Clarification Needed",
  "Charter Drafting",
  "Ready for GM Review",
  "Pending GM Approval",
  "Approved",
  "Sent to AI Development",
  "In Development",
  "Done",
  "Deferred",
  "Rejected",
  "Redirected",
  "Duplicate"
];

export const PRIORITY_OPTIONS = ["High", "Medium", "Low", "Not Assessed"];
export const QUARTERS = ["Q1", "Q2", "Q3", "Q4"];
export const SOURCE_TYPES = ["Email", "Meeting", "Manager Direction", "Other"];
export const USE_CASE_TYPES = [
  "AI / ML",
  "GenAI",
  "Analytics",
  "Automation",
  "Dashboard / BI",
  "Data Quality / Data Readiness",
  "Not AI / Redirect",
  "Other"
];

export const READINESS_OPTIONS = ["Low", "Medium", "High", "Not Assessed"];
export const CHARTER_READINESS_OPTIONS = ["Draft", "Needs Info", "Nearly Ready", "Ready"];
export const GM_APPROVAL_OPTIONS = [
  "Not Submitted",
  "Ready for Review",
  "Pending",
  "Approved",
  "Rejected",
  "Deferred",
  "Direction Needed"
];
export const HANDOFF_OPTIONS = [
  "Not Ready",
  "Ready for Handoff",
  "Sent to AI Development",
  "Accepted",
  "Blocked"
];

export const REQUIRED_USE_CASE_FIELDS = ["title", "status", "quarter", "aiCoeOwner"];

export const EMPTY_USE_CASE = {
  id: "",
  useCaseId: "",
  title: "",
  requestingDepartment: "",
  requestor: "",
  businessOwner: "",
  aiCoeOwner: "",
  aiDevelopmentOwner: "",
  sourceType: "Email",
  sourceDate: "",
  status: "New Request",
  priority: "Not Assessed",
  quarter: "Q1",
  useCaseType: "AI / ML",
  context: "",
  problemStatement: "",
  objective: "",
  agsAssistantGovernors: "",
  sponsors: "",
  businessExecutionPartners: "",
  aiTeam: "",
  keyBusinessOutcomes: "",
  aiSolution: "",
  aiSolutionInput: "",
  aiSolutionOutput: "",
  outOfScope: "",
  integration: "",
  externalReviewsApprovals: "",
  timeline: [],
  risksDependencies: [],
  currentProcess: "",
  expectedValue: "",
  dataNeeded: "",
  dataAvailability: "",
  dataOwner: "",
  dependencies: "",
  privacySensitivityNotes: "",
  clarificationQuestions: "",
  meetingNotesEmailSummary: "",
  aiCoeRecommendation: "",
  decisionNeededFromGm: "",
  companyStrategyIds: [],
  departmentKpiIds: [],
  aiCoeObjectiveIds: [],
  valueCategoryIds: [],
  charterReadiness: "Draft",
  gmApprovalStatus: "Not Submitted",
  gmDecisionDate: "",
  gmDecisionNotes: "",
  aiDevelopmentHandoffStatus: "Not Ready",
  handoffDate: "",
  handoffNotes: "",
  businessReadiness: "Not Assessed",
  dataReadiness: "Not Assessed",
  technicalFeasibility: "Not Assessed",
  strategicAlignment: "Not Assessed",
  createdDate: "",
  updatedDate: ""
};
