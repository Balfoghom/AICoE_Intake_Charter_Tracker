import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { GM_APPROVAL_OPTIONS, HANDOFF_OPTIONS, PRIORITY_OPTIONS, QUARTERS, STATUS_OPTIONS } from "../data/constants";
import { normalize } from "../utils/formatters";
import ExportImportPanel from "./ExportImportPanel";
import UseCaseTable from "./UseCaseTable";

const all = "All";

function Filter({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase text-slate-500">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="field mt-1">
        {[all, ...options].map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function AllUseCases({ data, onAdd, onEdit, onImport }) {
  const [filters, setFilters] = useState({
    status: all,
    priority: all,
    quarter: all,
    department: all,
    owner: all,
    gm: all,
    handoff: all,
    strategy: all,
    kpi: all,
    value: all
  });

  const departments = [...new Set(data.useCases.map((uc) => uc.requestingDepartment).filter(Boolean))];
  const owners = [...new Set(data.useCases.map((uc) => uc.aiCoeOwner).filter(Boolean))];

  const filtered = useMemo(() => {
    return data.useCases.filter((uc) => {
      if (filters.status !== all && uc.status !== filters.status) return false;
      if (filters.priority !== all && uc.priority !== filters.priority) return false;
      if (filters.quarter !== all && uc.quarter !== filters.quarter) return false;
      if (filters.department !== all && uc.requestingDepartment !== filters.department) return false;
      if (filters.owner !== all && uc.aiCoeOwner !== filters.owner) return false;
      if (filters.gm !== all && uc.gmApprovalStatus !== filters.gm) return false;
      if (filters.handoff !== all && uc.aiDevelopmentHandoffStatus !== filters.handoff) return false;
      if (filters.strategy !== all && !uc.companyStrategyIds?.includes(filters.strategy)) return false;
      if (filters.kpi !== all && !uc.departmentKpiIds?.includes(filters.kpi)) return false;
      if (filters.value !== all && !uc.valueCategoryIds?.includes(filters.value)) return false;
      return true;
    });
  }, [data.useCases, filters]);

  const set = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-app-slate">All Use Cases</h2>
          <p className="text-sm text-slate-500">Main operating table for AI CoE intake, chartering, approval, and handoff.</p>
        </div>
        <button type="button" onClick={onAdd} className="inline-flex items-center gap-2 rounded-md bg-app-slate px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
          <Plus size={16} /> Add Use Case
        </button>
      </div>

      <ExportImportPanel data={data} onImport={onImport} />

      <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-3 xl:grid-cols-5">
          <Filter label="Status" value={filters.status} onChange={(value) => set("status", value)} options={STATUS_OPTIONS} />
          <Filter label="Priority" value={filters.priority} onChange={(value) => set("priority", value)} options={PRIORITY_OPTIONS} />
          <Filter label="Quarter" value={filters.quarter} onChange={(value) => set("quarter", value)} options={QUARTERS} />
          <Filter label="Department" value={filters.department} onChange={(value) => set("department", value)} options={departments} />
          <Filter label="AI CoE Owner" value={filters.owner} onChange={(value) => set("owner", value)} options={owners} />
          <Filter label="GM Approval" value={filters.gm} onChange={(value) => set("gm", value)} options={GM_APPROVAL_OPTIONS} />
          <Filter label="Handoff" value={filters.handoff} onChange={(value) => set("handoff", value)} options={HANDOFF_OPTIONS} />
          <Filter label="Company Strategy" value={filters.strategy} onChange={(value) => set("strategy", value)} options={data.companyStrategies.map((item) => item.id)} />
          <Filter label="Department KPI" value={filters.kpi} onChange={(value) => set("kpi", value)} options={data.departmentKpis.map((item) => item.id)} />
          <Filter label="Value Category" value={filters.value} onChange={(value) => set("value", value)} options={data.valueCategories.map((item) => item.id)} />
        </div>
        <p className="mt-3 text-xs text-slate-500">
          Showing {filtered.length} of {data.useCases.length}. Strategy, KPI, and value filters use linked IDs for reliable local-first backup and restore.
        </p>
      </div>

      <UseCaseTable useCases={filtered.sort((a, b) => normalize(a.useCaseId).localeCompare(normalize(b.useCaseId)))} data={data} onEdit={onEdit} />
    </div>
  );
}
