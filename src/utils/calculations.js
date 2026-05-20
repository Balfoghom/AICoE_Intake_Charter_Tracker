import { QUARTERS } from "../data/constants";
import { getCompleteness } from "./charterCompleteness";

export const countBy = (items, key) =>
  items.reduce((acc, item) => {
    const value = item[key] || "Not set";
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});

export const getOverviewMetrics = (useCases) => {
  const byStatus = countBy(useCases, "status");
  const missing = {
    missingProblemStatement: useCases.filter((uc) => !uc.problemStatement?.trim()).length,
    missingObjective: useCases.filter((uc) => !uc.objective?.trim()).length,
    missingKeyBusinessOutcomes: useCases.filter((uc) => !uc.keyBusinessOutcomes?.trim()).length,
    missingInputOutput: useCases.filter((uc) => !uc.aiSolutionInput?.trim() || !uc.aiSolutionOutput?.trim()).length,
    missingTimeline: useCases.filter((uc) => !uc.timeline?.length).length,
    missingRisksDependencies: useCases.filter((uc) => !uc.risksDependencies?.length).length,
    clarificationNeeded: useCases.filter((uc) => uc.status === "Clarification Needed").length
  };

  const quarters = QUARTERS.map((quarter) => {
    const items = useCases.filter((uc) => uc.quarter === quarter);
    return {
      quarter,
      total: items.length,
      byStatus: countBy(items, "status")
    };
  });

  return { byStatus, missing, quarters };
};

export const getReadinessForUseCase = (useCase) => getCompleteness(useCase);

export const isApprovedButNotSent = (uc) =>
  uc.gmApprovalStatus === "Approved" && !["Sent to AI Development", "Accepted"].includes(uc.aiDevelopmentHandoffStatus);

export const isBlockedBeforeHandoff = (uc) =>
  uc.aiDevelopmentHandoffStatus === "Blocked" || uc.status === "Clarification Needed";
