import Badge from "./Badge";
import CompletenessBadge from "./CompletenessBadge";
import { labelsForIds } from "../utils/alignmentUtils";

export default function UseCaseTable({ useCases, data, onEdit, compact = false }) {
  if (!useCases.length) {
    return (
      <div className="rounded-lg border border-dashed border-app-border bg-white p-8 text-center">
        <p className="font-semibold text-app-slate">No use cases match the current filters.</p>
        <p className="mt-1 text-sm text-slate-500">Adjust filters or add a new use case.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-app-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-app-slate text-xs uppercase text-white">
            <tr>
              <th className="px-4 py-3">Use Case ID</th>
              <th className="px-4 py-3">Title + Department</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Quarter</th>
              <th className="px-4 py-3">AI CoE Owner</th>
              {!compact ? <th className="px-4 py-3">Charter Readiness</th> : null}
              {!compact ? <th className="px-4 py-3">GM Approval</th> : null}
              {!compact ? <th className="px-4 py-3">Handoff Status</th> : null}
              {!compact ? <th className="px-4 py-3">Company Strategy</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {useCases.map((uc) => (
              <tr key={uc.id} onClick={() => onEdit(uc)} className="cursor-pointer bg-white transition hover:bg-slate-50">
                <td className="whitespace-nowrap px-4 py-3 font-semibold text-app-slate">{uc.useCaseId}</td>
                <td className="min-w-[260px] px-4 py-3">
                  <p className="font-semibold text-app-slate">{uc.title}</p>
                  <p className="text-xs text-slate-500">{uc.requestingDepartment}</p>
                </td>
                <td className="px-4 py-3"><Badge>{uc.status}</Badge></td>
                <td className="px-4 py-3"><Badge>{uc.priority}</Badge></td>
                <td className="px-4 py-3 font-semibold text-slate-700">{uc.quarter}</td>
                <td className="px-4 py-3 text-slate-600">{uc.aiCoeOwner || "Not set"}</td>
                {!compact ? (
                  <td className="min-w-[150px] px-4 py-3"><CompletenessBadge useCase={uc} /></td>
                ) : null}
                {!compact ? <td className="px-4 py-3"><Badge>{uc.gmApprovalStatus}</Badge></td> : null}
                {!compact ? <td className="px-4 py-3"><Badge>{uc.aiDevelopmentHandoffStatus}</Badge></td> : null}
                {!compact ? (
                  <td className="max-w-[220px] px-4 py-3 text-xs text-slate-600">
                    {labelsForIds(uc.companyStrategyIds, data.companyStrategies, "strategy").join(", ") || "None"}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
