import { X, Trash2, Save } from "lucide-react";
import { useMemo, useState } from "react";
import {
  CHARTER_READINESS_OPTIONS,
  EMPTY_USE_CASE,
  GM_APPROVAL_OPTIONS,
  HANDOFF_OPTIONS,
  PRIORITY_OPTIONS,
  QUARTERS,
  READINESS_OPTIONS,
  REQUIRED_USE_CASE_FIELDS,
  SOURCE_TYPES,
  STATUS_OPTIONS,
  USE_CASE_TYPES
} from "../data/constants";
import { activeReferenceItems } from "../utils/alignmentUtils";
import { getCompleteness } from "../utils/charterCompleteness";
import { today, uid } from "../utils/formatters";
import Badge from "./Badge";
import CompletenessBadge from "./CompletenessBadge";
import MultiSelectDropdown from "./MultiSelectDropdown";
import RisksDependenciesEditor from "./RisksDependenciesEditor";
import TimelineEditor from "./TimelineEditor";

const inputClass = "field";

function Field({ label, value, onChange, type = "text", required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}{required ? " *" : ""}</span>
      <input type={type} value={value || ""} onChange={(event) => onChange(event.target.value)} className={`${inputClass} mt-2`} />
    </label>
  );
}

function TextArea({ label, value, onChange, rows = 3 }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea value={value || ""} onChange={(event) => onChange(event.target.value)} rows={rows} className={`${inputClass} mt-2 resize-y`} />
    </label>
  );
}

