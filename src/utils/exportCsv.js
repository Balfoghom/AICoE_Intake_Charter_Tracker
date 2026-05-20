import { labelsForIds } from "./alignmentUtils";

const escapeCsv = (value) => {
  const text = Array.isArray(value) ? value.join("; ") : String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
};

export const buildUseCasesCsv = (data) => {
  const headers = [
    "Use Case ID",
    "Title",
    "Requesting Department",
    "Requestor",
    "Business Owner",
    "AI CoE Owner",
    "AI Development Owner",
    "Source Type",
    "Source Date",
    "Status",
    "Priority",
    "Quarter",
    "Use Case Type",
    "Charter Readiness",
    "GM Approval Status",
    "GM Decision Date",
    "AI Development Handoff Status",
    "Handoff Date",
    "Company Strategy",
    "Department KPIs",
    "AI CoE Objectives",
    "Value Categories",
    "Context",
    "Problem Statement",
    "Objective",
    "Key Business Outcomes"
  ];

  const rows = data.useCases.map((uc) => [
    uc.useCaseId,
    uc.title,
    uc.requestingDepartment,
    uc.requestor,
    uc.businessOwner,
    uc.aiCoeOwner,
    uc.aiDevelopmentOwner,
    uc.sourceType,
    uc.sourceDate,
    uc.status,
    uc.priority,
    uc.quarter,
    uc.useCaseType,
    uc.charterReadiness,
    uc.gmApprovalStatus,
    uc.gmDecisionDate,
    uc.aiDevelopmentHandoffStatus,
    uc.handoffDate,
    labelsForIds(uc.companyStrategyIds, data.companyStrategies, "strategy"),
    labelsForIds(uc.departmentKpiIds, data.departmentKpis, "kpi"),
    labelsForIds(uc.aiCoeObjectiveIds, data.aiCoeObjectives, "objective"),
    labelsForIds(uc.valueCategoryIds, data.valueCategories, "value"),
    uc.context,
    uc.problemStatement,
    uc.objective,
    uc.keyBusinessOutcomes
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
};
