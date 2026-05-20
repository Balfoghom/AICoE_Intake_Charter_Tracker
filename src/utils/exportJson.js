export const buildJsonBackup = (data) => JSON.stringify({ exportedAt: new Date().toISOString(), data }, null, 2);

export const parseJsonBackup = (text) => {
  const parsed = JSON.parse(text);
  const data = parsed.data || parsed;
  const required = ["useCases", "companyStrategies", "departmentKpis", "aiCoeObjectives", "valueCategories"];
  required.forEach((key) => {
    if (!Array.isArray(data[key])) {
      throw new Error(`Invalid backup: missing ${key}`);
    }
  });
  return data;
};
