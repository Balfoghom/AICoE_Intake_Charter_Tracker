const toneMap = {
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  lavender: "bg-violet-50 text-violet-700 ring-violet-200",
  green: "bg-green-50 text-green-700 ring-green-200",
  orange: "bg-orange-50 text-orange-700 ring-orange-200",
  red: "bg-red-50 text-red-700 ring-red-200",
  gray: "bg-slate-50 text-slate-700 ring-slate-200",
  dark: "bg-slate-900 text-white ring-slate-900"
};

export const toneForStatus = (value = "") => {
  if (["Done", "Approved", "Sent to AI Development", "Accepted", "Ready"].includes(value)) return "green";
  if (["Ready for GM Review", "Pending GM Approval", "In Development", "Nearly Ready"].includes(value)) return "blue";
  if (["Charter Drafting", "Triage", "New Request", "Ready for Review"].includes(value)) return "lavender";
  if (["Clarification Needed", "Needs Info", "Direction Needed", "Blocked", "Deferred"].includes(value)) return "orange";
  if (["Rejected", "Low"].includes(value)) return "red";
  if (["High"].includes(value)) return "red";
  if (["Medium"].includes(value)) return "orange";
  return "gray";
};

export default function Badge({ children, tone, className = "" }) {
  const selectedTone = tone || toneForStatus(String(children));
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-semibold ring-1 ${toneMap[selectedTone]} ${className}`}>
      {children || "Not set"}
    </span>
  );
}
