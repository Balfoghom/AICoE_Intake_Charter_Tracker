import { CheckCircle2, ClipboardList, Clock3, Send, Target } from "lucide-react";
import { QUARTERS } from "../data/constants";
import { getOverviewMetrics } from "../utils/calculations";
import { getCompleteness } from "../utils/charterCompleteness";
import { getValueUsage } from "../utils/valueUsage";
import Badge from "./Badge";

const compactNumber = (value) => new Intl.NumberFormat("en").format(value || 0);

const countStatuses = (items, statuses) => items.filter((item) => statuses.includes(item.status)).length;

const uniqueById = (items) => [...new Map(items.map((item) => [item.id, item])).values()];

const priorityRank = { High: 0, Medium: 1, Low: 2, "Not Assessed": 3 };

const sortByPriorityAndDate = (a, b) => {
  const priorityDelta = (priorityRank[a.priority] ?? 4) - (priorityRank[b.priority] ?? 4);
  if (priorityDelta) return priorityDelta;
  return String(b.updatedDate || b.createdDate || "").localeCompare(String(a.updatedDate || a.createdDate || ""));
};

const toDateLabel = (value) => {
  if (!value) return "Not set";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", { month: "short", day: "2-digit", year: "numeric" }).format(date);
};

const percent = (value, total) => (total ? Math.round((value / total) * 100) : 0);

const Card = ({ title, subtitle, children, className = "" }) => (
  <section className={`rounded-lg bg-white p-5 shadow-sm ring-1 ring-slate-200/70 ${className}`}>
    <div className="mb-5">
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
    </div>
    {children}
  </section>
);

function ExecutiveKpiCard({ label, value, helper, icon: Icon, accent = "blue" }) {
  const accents = {
    blue: { icon: "bg-[#EEF4FF] text-[#385C8E]", line: "bg-[#4E6E9E]" },
    lavender: { icon: "bg-violet-50 text-violet-700", line: "bg-violet-500" },
    green: { icon: "bg-emerald-50 text-emerald-700", line: "bg-emerald-500" },
    orange: { icon: "bg-orange-50 text-orange-700", line: "bg-orange-500" }
  };
  const selectedAccent = accents[accent] || accents.blue;

  return (
    <div className="relative overflow-hidden rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-200/70">
      <div className={`absolute left-0 top-0 h-full w-1 ${selectedAccent.line}`} />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-bold leading-none text-slate-950">{compactNumber(value)}</p>
        </div>
        {Icon ? (
          <div className={`rounded-lg p-2 ${selectedAccent.icon}`}>
            <Icon size={18} />
          </div>
        ) : null}
      </div>
      <p className="mt-3 text-sm leading-5 text-slate-500">{helper}</p>
    </div>
  );
}

function HorizontalBar({ label, value, total, color = "bg-[#4E6E9E]", muted = false }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500">{compactNumber(value)}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${muted ? "bg-slate-300" : color}`} style={{ width: `${percent(value, total)}%` }} />
      </div>
    </div>
  );
}

