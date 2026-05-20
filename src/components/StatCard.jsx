export default function StatCard({ label, value, detail, accent = "blue", icon: Icon }) {
  const accentClass = accent === "lavender" ? "bg-violet-50 text-violet-700" : accent === "orange" ? "bg-orange-50 text-orange-700" : "bg-blue-50 text-blue-700";
  return (
    <div className="rounded-lg border border-app-border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-bold text-app-slate">{value}</p>
        </div>
        {Icon ? (
          <div className={`rounded-lg p-2 ${accentClass}`}>
            <Icon size={18} />
          </div>
        ) : null}
      </div>
      {detail ? <p className="mt-2 text-sm text-slate-500">{detail}</p> : null}
    </div>
  );
}
