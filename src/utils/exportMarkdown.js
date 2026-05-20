import { compactList } from "./formatters";

const table = (headers, rows) => {
  const safeRows = rows?.length ? rows : [["Not set", "Not set", "Not set"]];
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...safeRows.map((row) => `| ${row.map((cell) => String(cell || "Not set").replace(/\n/g, "<br>")).join(" | ")} |`)
  ].join("\n");
};

export const buildCharterMarkdown = (uc) => `# ${uc.title || "Untitled Use Case"}

## 1. Title
${uc.title || "Not set"}

## 2. Context
${uc.context || "Not set"}

## 3. Problem Statement
${uc.problemStatement || "Not set"}

## 4. Objective
${uc.objective || "Not set"}

## 5. Roles
- AGs / Assistant Governors: ${uc.agsAssistantGovernors || "Not set"}
- Sponsors: ${uc.sponsors || "Not set"}
- Business Execution Partners: ${uc.businessExecutionPartners || "Not set"}
- AI Team: ${uc.aiTeam || "Not set"}

## 6. Key Business Outcomes
${uc.keyBusinessOutcomes || "Not set"}

## 7. AI Solution
${uc.aiSolution || "Not set"}

### Input
${uc.aiSolutionInput || "Not set"}

### Output
${uc.aiSolutionOutput || "Not set"}

### Out of Scope
${uc.outOfScope || "Not set"}

## 8. Integration
${uc.integration || "Not set"}

## 9. External Reviews & Approvals
${uc.externalReviewsApprovals || "Not set"}

## 10. Timeline
${table(
  ["Milestone", "Date", "Description / Deliverable"],
  uc.timeline?.map((row) => [row.milestone, row.date, row.descriptionDeliverable])
)}

## 11. Risks & Dependencies
${table(
  ["Risk / Dependency", "Action to Avoid, Resolve, or Mitigate", "Responsible Team"],
  uc.risksDependencies?.map((row) => [row.riskDependency, row.mitigationAction, row.responsibleTeam])
)}

---
Use Case ID: ${uc.useCaseId || "Not set"}
Department: ${uc.requestingDepartment || "Not set"}
AI CoE Owner: ${uc.aiCoeOwner || "Not set"}
Status: ${uc.status || "Not set"}
`;

export const buildCharterPlainText = (uc) => buildCharterMarkdown(uc).replace(/[#*_`|]/g, "").replace(/---/g, "");

export const alignmentSummary = (labels) => compactList(labels);
