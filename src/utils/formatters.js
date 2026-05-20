export const today = () => new Date().toISOString().slice(0, 10);

export const uid = (prefix = "id") =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const toDateLabel = (value) => {
  if (!value) return "Not set";
  return value;
};

export const compactList = (items) => (items?.filter(Boolean).length ? items.filter(Boolean).join(", ") : "Not set");

export const normalize = (value) => String(value ?? "").trim().toLowerCase();

export const downloadTextFile = (filename, text, type = "text/plain") => {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const optionLabel = (item, kind) => {
  if (!item) return "";
  if (kind === "strategy") return item.strategyItem;
  if (kind === "kpi") return item.departmentKpi;
  if (kind === "objective") return item.objective;
  if (kind === "value") return item.label;
  return item.label || item.title || item.id;
};

export const truncate = (value, length = 80) => {
  const text = String(value || "");
  if (text.length <= length) return text;
  return `${text.slice(0, length - 1)}...`;
};
