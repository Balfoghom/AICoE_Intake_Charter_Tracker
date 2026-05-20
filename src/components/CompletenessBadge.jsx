import Badge from "./Badge";
import { getCompleteness } from "../utils/charterCompleteness";

export default function CompletenessBadge({ useCase, showMissing = false }) {
  const completeness = getCompleteness(useCase);
  return (
    <div>
      <div className="flex items-center gap-2">
        <Badge>{completeness.badge}</Badge>
        <span className="text-sm font-semibold text-slate-700">{completeness.percentage}%</span>
      </div>
      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-app-blue" style={{ width: `${completeness.percentage}%` }} />
      </div>
      {showMissing && completeness.missing.length ? (
        <p className="mt-2 text-xs text-slate-500">Missing: {completeness.missing.join(", ")}</p>
      ) : null}
    </div>
  );
}
