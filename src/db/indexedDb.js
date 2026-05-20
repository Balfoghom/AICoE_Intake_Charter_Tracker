import { createSampleData } from "../data/sampleData";

const DB_NAME = "ai-coe-intake-charter-tracker";
const DB_VERSION = 1;
const STORE = "appData";
const STATE_KEY = "state";

const openDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const runTransaction = async (mode, operation) => {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const store = tx.objectStore(STORE);
    const result = operation(store);

    tx.oncomplete = () => resolve(result && "result" in result ? result.result : result);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  }).finally(() => db.close());
};

const isValidAppData = (data) =>
  data &&
  ["useCases", "companyStrategies", "departmentKpis", "aiCoeObjectives", "valueCategories"].every((key) =>
    Array.isArray(data[key])
  );

export const loadAppData = async () => {
  const saved = await runTransaction("readonly", (store) => store.get(STATE_KEY));
  if (isValidAppData(saved)) return saved;

  const seeded = createSampleData();
  await saveAppData(seeded);
  return seeded;
};

export const saveAppData = async (data) => {
  await runTransaction("readwrite", (store) => store.put(data, STATE_KEY));
};

export const resetAppData = async () => {
  const seeded = createSampleData();
  await saveAppData(seeded);
  return seeded;
};
