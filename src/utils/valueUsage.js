export const getValueUsage = (useCases, valueCategories, quarter = "All") => {
  const scoped = quarter === "All" ? useCases : useCases.filter((uc) => uc.quarter === quarter);
  const counts = Object.fromEntries(valueCategories.map((item) => [item.id, 0]));
  scoped.forEach((uc) => {
    uc.valueCategoryIds?.forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    });
  });

  const rows = valueCategories.map((item) => ({
    ...item,
    linkedCount: counts[item.id] || 0,
    usageStatus: counts[item.id] ? "Used" : "Not Used"
  }));

  const mostCategory = [...rows].sort((a, b) => b.linkedCount - a.linkedCount)[0];
  const groupCounts = rows.reduce((acc, item) => {
    acc[item.group] = (acc[item.group] || 0) + item.linkedCount;
    return acc;
  }, {});
  const mostGroup = Object.entries(groupCounts).sort((a, b) => b[1] - a[1])[0];

  return {
    rows,
    usedCount: rows.filter((row) => row.linkedCount > 0).length,
    notUsedCount: rows.filter((row) => row.linkedCount === 0).length,
    mostCategory: mostCategory?.linkedCount ? mostCategory.label : "None yet",
    mostGroup: mostGroup?.[1] ? mostGroup[0] : "None yet"
  };
};
