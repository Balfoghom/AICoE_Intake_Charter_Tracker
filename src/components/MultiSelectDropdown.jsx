export default function MultiSelectDropdown({ label, options, selectedIds = [], onChange, getLabel }) {
  const selected = options.filter((option) => selectedIds.includes(option.id));
  const toggle = (id) => {
    onChange(selectedIds.includes(id) ? selectedIds.filter((item) => item !== id) : [...selectedIds, id]);
  };

  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <div className="mt-2 rounded-lg border border-app-border bg-white p-3">
        <div className="mb-2 flex flex-wrap gap-2">
          {selected.length ? (
            selected.map((item) => (
              <span key={item.id} className="rounded-md bg-app-lavenderLight px-2 py-1 text-xs font-semibold text-violet-700">
                {getLabel(item)}
              </span>
            ))
          ) : (
            <span className="text-xs text-slate-400">No items selected</span>
          )}
        </div>
        <div className="max-h-40 space-y-1 overflow-auto border-t border-app-border pt-2">
          {options.map((option) => (
            <label key={option.id} className="flex cursor-pointer items-start gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-slate-50">
              <input
                type="checkbox"
                checked={selectedIds.includes(option.id)}
                onChange={() => toggle(option.id)}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-app-blue"
              />
              <span>
                <span className="font-medium text-slate-700">{getLabel(option)}</span>
                {option.status === "Archived" ? <span className="ml-2 text-xs text-orange-600">Archived</span> : null}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