function Select({ label, value, onChange, options, required = false }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-slate-700">{label}{required ? " *" : ""}</span>
      <select value={value || ""} onChange={(event) => onChange(event.target.value)} className={`${inputClass} mt-2`}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

function Section({ title, children, defaultOpen = false }) {
  return (
    <details open={defaultOpen} className="rounded-lg border border-app-border bg-white">
      <summary className="cursor-pointer px-4 py-3 text-sm font-bold text-app-slate">{title}</summary>
      <div className="border-t border-app-border p-4">{children}</div>
    </details>
  );
}

export default function UseCaseModal({ useCase, data, onSave, onCancel, onDelete }) {
  const isEdit = Boolean(useCase?.id);
  const [draft, setDraft] = useState({
    ...EMPTY_USE_CASE,
    ...useCase,
    id: useCase?.id || uid("uc"),
    useCaseId: useCase?.useCaseId || `AI-COE-${new Date().getFullYear()}-${String(data.useCases.length + 1).padStart(3, "0")}`,
    createdDate: useCase?.createdDate || today(),
    updatedDate: today()
  });
  const [errors, setErrors] = useState([]);
  const completeness = useMemo(() => getCompleteness(draft), [draft]);
  const setField = (key, value) => setDraft((prev) => ({ ...prev, [key]: value, updatedDate: today() }));

  const submit = (event) => {
    event.preventDefault();
    const missing = REQUIRED_USE_CASE_FIELDS.filter((field) => !String(draft[field] || "").trim());
    if (missing.length) {
      setErrors(missing);
      return;
    }
    onSave({ ...draft, charterReadiness: completeness.badge });
  };

  const strategyOptions = [...activeReferenceItems(data.companyStrategies), ...data.companyStrategies.filter((item) => draft.companyStrategyIds.includes(item.id) && item.status === "Archived")];
  const kpiOptions = [...activeReferenceItems(data.departmentKpis), ...data.departmentKpis.filter((item) => draft.departmentKpiIds.includes(item.id) && item.status === "Archived")];
  const objectiveOptions = [...activeReferenceItems(data.aiCoeObjectives), ...data.aiCoeObjectives.filter((item) => draft.aiCoeObjectiveIds.includes(item.id) && item.status === "Archived")];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 p-4">
      <div className="mx-auto flex h-full max-w-6xl flex-col overflow-hidden rounded-lg bg-app-bg shadow-soft">
        <div className="flex items-start justify-between gap-4 border-b border-app-border bg-white px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase text-slate-500">{isEdit ? "Edit Use Case" : "Add Use Case"}</p>
            <h2 className="mt-1 text-xl font-bold text-app-slate">{draft.title || "New AI CoE Use Case"}</h2>
          </div>
          <button type="button" onClick={onCancel} className="icon-button" title="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit} className="flex-1 overflow-y-auto p-5">
          <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_340px]">
            <div className="rounded-lg border border-app-border bg-white p-4">
              <p className="text-sm font-bold text-app-slate">Charter Completeness</p>
              <div className="mt-3"><CompletenessBadge useCase={draft} showMissing /></div>
            </div>
            <div className="rounded-lg border border-app-border bg-white p-4">
              <p className="text-sm font-bold text-app-slate">Readiness Badge</p>
              <div className="mt-3 flex items-center gap-2">
                <Badge>{completeness.badge}</Badge>
                <span className="text-sm text-slate-500">{completeness.completeCount} of {completeness.totalCount} charter checks complete</span>
              </div>
            </div>
          </div>

          {errors.length ? (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
              Required fields missing: {errors.join(", ")}
            </div>
          ) : null}

          <div className="space-y-4">
            <Section title="1. Intake Summary" defaultOpen>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Field label="Use Case ID" value={draft.useCaseId} onChange={(value) => setField("useCaseId", value)} />
                <Field label="Title" required value={draft.title} onChange={(value) => setField("title", value)} />
                <Field label="Requesting Department" value={draft.requestingDepartment} onChange={(value) => setField("requestingDepartment", value)} />
                <Field label="Requestor" value={draft.requestor} onChange={(value) => setField("requestor", value)} />
                <Field label="Business Owner" value={draft.businessOwner} onChange={(value) => setField("businessOwner", value)} />
                <Field label="AI CoE Owner" required value={draft.aiCoeOwner} onChange={(value) => setField("aiCoeOwner", value)} />
                <Field label="AI Development Owner" value={draft.aiDevelopmentOwner} onChange={(value) => setField("aiDevelopmentOwner", value)} />
                <Select label="Source Type" value={draft.sourceType} onChange={(value) => setField("sourceType", value)} options={SOURCE_TYPES} />
                <Field label="Source Date" type="date" value={draft.sourceDate} onChange={(value) => setField("sourceDate", value)} />
                <Select label="Status" required value={draft.status} onChange={(value) => setField("status", value)} options={STATUS_OPTIONS} />
                <Select label="Priority" value={draft.priority} onChange={(value) => setField("priority", value)} options={PRIORITY_OPTIONS} />
                <Select label="Quarter" required value={draft.quarter} onChange={(value) => setField("quarter", value)} options={QUARTERS} />
                <Select label="Use Case Type" value={draft.useCaseType} onChange={(value) => setField("useCaseType", value)} options={USE_CASE_TYPES} />
              </div>
            </Section>

            <Section title="2. Charter Details" defaultOpen>
              <div className="grid gap-4 md:grid-cols-2">
                <TextArea label="Context" value={draft.context} onChange={(value) => setField("context", value)} />
                <TextArea label="Problem Statement" value={draft.problemStatement} onChange={(value) => setField("problemStatement", value)} />
                <TextArea label="Objective" value={draft.objective} onChange={(value) => setField("objective", value)} />
                <TextArea label="Key Business Outcomes" value={draft.keyBusinessOutcomes} onChange={(value) => setField("keyBusinessOutcomes", value)} />
              </div>
            </Section>

            <Section title="3. Roles">
              <div className="grid gap-4 md:grid-cols-2">
                <TextArea label="AGs / Assistant Governors" value={draft.agsAssistantGovernors} onChange={(value) => setField("agsAssistantGovernors", value)} rows={2} />
                <TextArea label="Sponsors" value={draft.sponsors} onChange={(value) => setField("sponsors", value)} rows={2} />
                <TextArea label="Business Execution Partners" value={draft.businessExecutionPartners} onChange={(value) => setField("businessExecutionPartners", value)} rows={2} />
                <TextArea label="AI Team" value={draft.aiTeam} onChange={(value) => setField("aiTeam", value)} rows={2} />
              </div>
            </Section>

            <Section title="4. AI Solution">
              <div className="grid gap-4 md:grid-cols-2">
                <TextArea label="AI Solution free-text description" value={draft.aiSolution} onChange={(value) => setField("aiSolution", value)} />
                <TextArea label="Input" value={draft.aiSolutionInput} onChange={(value) => setField("aiSolutionInput", value)} />
                <TextArea label="Output" value={draft.aiSolutionOutput} onChange={(value) => setField("aiSolutionOutput", value)} />
                <TextArea label="Out of Scope" value={draft.outOfScope} onChange={(value) => setField("outOfScope", value)} />
                <TextArea label="Integration" value={draft.integration} onChange={(value) => setField("integration", value)} />
                <TextArea label="External Reviews & Approvals" value={draft.externalReviewsApprovals} onChange={(value) => setField("externalReviewsApprovals", value)} />
              </div>
            </Section>

            <Section title="5. Timeline">
              <TimelineEditor rows={draft.timeline} onChange={(rows) => setField("timeline", rows)} />
            </Section>

            <Section title="6. Risks & Dependencies">
              <RisksDependenciesEditor rows={draft.risksDependencies} onChange={(rows) => setField("risksDependencies", rows)} />
            </Section>

            <Section title="7. Alignment & Value">
              <div className="grid gap-4 md:grid-cols-2">
                <MultiSelectDropdown label="Company Strategy" options={strategyOptions} selectedIds={draft.companyStrategyIds} onChange={(ids) => setField("companyStrategyIds", ids)} getLabel={(item) => item.strategyItem} />
                <MultiSelectDropdown label="Department KPIs" options={kpiOptions} selectedIds={draft.departmentKpiIds} onChange={(ids) => setField("departmentKpiIds", ids)} getLabel={(item) => item.departmentKpi} />
                <MultiSelectDropdown label="AI CoE Objectives" options={objectiveOptions} selectedIds={draft.aiCoeObjectiveIds} onChange={(ids) => setField("aiCoeObjectiveIds", ids)} getLabel={(item) => item.objective} />
                <MultiSelectDropdown label="Value Categories" options={data.valueCategories} selectedIds={draft.valueCategoryIds} onChange={(ids) => setField("valueCategoryIds", ids)} getLabel={(item) => `${item.label} (${item.group})`} />
                <Select label="Business Readiness" value={draft.businessReadiness} onChange={(value) => setField("businessReadiness", value)} options={READINESS_OPTIONS} />
                <Select label="Data Readiness" value={draft.dataReadiness} onChange={(value) => setField("dataReadiness", value)} options={READINESS_OPTIONS} />
                <Select label="Technical Feasibility" value={draft.technicalFeasibility} onChange={(value) => setField("technicalFeasibility", value)} options={READINESS_OPTIONS} />
                <Select label="Strategic Alignment" value={draft.strategicAlignment} onChange={(value) => setField("strategicAlignment", value)} options={READINESS_OPTIONS} />
              </div>
            </Section>

            <Section title="8. Review, Approval & Handoff">
              <div className="grid gap-4 md:grid-cols-2">
                <Select label="Charter Readiness" value={draft.charterReadiness} onChange={(value) => setField("charterReadiness", value)} options={CHARTER_READINESS_OPTIONS} />
                <TextArea label="Clarification Questions" value={draft.clarificationQuestions} onChange={(value) => setField("clarificationQuestions", value)} />
                <TextArea label="Meeting Notes / Email Summary" value={draft.meetingNotesEmailSummary} onChange={(value) => setField("meetingNotesEmailSummary", value)} />
                <TextArea label="AI CoE Recommendation" value={draft.aiCoeRecommendation} onChange={(value) => setField("aiCoeRecommendation", value)} />
                <TextArea label="Decision Needed from GM" value={draft.decisionNeededFromGm} onChange={(value) => setField("decisionNeededFromGm", value)} />
                <Select label="GM Approval Status" value={draft.gmApprovalStatus} onChange={(value) => setField("gmApprovalStatus", value)} options={GM_APPROVAL_OPTIONS} />
                <Field label="GM Decision Date" type="date" value={draft.gmDecisionDate} onChange={(value) => setField("gmDecisionDate", value)} />
                <TextArea label="GM Decision Notes" value={draft.gmDecisionNotes} onChange={(value) => setField("gmDecisionNotes", value)} />
                <Select label="AI Development Handoff Status" value={draft.aiDevelopmentHandoffStatus} onChange={(value) => setField("aiDevelopmentHandoffStatus", value)} options={HANDOFF_OPTIONS} />
                <Field label="Handoff Date" type="date" value={draft.handoffDate} onChange={(value) => setField("handoffDate", value)} />
                <TextArea label="Handoff Notes" value={draft.handoffNotes} onChange={(value) => setField("handoffNotes", value)} />
              </div>
            </Section>
          </div>

          <div className="sticky bottom-0 mt-5 flex items-center justify-between border-t border-app-border bg-app-bg py-4">
            <div>
              {isEdit ? (
                <button type="button" onClick={() => onDelete(draft)} className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">
                  <Trash2 size={16} /> Delete
                </button>
              ) : null}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={onCancel} className="rounded-md border border-app-border bg-white px-4 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">Cancel</button>
              <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-app-slate px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
