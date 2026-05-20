const hasText = (value) => String(value ?? "").trim().length > 0;
const hasRows = (rows, keys) => Array.isArray(rows) && rows.some((row) => keys.some((key) => hasText(row[key])));

export const charterChecks = [
  { label: "Title", test: (uc) => hasText(uc.title) },
  { label: "Context", test: (uc) => hasText(uc.context) },
  { label: "Problem Statement", test: (uc) => hasText(uc.problemStatement) },
  { label: "Objective", test: (uc) => hasText(uc.objective) },
  {
    label: "Roles",
    test: (uc) =>
      [uc.agsAssistantGovernors, uc.sponsors, uc.businessExecutionPartners, uc.aiTeam].some(hasText)
  },
  { label: "Key Business Outcomes", test: (uc) => hasText(uc.keyBusinessOutcomes) },
  { label: "AI Solution", test: (uc) => hasText(uc.aiSolution) },
  { label: "Input", test: (uc) => hasText(uc.aiSolutionInput) },
  { label: "Output", test: (uc) => hasText(uc.aiSolutionOutput) },
  { label: "Out of Scope", test: (uc) => hasText(uc.outOfScope) },
  { label: "Integration", test: (uc) => hasText(uc.integration) },
  { label: "External Reviews & Approvals", test: (uc) => hasText(uc.externalReviewsApprovals) },
  {
    label: "Timeline",
    test: (uc) => hasRows(uc.timeline, ["milestone", "date", "descriptionDeliverable"])
  },
  {
    label: "Risks & Dependencies",
    test: (uc) => hasRows(uc.risksDependencies, ["riskDependency", "mitigationAction", "responsibleTeam"])
  }
];

export const getCompleteness = (useCase) => {
  const complete = charterChecks.filter((check) => check.test(useCase));
  const missing = charterChecks.filter((check) => !check.test(useCase)).map((check) => check.label);
  const percentage = Math.round((complete.length / charterChecks.length) * 100);
  let badge = "Draft";
  if (percentage >= 95) badge = "Ready";
  else if (percentage >= 75) badge = "Nearly Ready";
  else if (percentage >= 40) badge = "Needs Info";

  return { percentage, missing, badge, completeCount: complete.length, totalCount: charterChecks.length };
};
