export default function TabNavigation({ tabs, activeTab, onChange }) {
  return (
    <div className="no-print overflow-x-auto border-b border-app-border bg-white">
      <nav className="mx-auto flex max-w-[1440px] gap-1 px-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition ${
              activeTab === tab
                ? "border-app-blue text-app-slate"
                : "border-transparent text-slate-500 hover:text-app-slate"
            }`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
}
