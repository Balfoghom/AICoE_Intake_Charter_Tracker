import { Clipboard, Download, FileText, Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { getCompleteness } from "../utils/charterCompleteness";
import { buildCharterMarkdown, buildCharterPlainText } from "../utils/exportMarkdown";
import { printCharterPdf } from "../utils/exportPdf";
import { downloadTextFile } from "../utils/formatters";
import Badge from "./Badge";
import CompletenessBadge from "./CompletenessBadge";

function Section({ number, title, children, missing }) {
  return (
    <section className={`rounded-lg border p-4 ${missing ? "border-orange-200 bg-orange-50/40" : "border-app-border bg-white"}`}>
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="text-sm font-bold uppercase text-app-slate">{number}. {title}</h3>
        {missing ? <Badge tone="orange">Missing</Badge> : null}
      </div>
      <div className="whitespace-pre-wrap text-sm leading-6 text-slate-700">{children || "Not set"}</div>
    </section>
  );
}

function CharterTable({ headers, rows, empty }) {
  return (
    <div className="overflow-hidden rounded-lg border border-app-border">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-app-slate text-xs uppercase text-white">
          <tr>{headers.map((header) => <th key={header} className="px-3 py-2">{header}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-app-border bg-white">
          {rows?.length ? rows.map((row) => (
            <tr key={row.id}>
              {row.cells.map((cell, index) => <td key={index} className="px-3 py-3 text-slate-700">{cell || "Not set"}</td>)}
            </tr>
          )) : (
            <tr><td colSpan={headers.length} className="px-3 py-4 text-slate-500">{empty}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function CharterView({ data }) {
  const [selectedId, setSelectedId] = useState(data.useCases[0]?.id || "");
  const selected = useMemo(() => data.useCases.find((uc) => uc.id === selectedId) || data.useCases[0], [data.useCases, selectedId]);
  const completeness = selected ? getCompleteness(selected) : null;
  const missing = new Set(completeness?.missing || []);

  if (!selected) {
    return <div className="rounded-lg border border-app-border bg-white p-8 text-center text-slate-500">No use cases available.</div>;
  }

  const exportMarkdown = () => downloadTextFile(`${selected.useCaseId || "charter"}.md`, buildCharterMarkdown(selected), "text/markdown");
  const copyText = async () => {
    await navigator.clipboard.writeText(buildCharterPlainText(selected));
    alert("Charter text copied.");
  };

  return (
    <div className="space-y-5">
      <div className="no-print rounded-lg border border-app-border bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <label className="min-w-[320px] flex-1">
            <span className="text-sm font-semibold text-slate-700">Select use case</span>
            <select value={selected.id} onChange={(event) => setSelectedId(event.target.value)} className="field mt-2">
              {data.useCases.map((uc) => <option key={uc.id} value={uc.id}>{uc.useCaseId} · {uc.title}</option>)}
            </select>
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={exportMarkdown} className="action-button"><Download size={16} /> Export Charter as Markdown</button>
            <button type="button" onClick={() => printCharterPdf(selected)} className="action-button"><Printer size={16} /> Export Charter as PDF</button>
            <button type="button" onClick={copyText} className="action-button"><Clipboard size={16} /> Copy Charter Text</button>
          </div>
        </div>
      </div>

      <div id="charter-print-area" className="rounded-lg border border-app-border bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-app-border pb-5">
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase text-slate-500"><FileText size={14} /> Approved AI CoE Charter Format</p>
            <h2 className="mt-2 text-2xl font-bold text-app-slate">{selected.title}</h2>
            <p className="mt-1 text-sm text-slate-500">{selected.useCaseId} · {selected.requestingDepartment} · {selected.quarter}</p>
          </div>
          <div className="w-full max-w-sm">
            <CompletenessBadge useCase={selected} showMissing />
          </div>
        </div>

        <div className="grid gap-4">
          <Section number="1" title="Title" missing={missing.has("Title")}>{selected.title}</Section>
          <Section number="2" title="Context" missing={missing.has("Context")}>{selected.context}</Section>
          <Section number="3" title="Problem Statement" missing={missing.has("Problem Statement")}>{selected.problemStatement}</Section>
          <Section number="4" title="Objective" missing={missing.has("Objective")}>{selected.objective}</Section>
          <Section number="5" title="Roles" missing={missing.has("Roles")}>
            {`AGs / Assistant Governors: ${selected.agsAssistantGovernors || "Not set"}
Sponsors: ${selected.sponsors || "Not set"}
Business Execution Partners: ${selected.businessExecutionPartners || "Not set"}
AI Team: ${selected.aiTeam || "Not set"}`}
          </Section>
          <Section number="6" title="Key Business Outcomes" missing={missing.has("Key Business Outcomes")}>{selected.keyBusinessOutcomes}</Section>
          <Section number="7" title="AI Solution" missing={["AI Solution", "Input", "Output", "Out of Scope"].some((item) => missing.has(item))}>
            {`${selected.aiSolution || "Not set"}

Input: ${selected.aiSolutionInput || "Not set"}
Output: ${selected.aiSolutionOutput || "Not set"}
Out of Scope: ${selected.outOfScope || "Not set"}`}
          </Section>
          <Section number="8" title="Integration" missing={missing.has("Integration")}>{selected.integration}</Section>
          <Section number="9" title="External Reviews & Approvals" missing={missing.has("External Reviews & Approvals")}>{selected.externalReviewsApprovals}</Section>
          <section className={`rounded-lg border p-4 ${missing.has("Timeline") ? "border-orange-200 bg-orange-50/40" : "border-app-border bg-white"}`}>
            <div className="mb-2 flex items-center justify-between"><h3 className="text-sm font-bold uppercase text-app-slate">10. Timeline</h3>{missing.has("Timeline") ? <Badge tone="orange">Missing</Badge> : null}</div>
            <CharterTable headers={["Milestone", "Date", "Description / Deliverable"]} rows={selected.timeline?.map((row) => ({ id: row.id, cells: [row.milestone, row.date, row.descriptionDeliverable] }))} empty="No timeline rows entered." />
          </section>
          <section className={`rounded-lg border p-4 ${missing.has("Risks & Dependencies") ? "border-orange-200 bg-orange-50/40" : "border-app-border bg-white"}`}>
            <div className="mb-2 flex items-center justify-between"><h3 className="text-sm font-bold uppercase text-app-slate">11. Risks & Dependencies</h3>{missing.has("Risks & Dependencies") ? <Badge tone="orange">Missing</Badge> : null}</div>
            <CharterTable headers={["Risk / Dependency", "Action to Avoid, Resolve, or Mitigate", "Responsible Team"]} rows={selected.risksDependencies?.map((row) => ({ id: row.id, cells: [row.riskDependency, row.mitigationAction, row.responsibleTeam] }))} empty="No risks or dependencies entered." />
          </section>
        </div>
      </div>
    </div>
  );
}
