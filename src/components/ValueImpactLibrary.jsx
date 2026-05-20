import { useMemo, useState } from "react";
import { QUARTERS } from "../data/constants";
import { getValueUsage } from "../utils/valueUsage";
import Badge from "./Badge";
import StatCard from "./StatCard";

const all = "All";

export default function ValueImpactLibrary({ data }) {
  const [quarter, setQuarter] = useState(all);
  const [group, setGroup] = useState(all);
  const [usage, setUsage] = useState(all);
  const groups = [...new Set(data.valueCategories.map((item) => item.group))];
  const usageData = useMemo(() => getValueUsage(data.useCases, data.valueCategories, quarter), [data, quarter]);
  const rows = usageData.rows.filter((row) => {
    if (group !== all && row.group !== group) return false;
    if (usage !== all && row.usageStatus !== usage) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-app-slate">Value & Impact Library</h2>
        <p className="mt-1 text-sm text-slate-500">Read-only AI use case value taxonomy connected to pipeline usage.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total Value Categories" value={data.valueCategories.length} />
        <StatCard label="Used in Selected Period" value={usageData.usedCount} accent="lavender" />
        <StatCard label="Not Used in Selected Period" value={usageData.notUsedCount} accent="orange" />
        <StatCard label="Most Common Value Category" value={usageData.mostCategory} />
        <StatCard label="Most Common Value Group" value={usageData.mostGroup} accent="lavender" />
      </div>

      <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-4">
          <label><span className="text-xs font-bold uppercase text-slate-500">Quarter</span><select className="field mt-1" value={quarter} onChange={(event) => setQuarter(event.target.value)}>{[all, ...QUARTERS].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className="text-xs font-bold uppercase text-slate-500">Group</span><select className="field mt-1" value={group} onChange={(event) => setGroup(event.target.value)}>{[all, ...groups].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span className="text-xs font-bold uppercase text-slate-500">Usage</span><select className="field mt-1" value={usage} onChange={(event) => setUsage(event.target.value)}>{[all, "Used", "Not Used"].map((item) => <option key={item}>{item}</option>)}</select></label>
          <div className="flex items-end text-sm text-slate-500">Showing {rows.length} categories</div>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-app-border bg-white shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-app-slate text-xs uppercase text-white">
            <tr>
              <th className="px-4 py-3">Value Category</th>
              <th className="px-4 py-3">Group</th>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Linked Count</th>
              <th className="px-4 py-3">Usage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {rows.map((row) => (
              <tr key={row.id}>
                <td className="px-4 py-3 font-semibold text-app-slate">{row.label}</td>
                <td className="px-4 py-3 text-slate-600">{row.group}</td>
                <td className="px-4 py-3 text-slate-600">{row.description}</td>
                <td className="px-4 py-3"><Badge>{row.linkedCount}</Badge></td>
                <td className="px-4 py-3"><Badge>{row.usageStatus}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
