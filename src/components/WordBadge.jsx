export default function WordBadge({ children, tone = "sky" }) {
  const colors = {
    sky: "bg-brand-100 text-brand-700 dark:bg-brand-400/15 dark:text-brand-200",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
    violet: "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-200",
  };

  return <span className={`rounded-full px-3 py-1 text-xs font-black uppercase tracking-wide ${colors[tone]}`}>{children}</span>;
}
