import { AlertTriangle, CheckCircle2, ClipboardList, Send, Target, TrendingUp } from "lucide-react";
import { QUARTERS } from "../data/constants";
import { getOverviewMetrics, isApprovedButNotSent, isBlockedBeforeHandoff } from "../utils/calculations";
import { getValueUsage } from "../utils/valueUsage";
import Badge from "./Badge";
import StatCard from "./StatCard";
import UseCaseTable from "./UseCaseTable";

function QueueCard({ title, items, onEdit }) {
  return (
    <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold text-app-slate">{title}</h3>
        <Badge tone="dark">{items.length}</Badge>
      </div>
      <div className="mt-3 space-y-2">
        {items.slice(0, 4).map((uc) => (
          <button key={uc.id} type="button" onClick={() => onEdit(uc)} className="w-full rounded-md border border-app-border p-3 text-left hover:bg-slate-50">
            <p className="text-sm font-semibold text-app-slate">{uc.title}</p>
            <p className="mt-1 text-xs text-slate-500">{uc.requestingDepartment} · {uc.quarter}</p>
          </button>
        ))}
        {!items.length ? <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-500">No items in this queue.</p> : null}
      </div>
    </div>
  );
}

function BreakdownBar({ label, value, total }) {
  const width = total ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-600">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-app-blue" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export default function OverviewDashboard({ data, onEdit }) {
  const { useCases } = data;
  const metrics = getOverviewMetrics(useCases);
  const valueUsage = getValueUsage(useCases, data.valueCategories);

  const statusCards = [
    ["Total Use Cases", useCases.length, ClipboardList],
    ["New Requests", metrics.byStatus["New Request"] || 0, ClipboardList],
    ["Clarification Needed", metrics.byStatus["Clarification Needed"] || 0, AlertTriangle],
    ["Charter Drafting", metrics.byStatus["Charter Drafting"] || 0, ClipboardList],
    ["Ready for GM Review", metrics.byStatus["Ready for GM Review"] || 0, Target],
    ["Pending GM Approval", metrics.byStatus["Pending GM Approval"] || 0, Target],
    ["Approved", metrics.byStatus.Approved || 0, CheckCircle2],
    ["Sent to AI Development", metrics.byStatus["Sent to AI Development"] || 0, Send],
    ["In Development", metrics.byStatus["In Development"] || 0, TrendingUp],
    ["Done", metrics.byStatus.Done || 0, CheckCircle2],
    ["Deferred / Rejected", (metrics.byStatus.Deferred || 0) + (metrics.byStatus.Rejected || 0), AlertTriangle]
  ];

  const gmReady = useCases.filter((uc) => uc.status === "Ready for GM Review");
  const gmPending = useCases.filter((uc) => uc.status === "Pending GM Approval" || uc.gmApprovalStatus === "Pending");
  const gmDirection = useCases.filter((uc) => uc.decisionNeededFromGm?.trim() || uc.gmApprovalStatus === "Direction Needed");
  const approvedNotSent = useCases.filter(isApprovedButNotSent);
  const sent = useCases.filter((uc) => uc.aiDevelopmentHandoffStatus === "Sent to AI Development");
  const inDevelopment = useCases.filter((uc) => uc.status === "In Development");
  const blocked = useCases.filter(isBlockedBeforeHandoff);

  const alignedStrategy = useCases.filter((uc) => uc.companyStrategyIds?.length).length;
  const alignedKpi = useCases.filter((uc) => uc.departmentKpiIds?.length).length;
  const alignedObjective = useCases.filter((uc) => uc.aiCoeObjectiveIds?.length).length;
  const unaligned = useCases.filter((uc) => !uc.companyStrategyIds?.length && !uc.departmentKpiIds?.length && !uc.aiCoeObjectiveIds?.length).length;
  const valueGroupCounts = valueUsage.rows.reduce((acc, row) => {
    acc[row.group] = (acc[row.group] || 0) + row.linkedCount;
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold text-app-slate">GM-Ready Overview</h2>
            <p className="mt-1 text-sm text-slate-500">Pipeline, approvals, handoff, and charter readiness in one meeting view.</p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6">
          {statusCards.map(([label, value, Icon], index) => (
            <StatCard key={label} label={label} value={value} icon={Icon} accent={index % 3 === 0 ? "lavender" : "blue"} />
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <QueueCard title="Use Cases Ready for GM Review" items={gmReady} onEdit={onEdit} />
        <QueueCard title="Use Cases Pending GM Approval" items={gmPending} onEdit={onEdit} />
        <QueueCard title="Use Cases Needing GM Direction" items={gmDirection} onEdit={onEdit} />
      </section>

      <section className="grid gap-4 lg:grid-cols-4">
        <QueueCard title="Approved but Not Sent" items={approvedNotSent} onEdit={onEdit} />
        <QueueCard title="Sent to AI Development" items={sent} onEdit={onEdit} />
        <QueueCard title="In Development" items={inDevelopment} onEdit={onEdit} />
        <QueueCard title="Blocked Before Handoff" items={blocked} onEdit={onEdit} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
          <h3 className="font-bold text-app-slate">Quarterly Pipeline</h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {QUARTERS.map((quarter) => {
              const q = metrics.quarters.find((item) => item.quarter === quarter);
              return (
                <div key={quarter} className="rounded-lg border border-app-border p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-app-slate">{quarter}</p>
                    <Badge>{q.total} total</Badge>
                  </div>
                  <div className="mt-3 space-y-2">
                    {["Approved", "Pending GM Approval", "Sent to AI Development", "In Development", "Done", "Deferred", "Rejected"].map((status) => (
                      <BreakdownBar key={status} label={status} value={q.byStatus[status] || 0} total={q.total} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
            <h3 className="font-bold text-app-slate">Bottleneck Indicators</h3>
            <div className="mt-3 grid gap-2">
              {Object.entries(metrics.missing).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 text-sm">
                  <span className="font-medium text-slate-700">{key.replace(/([A-Z])/g, " $1").replace(/^missing/i, "Missing")}</span>
                  <Badge>{value}</Badge>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
            <h3 className="font-bold text-app-slate">Alignment Snapshot</h3>
            <div className="mt-3 space-y-2">
              <BreakdownBar label="Linked to Company Strategy" value={alignedStrategy} total={useCases.length} />
              <BreakdownBar label="Linked to Department KPIs" value={alignedKpi} total={useCases.length} />
              <BreakdownBar label="Linked to AI CoE Objectives" value={alignedObjective} total={useCases.length} />
              <BreakdownBar label="Without alignment" value={unaligned} total={useCases.length} />
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
          <h3 className="font-bold text-app-slate">Value Snapshot</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <StatCard label="Most Common Value Category" value={valueUsage.mostCategory} />
            <StatCard label="Most Common Value Group" value={valueUsage.mostGroup} accent="lavender" />
          </div>
          <div className="mt-4 space-y-2">
            {Object.entries(valueGroupCounts).map(([group, count]) => (
              <BreakdownBar key={group} label={group} value={count} total={useCases.length} />
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
          <h3 className="font-bold text-app-slate">Top Value Categories</h3>
          <div className="mt-3 space-y-2">
            {valueUsage.rows.filter((row) => row.linkedCount > 0).sort((a, b) => b.linkedCount - a.linkedCount).slice(0, 6).map((row) => (
              <div key={row.id} className="flex items-center justify-between rounded-md border border-app-border px-3 py-2">
                <div>
                  <p className="font-semibold text-app-slate">{row.label}</p>
                  <p className="text-xs text-slate-500">{row.group}</p>
                </div>
                <Badge>{row.linkedCount}</Badge>
              </div>
            ))}
            <p className="pt-2 text-xs text-slate-500">
              Not represented yet: {valueUsage.rows.filter((row) => row.linkedCount === 0).slice(0, 5).map((row) => row.label).join(", ") || "None"}
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="mb-3 font-bold text-app-slate">Recent Operating Table</h3>
        <UseCaseTable useCases={useCases.slice(0, 5)} data={data} onEdit={onEdit} />
      </section>
    </div>
  );
}