function PipelineHealthCard({ groups, total }) {
  return (
    <Card title="Pipeline Health" subtitle="Compact view of where use cases are sitting across the intake-to-handoff path.">
      <div className="flex h-3 overflow-hidden rounded-full bg-slate-100">
        {groups.map((group) => (
          <div key={group.label} className={group.barClass} style={{ width: `${percent(group.value, total)}%` }} title={`${group.label}: ${group.value}`} />
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label} className="rounded-lg bg-slate-50 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${group.barClass}`} />
                <p className="text-sm font-semibold text-slate-800">{group.label}</p>
              </div>
              <span className="text-lg font-bold text-slate-950">{compactNumber(group.value)}</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">{percent(group.value, total)}% of portfolio</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function GmDecisionQueue({ readyCount, pendingCount, directionCount, items, onEdit }) {
  return (
    <Card title="GM Decision Queue" subtitle="Highest signal items that need GM review, approval, or direction.">
      <div className="grid grid-cols-3 gap-2">
        <QueueMetric label="Ready" value={readyCount} />
        <QueueMetric label="Pending" value={pendingCount} tone="orange" />
        <QueueMetric label="Direction" value={directionCount} tone="lavender" />
      </div>

      <div className="mt-5 space-y-3">
        {items.slice(0, 3).map((useCase) => {
          const completeness = getCompleteness(useCase);
          return (
            <button
              key={useCase.id}
              type="button"
              onClick={() => onEdit(useCase)}
              className="w-full rounded-lg bg-slate-50 p-3 text-left transition hover:bg-slate-100"
            >
              <p className="text-sm font-bold leading-5 text-slate-900">{useCase.title || "Untitled use case"}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge>{useCase.status}</Badge>
                <Badge>{useCase.priority}</Badge>
                <Badge tone="gray">{useCase.quarter || "No quarter"}</Badge>
                <Badge>{completeness.badge}</Badge>
              </div>
            </button>
          );
        })}
        {!items.length ? (
          <div className="rounded-lg bg-slate-50 px-4 py-6 text-center">
            <p className="text-sm font-semibold text-slate-700">No GM attention items right now.</p>
            <p className="mt-1 text-sm text-slate-500">The queue is clear based on current statuses and GM fields.</p>
          </div>
        ) : null}
      </div>
    </Card>
  );
}

function QueueMetric({ label, value, tone = "blue" }) {
  const toneClass = {
    blue: "bg-[#EEF4FF] text-[#385C8E]",
    orange: "bg-orange-50 text-orange-700",
    lavender: "bg-violet-50 text-violet-700"
  }[tone];

  return (
    <div className={`rounded-lg px-3 py-3 text-center ${toneClass}`}>
      <p className="text-2xl font-bold leading-none">{compactNumber(value)}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide">{label}</p>
    </div>
  );
}

function CharterReadinessCard({ average, readinessCounts, missingRows }) {
  const topBottlenecks = [...missingRows].filter((row) => row.value > 0).sort((a, b) => b.value - a.value).slice(0, 3);

  return (
    <Card title="Charter Readiness" subtitle="Completeness and the most common charter gaps before handoff.">
      <div className="flex items-end justify-between gap-4 rounded-lg bg-slate-50 p-4">
        <div>
          <p className="text-sm font-semibold text-slate-600">Average completeness</p>
          <p className="mt-2 text-4xl font-bold leading-none text-slate-950">{average}%</p>
        </div>
        <div className="w-32">
          <div className="h-2 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-[#4E6E9E]" style={{ width: `${average}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <MiniCount label="Ready" value={readinessCounts.Ready || 0} tone="green" />
        <MiniCount label="Nearly" value={readinessCounts["Nearly Ready"] || 0} tone="blue" />
        <MiniCount label="Needs Info" value={(readinessCounts["Needs Info"] || 0) + (readinessCounts.Draft || 0)} tone="orange" />
      </div>

      <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
        {missingRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2 text-sm last:border-0">
            <span className="text-slate-600">{row.label}</span>
            <span className="font-bold text-slate-900">{compactNumber(row.value)}</span>
          </div>
        ))}
      </div>

      {topBottlenecks.length ? (
        <p className="mt-4 rounded-lg bg-orange-50 px-3 py-2 text-sm text-orange-800">
          Top bottlenecks: {topBottlenecks.map((row) => row.label).join(", ")}.
        </p>
      ) : null}
    </Card>
  );
}

function MiniCount({ label, value, tone }) {
  const toneClass = {
    green: "bg-emerald-50 text-emerald-700",
    blue: "bg-[#EEF4FF] text-[#385C8E]",
    orange: "bg-orange-50 text-orange-700"
  }[tone];

  return (
    <div className={`rounded-lg px-3 py-3 ${toneClass}`}>
      <p className="text-xl font-bold leading-none">{compactNumber(value)}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wide">{label}</p>
    </div>
  );
}

function QuarterlyPipelineCard({ quarters, total }) {
  return (
    <Card title="Quarterly Pipeline" subtitle="Use case volume and decision progress by quarter.">
      <div className="grid gap-4 md:grid-cols-2">
        {quarters.map((quarter) => (
          <div key={quarter.quarter} className="rounded-lg bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-bold text-slate-950">{quarter.quarter}</p>
              <Badge tone="gray">{quarter.total} total</Badge>
            </div>
            <div className="mt-4 space-y-3">
              <HorizontalBar label="Done / Approved" value={quarter.doneApproved} total={Math.max(quarter.total, 1)} color="bg-emerald-500" />
              <HorizontalBar label="In progress" value={quarter.inProgress} total={Math.max(quarter.total, 1)} color="bg-[#4E6E9E]" />
              <HorizontalBar label="Pending GM" value={quarter.pendingGm} total={Math.max(quarter.total, 1)} color="bg-orange-400" />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-500">Portfolio total: {compactNumber(total)} use cases across the annual pipeline.</p>
    </Card>
  );
}

function AlignmentSnapshotCard({ rows, total }) {
  return (
    <Card title="Strategy & KPI Alignment" subtitle="Coverage against the strategic reference libraries.">
      <div className="space-y-4">
        {rows.map((row) => (
          <HorizontalBar key={row.label} label={row.label} value={row.value} total={total} color={row.color} muted={row.muted} />
        ))}
      </div>
    </Card>
  );
}

function ValueMixCard({ topCategories, topGroup, missingCount, total }) {
  return (
    <Card title="Value & Impact Mix" subtitle="Top represented value categories without turning the page into a library view.">
      <div className="rounded-lg bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-600">Top value group</p>
        <p className="mt-2 text-xl font-bold text-slate-950">{topGroup}</p>
      </div>
      <div className="mt-5 space-y-4">
        {topCategories.map((row) => (
          <HorizontalBar key={row.id} label={row.label} value={row.linkedCount} total={Math.max(total, 1)} color="bg-violet-500" />
        ))}
        {!topCategories.length ? <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">No value categories are linked yet.</p> : null}
      </div>
      <p className="mt-4 text-sm text-slate-500">
        Value categories not represented yet: <span className="font-semibold text-slate-700">{compactNumber(missingCount)}</span>. View more in Value & Impact Library.
      </p>
    </Card>
  );
}

function RecentUseCasesCard({ items, onEdit }) {
  return (
    <Card title="Recent Use Cases" subtitle="Recently updated records for quick meeting context.">
      <div className="overflow-hidden rounded-lg bg-slate-50">
        <div className="grid grid-cols-[minmax(220px,1fr)_150px_80px_120px_150px] gap-3 border-b border-slate-200 px-4 py-3 text-xs font-bold uppercase tracking-wide text-slate-500 max-lg:hidden">
          <span>Use case</span>
          <span>Status</span>
          <span>Quarter</span>
          <span>Updated</span>
          <span>AI CoE owner</span>
        </div>
        <div className="divide-y divide-slate-200">
          {items.map((useCase) => (
            <button
              key={useCase.id}
              type="button"
              onClick={() => onEdit(useCase)}
              className="grid w-full gap-3 px-4 py-3 text-left transition hover:bg-white lg:grid-cols-[minmax(220px,1fr)_150px_80px_120px_150px]"
            >
              <span className="text-sm font-bold text-slate-900">{useCase.title || "Untitled use case"}</span>
              <span><Badge>{useCase.status}</Badge></span>
              <span className="text-sm text-slate-600">{useCase.quarter || "Not set"}</span>
              <span className="text-sm text-slate-600">{toDateLabel(useCase.updatedDate || useCase.createdDate)}</span>
              <span className="text-sm text-slate-600">{useCase.aiCoeOwner || "Not set"}</span>
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}

export default function OverviewDashboard({ data, onEdit }) {
  const { useCases } = data;
  const total = useCases.length;
  const metrics = getOverviewMetrics(useCases);
  const valueUsage = getValueUsage(useCases, data.valueCategories);

  const gmReady = useCases.filter((useCase) => useCase.status === "Ready for GM Review");
  const gmPending = useCases.filter((useCase) => useCase.status === "Pending GM Approval" || useCase.gmApprovalStatus === "Pending");
  const gmDirection = useCases.filter((useCase) => useCase.decisionNeededFromGm?.trim() || useCase.gmApprovalStatus === "Direction Needed");
  const gmAttentionItems = uniqueById([...gmDirection, ...gmPending, ...gmReady]).sort(sortByPriorityAndDate);

  const approvedCount = useCases.filter((useCase) => useCase.status === "Approved" || useCase.gmApprovalStatus === "Approved").length;
  const sentToDevelopmentCount = useCases.filter((useCase) =>
    ["Sent to AI Development", "Accepted"].includes(useCase.aiDevelopmentHandoffStatus) ||
    ["Sent to AI Development", "In Development"].includes(useCase.status)
  ).length;

  const pipelineGroups = [
    { label: "New / Triage", value: countStatuses(useCases, ["New Request", "Triage"]), barClass: "bg-slate-400" },
    { label: "Clarification Needed", value: countStatuses(useCases, ["Clarification Needed"]), barClass: "bg-orange-400" },
    { label: "Charter Drafting", value: countStatuses(useCases, ["Charter Drafting"]), barClass: "bg-violet-400" },
    { label: "Ready / Pending GM", value: countStatuses(useCases, ["Ready for GM Review", "Pending GM Approval"]), barClass: "bg-[#4E6E9E]" },
    { label: "Approved / Handoff", value: countStatuses(useCases, ["Approved", "Sent to AI Development", "In Development"]), barClass: "bg-emerald-500" },
    { label: "Done / Deferred / Rejected", value: countStatuses(useCases, ["Done", "Deferred", "Rejected", "Redirected", "Duplicate"]), barClass: "bg-slate-600" }
  ];

  const completeness = useCases.map((useCase) => getCompleteness(useCase));
  const averageCompleteness = total ? Math.round(completeness.reduce((sum, item) => sum + item.percentage, 0) / total) : 0;
  const readinessCounts = completeness.reduce((acc, item) => {
    acc[item.badge] = (acc[item.badge] || 0) + 1;
    return acc;
  }, {});

  const missingRows = [
    { label: "Missing Problem Statement", value: metrics.missing.missingProblemStatement },
    { label: "Missing Objective", value: metrics.missing.missingObjective },
    { label: "Missing Key Business Outcomes", value: metrics.missing.missingKeyBusinessOutcomes },
    { label: "Missing AI Solution Input/Output", value: metrics.missing.missingInputOutput },
    { label: "Missing Timeline", value: metrics.missing.missingTimeline },
    { label: "Missing Risks & Dependencies", value: metrics.missing.missingRisksDependencies }
  ];

  const quarterlySummary = QUARTERS.map((quarter) => {
    const items = useCases.filter((useCase) => useCase.quarter === quarter);
    return {
      quarter,
      total: items.length,
      doneApproved: countStatuses(items, ["Done", "Approved", "Sent to AI Development"]),
      inProgress: countStatuses(items, ["New Request", "Triage", "Clarification Needed", "Charter Drafting", "Ready for GM Review", "In Development"]),
      pendingGm: items.filter((useCase) => useCase.status === "Pending GM Approval" || useCase.gmApprovalStatus === "Pending").length
    };
  });

  const alignedStrategy = useCases.filter((useCase) => useCase.companyStrategyIds?.length).length;
  const alignedKpi = useCases.filter((useCase) => useCase.departmentKpiIds?.length).length;
  const alignedObjective = useCases.filter((useCase) => useCase.aiCoeObjectiveIds?.length).length;
  const missingAlignment = useCases.filter((useCase) =>
    !useCase.companyStrategyIds?.length &&
    !useCase.departmentKpiIds?.length &&
    !useCase.aiCoeObjectiveIds?.length
  ).length;

  const alignmentRows = [
    { label: "Linked to Company Strategy", value: alignedStrategy, color: "bg-[#4E6E9E]" },
    { label: "Linked to Department KPIs", value: alignedKpi, color: "bg-violet-500" },
    { label: "Linked to AI CoE Objectives", value: alignedObjective, color: "bg-emerald-500" },
    { label: "Missing alignment", value: missingAlignment, color: "bg-orange-400" }
  ];

  const topValueCategories = valueUsage.rows
    .filter((row) => row.linkedCount > 0)
    .sort((a, b) => b.linkedCount - a.linkedCount)
    .slice(0, 3);

  const recentUseCases = [...useCases]
    .sort((a, b) => String(b.updatedDate || b.createdDate || "").localeCompare(String(a.updatedDate || a.createdDate || "")))
    .slice(0, 5);

  const latestUpdated = recentUseCases[0]?.updatedDate || recentUseCases[0]?.createdDate;

  const topKpis = [
    { label: "Total Use Cases", value: total, helper: "Active portfolio records", icon: ClipboardList, accent: "blue" },
    { label: "Ready for GM Review", value: gmReady.length, helper: "Charters ready for review", icon: Target, accent: "lavender" },
    { label: "Pending GM Approval", value: gmPending.length, helper: "Awaiting GM decision", icon: Clock3, accent: "orange" },
    { label: "Approved", value: approvedCount, helper: "GM-approved scope", icon: CheckCircle2, accent: "green" },
    { label: "Sent / In Development", value: sentToDevelopmentCount, helper: "Handoff or delivery active", icon: Send, accent: "blue" }
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-lg bg-slate-950 px-6 py-6 text-white shadow-soft">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-200">Executive dashboard</p>
            <h2 className="mt-2 text-3xl font-bold tracking-normal">AI CoE Portfolio Overview</h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
              Use case intake, charter readiness, GM approval, and AI Development handoff visibility.
            </p>
          </div>
          <div className="rounded-lg bg-white/10 px-4 py-3 text-sm text-slate-200 ring-1 ring-white/15">
            <span className="font-semibold text-white">Last updated:</span> {toDateLabel(latestUpdated)}
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {topKpis.map((kpi) => (
          <ExecutiveKpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <div className="grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <PipelineHealthCard groups={pipelineGroups} total={total} />
        <GmDecisionQueue
          readyCount={gmReady.length}
          pendingCount={gmPending.length}
          directionCount={gmDirection.length}
          items={gmAttentionItems}
          onEdit={onEdit}
        />
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.85fr_1.15fr]">
        <CharterReadinessCard average={averageCompleteness} readinessCounts={readinessCounts} missingRows={missingRows} />
        <QuarterlyPipelineCard quarters={quarterlySummary} total={total} />
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <AlignmentSnapshotCard rows={alignmentRows} total={Math.max(total, 1)} />
        <ValueMixCard topCategories={topValueCategories} topGroup={valueUsage.mostGroup} missingCount={valueUsage.notUsedCount} total={total} />
      </div>

      <RecentUseCasesCard items={recentUseCases} onEdit={onEdit} />
    </div>
  );
}
