import { QUARTERS } from "../data/constants";
import Badge from "./Badge";
import UseCaseTable from "./UseCaseTable";

export default function ByQuarter({ data, onEdit }) {
  const statusGroups = {
    approved: ["Approved"],
    inProgress: ["Triage", "Charter Drafting", "Ready for GM Review", "In Development"],
    pending: ["Pending GM Approval"],
    sent: ["Sent to AI Development"],
    done: ["Done"],
    deferredRejected: ["Deferred", "Rejected"]
  };

  return (
    <div className="space-y-6">
      {QUARTERS.map((quarter) => {
        const items = data.useCases.filter((uc) => uc.quarter === quarter);
        const count = (statuses) => items.filter((uc) => statuses.includes(uc.status)).length;
        return (
          <section key={quarter} className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-app-slate">{quarter}</h2>
                <p className="text-sm text-slate-500">{items.length} total use cases</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Approved {count(statusGroups.approved)}</Badge>
                <Badge>In Progress {count(statusGroups.inProgress)}</Badge>
                <Badge>Pending GM {count(statusGroups.pending)}</Badge>
                <Badge>Sent {count(statusGroups.sent)}</Badge>
                <Badge>Done {count(statusGroups.done)}</Badge>
                <Badge>Deferred / Rejected {count(statusGroups.deferredRejected)}</Badge>
              </div>
            </div>
            <div className="mt-4">
              <UseCaseTable useCases={items} data={data} onEdit={onEdit} compact />
            </div>
          </section>
        );
      })}
    </div>
  );
}
