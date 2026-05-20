import { Archive, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { today, uid } from "../utils/formatters";
import Badge from "./Badge";

function emptyItem(type) {
  const base = {
    id: uid(type),
    description: "",
    source: "",
    sourceDate: "",
    status: "Draft",
    notes: "",
    createdDate: today(),
    updatedDate: today()
  };
  if (type === "strategy") return { ...base, strategyItem: "", year: "2026" };
  if (type === "kpi") return { ...base, departmentKpi: "", period: "2026" };
  return { ...base, objective: "", period: "2026 H1" };
}

export default function ReferenceTable({ title, type, items, onChange }) {
  const [editing, setEditing] = useState(null);
  const primary = type === "strategy" ? "strategyItem" : type === "kpi" ? "departmentKpi" : "objective";
  const periodField = type === "strategy" ? "year" : "period";
  const primaryLabel = type === "strategy" ? "Strategy Item" : type === "kpi" ? "Department KPI" : "AI CoE Objective";

  const save = (item) => {
    const updated = { ...item, updatedDate: today() };
    onChange(items.some((row) => row.id === updated.id) ? items.map((row) => (row.id === updated.id ? updated : row)) : [...items, updated]);
    setEditing(null);
  };

  const archive = (item) => onChange(items.map((row) => (row.id === item.id ? { ...row, status: "Archived", updatedDate: today() } : row)));
  const remove = (item) => {
    if (confirm("Delete this item? Archive is preferred unless this was created by mistake.")) {
      onChange(items.filter((row) => row.id !== item.id));
    }
  };

  return (
    <section className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-app-slate">{title}</h3>
          <p className="text-sm text-slate-500">Add, edit, archive, or delete reference items. Archived items remain visible on old linked use cases.</p>
        </div>
        <button type="button" onClick={() => setEditing(emptyItem(type))} className="inline-flex items-center gap-2 rounded-md bg-app-slate px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700">
          <Plus size={16} /> Add item
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-app-border">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-app-slate text-xs uppercase text-white">
            <tr>
              <th className="px-3 py-2">{primaryLabel}</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">{periodField === "year" ? "Year" : "Period"}</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-3 py-3">
                  <p className="font-semibold text-app-slate">{item[primary]}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.description}</p>
                </td>
                <td className="px-3 py-3 text-slate-600">{item.source || "Not set"}</td>
                <td className="px-3 py-3 text-slate-600">{item[periodField] || "Not set"}</td>
                <td className="px-3 py-3"><Badge>{item.status}</Badge></td>
                <td className="px-3 py-3">
                  <div className="flex gap-1">
                    <button type="button" onClick={() => setEditing(item)} className="icon-button" title="Edit"><Pencil size={15} /></button>
                    <button type="button" onClick={() => archive(item)} className="icon-button text-orange-600" title="Archive"><Archive size={15} /></button>
                    <button type="button" onClick={() => remove(item)} className="icon-button text-red-600" title="Delete"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div className="fixed inset-0 z-50 bg-slate-950/50 p-4">
          <div className="mx-auto mt-16 max-w-2xl rounded-lg bg-white p-5 shadow-soft">
            <h4 className="text-lg font-bold text-app-slate">Edit {primaryLabel}</h4>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label className="md:col-span-2">
                <span className="text-sm font-semibold text-slate-700">{primaryLabel}</span>
                <input className="field mt-2" value={editing[primary]} onChange={(event) => setEditing({ ...editing, [primary]: event.target.value })} />
              </label>
              <label className="md:col-span-2">
                <span className="text-sm font-semibold text-slate-700">Description</span>
                <textarea className="field mt-2" rows="3" value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} />
              </label>
              <label><span className="text-sm font-semibold text-slate-700">Source</span><input className="field mt-2" value={editing.source} onChange={(event) => setEditing({ ...editing, source: event.target.value })} /></label>
              <label><span className="text-sm font-semibold text-slate-700">Source Date</span><input type="date" className="field mt-2" value={editing.sourceDate} onChange={(event) => setEditing({ ...editing, sourceDate: event.target.value })} /></label>
              <label><span className="text-sm font-semibold text-slate-700">{periodField === "year" ? "Year" : "Period"}</span><input className="field mt-2" value={editing[periodField]} onChange={(event) => setEditing({ ...editing, [periodField]: event.target.value })} /></label>
              <label>
                <span className="text-sm font-semibold text-slate-700">Status</span>
                <select className="field mt-2" value={editing.status} onChange={(event) => setEditing({ ...editing, status: event.target.value })}>
                  {["Active", "Draft", "Archived"].map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
              <label className="md:col-span-2"><span className="text-sm font-semibold text-slate-700">Notes</span><textarea className="field mt-2" rows="3" value={editing.notes} onChange={(event) => setEditing({ ...editing, notes: event.target.value })} /></label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="rounded-md border border-app-border px-4 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">Cancel</button>
              <button type="button" onClick={() => save(editing)} className="rounded-md bg-app-slate px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">Save</button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
