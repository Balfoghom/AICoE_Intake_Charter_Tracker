import { Download, Upload } from "lucide-react";
import { buildUseCasesCsv } from "../utils/exportCsv";
import { buildJsonBackup, parseJsonBackup } from "../utils/exportJson";
import { downloadTextFile } from "../utils/formatters";

export default function ExportImportPanel({ data, onImport }) {
  const exportCsv = () => downloadTextFile("ai-coe-use-cases.csv", buildUseCasesCsv(data), "text/csv");
  const exportJson = () => downloadTextFile("ai-coe-backup.json", buildJsonBackup(data), "application/json");

  const importJson = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      onImport(parseJsonBackup(text));
      event.target.value = "";
    } catch (error) {
      alert(error.message || "Could not import JSON backup.");
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3 rounded-lg border border-app-border bg-white p-3 shadow-sm">
      <button type="button" onClick={exportCsv} className="inline-flex items-center gap-2 rounded-md border border-app-border px-3 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">
        <Download size={16} /> CSV export
      </button>
      <button type="button" onClick={exportJson} className="inline-flex items-center gap-2 rounded-md border border-app-border px-3 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">
        <Download size={16} /> JSON backup export
      </button>
      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-app-border px-3 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">
        <Upload size={16} /> JSON backup import
        <input type="file" accept="application/json,.json" className="hidden" onChange={importJson} />
      </label>
      <span className="text-xs text-slate-500">All data remains in this browser unless exported manually.</span>
    </div>
  );
}
