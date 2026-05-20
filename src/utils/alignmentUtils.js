import { optionLabel } from "./formatters";

export const byId = (items = []) => Object.fromEntries(items.map((item) => [item.id, item]));

export const labelsForIds = (ids = [], items = [], kind) => {
  const lookup = byId(items);
  return ids.map((id) => optionLabel(lookup[id], kind) || id).filter(Boolean);
};

export const activeReferenceItems = (items = []) => items.filter((item) => item.status !== "Archived");
