import { Plus, Trash2 } from "lucide-react";
import { uid } from "../utils/formatters";

export default function TimelineEditor({ rows = [], onChange }) {
  const update = (id, key, value) => onChange(rows.map((row) => (row.id === id ? { ...row, [key]: value } : row)));
  const add = () => onChange([...rows, { id: uid("timeline"), milestone: "", date: "", descriptionDeliverable: "" }]);
  const remove = (id) => onChange(rows.filter((row) => row.id !== id));

  return (
    <div className="rounded-lg border border-app-border">
      <div className="grid grid-cols-[1fr_150px_1.3fr_44px] bg-app-slate px-3 py-2 text-xs font-bold uppercase text-white">
        <span>Milestone</span>
        <span>Date</span>
        <span>Description / Deliverable</span>
        <span />
      </div>
      <div className="divide-y divide-app-border">
        {rows.map((row) => (
          <div key={row.id} className="grid grid-cols-[1fr_150px_1.3fr_44px] gap-2 p-3">
            <input value={row.milestone} onChange={(event) => update(row.id, "milestone", event.target.value)} className="field" />
            <input type="date" value={row.date} onChange={(event) => update(row.id, "date", event.target.value)} className="field" />
            <input value={row.descriptionDeliverable} onChange={(event) => update(row.id, "descriptionDeliverable", event.target.value)} className="field" />
            <button type="button" onClick={() => remove(row.id)} className="icon-button text-red-600" title="Delete row">
              <Trash2 size={16} />
            </button>
          </div>
        ))}
        {!rows.length ? <p className="p-4 text-sm text-slate-500">No timeline rows yet.</p> : null}
      </div>
      <button type="button" onClick={add} className="m-3 inline-flex items-center gap-2 rounded-md border border-app-border px-3 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">
        <Plus size={16} /> Add row
      </button>
    </div>
  );
}
