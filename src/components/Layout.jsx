import { Database, ShieldCheck } from "lucide-react";
import TabNavigation from "./TabNavigation";

export default function Layout({ tabs, activeTab, onTabChange, children }) {
  return (
    <div className="min-h-screen bg-app-bg">
      <header className="no-print border-b border-app-border bg-app-slate text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase text-blue-200">Internal AI CoE Operating Tool</p>
            <h1 className="mt-1 text-2xl font-bold">AI CoE Intake & Charter Tracker</h1>
          </div>
          <div className="hidden items-center gap-3 text-sm text-slate-200 md:flex">
            <span className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-3 py-2">
              <Database size={16} /> Local IndexedDB
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-slate-600 px-3 py-2">
              <ShieldCheck size={16} /> Demo only
            </span>
          </div>
        </div>
      </header>
      <TabNavigation tabs={tabs} activeTab={activeTab} onChange={onTabChange} />
      <main className="mx-auto max-w-[1440px] px-6 py-6">{children}</main>
    </div>
  );
}
