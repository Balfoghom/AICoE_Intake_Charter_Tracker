import { useEffect, useMemo, useState } from "react";
import AllUseCases from "./components/AllUseCases";
import ByQuarter from "./components/ByQuarter";
import CharterView from "./components/CharterView";
import KpiStrategyTab from "./components/KpiStrategyTab";
import Layout from "./components/Layout";
import OverviewDashboard from "./components/OverviewDashboard";
import UseCaseModal from "./components/UseCaseModal";
import ValueImpactLibrary from "./components/ValueImpactLibrary";
import { TABS } from "./data/constants";
import { loadAppData, resetAppData, saveAppData } from "./db/indexedDb";

export default function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalUseCase, setModalUseCase] = useState(null);
  const [saveState, setSaveState] = useState("Saved");

  useEffect(() => {
    loadAppData()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!data || loading) return;
    setSaveState("Saving");
    const id = setTimeout(() => {
      saveAppData(data)
        .then(() => setSaveState("Saved"))
        .catch(() => setSaveState("Save failed"));
    }, 250);
    return () => clearTimeout(id);
  }, [data, loading]);

  const sortedData = useMemo(() => {
    if (!data) return null;
    return {
      ...data,
      useCases: [...data.useCases].sort((a, b) => (a.useCaseId || "").localeCompare(b.useCaseId || ""))
    };
  }, [data]);

  const saveUseCase = (useCase) => {
    setData((prev) => ({
      ...prev,
      useCases: prev.useCases.some((item) => item.id === useCase.id)
        ? prev.useCases.map((item) => (item.id === useCase.id ? useCase : item))
        : [...prev.useCases, useCase]
    }));
    setModalUseCase(null);
  };

  const deleteUseCase = (useCase) => {
    if (!confirm(`Delete ${useCase.title || "this use case"}?`)) return;
    setData((prev) => ({ ...prev, useCases: prev.useCases.filter((item) => item.id !== useCase.id) }));
    setModalUseCase(null);
  };

  const importData = (nextData) => setData(nextData);

  const restoreSamples = async () => {
    if (!confirm("Restore sample data? This replaces the current local browser data.")) return;
    const seeded = await resetAppData();
    setData(seeded);
  };

  if (loading || !sortedData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-app-bg">
        <div className="rounded-lg border border-app-border bg-white p-6 shadow-sm">
          <p className="font-semibold text-app-slate">Loading local AI CoE workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="no-print mb-4 flex items-center justify-between gap-3 rounded-lg border border-app-border bg-white px-4 py-3 shadow-sm">
        <p className="text-sm text-slate-600">
          <span className="font-semibold text-app-slate">Local-first demo.</span> Data is stored in this browser using IndexedDB.
        </p>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase text-slate-500">{saveState}</span>
          <button type="button" onClick={restoreSamples} className="rounded-md border border-app-border px-3 py-2 text-sm font-semibold text-app-slate hover:bg-slate-50">
            Restore sample data
          </button>
        </div>
      </div>

      {activeTab === "Overview" ? <OverviewDashboard data={sortedData} onEdit={setModalUseCase} /> : null}
      {activeTab === "All Use Cases" ? <AllUseCases data={sortedData} onAdd={() => setModalUseCase({})} onEdit={setModalUseCase} onImport={importData} /> : null}
      {activeTab === "By Quarter" ? <ByQuarter data={sortedData} onEdit={setModalUseCase} /> : null}
      {activeTab === "Charter View" ? <CharterView data={sortedData} /> : null}
      {activeTab === "Strategy & KPIs" ? <KpiStrategyTab data={sortedData} setData={setData} /> : null}
      {activeTab === "Value & Impact Library" ? <ValueImpactLibrary data={sortedData} /> : null}

      {modalUseCase ? (
        <UseCaseModal
          useCase={modalUseCase.id ? modalUseCase : null}
          data={sortedData}
          onSave={saveUseCase}
          onCancel={() => setModalUseCase(null)}
          onDelete={deleteUseCase}
        />
      ) : null}
    </Layout>
  );
}
