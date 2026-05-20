import ReferenceTable from "./ReferenceTable";

export default function KpiStrategyTab({ data, setData }) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-app-slate">Strategy & KPIs</h2>
        <p className="mt-1 text-sm text-slate-500">
          Maintain editable alignment references for Company Strategy, Department KPIs, and AI CoE Objectives.
        </p>
      </div>
      <ReferenceTable
        title="Company Strategy"
        type="strategy"
        items={data.companyStrategies}
        onChange={(companyStrategies) => setData((prev) => ({ ...prev, companyStrategies }))}
      />
      <ReferenceTable
        title="Department KPIs"
        type="kpi"
        items={data.departmentKpis}
        onChange={(departmentKpis) => setData((prev) => ({ ...prev, departmentKpis }))}
      />
      <ReferenceTable
        title="AI CoE Objectives"
        type="objective"
        items={data.aiCoeObjectives}
        onChange={(aiCoeObjectives) => setData((prev) => ({ ...prev, aiCoeObjectives }))}
      />
    </div>
  );
}
