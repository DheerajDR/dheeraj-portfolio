export function SkillBadge({ children }) {
  return (
    <span className="rounded-md border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs text-slate-700 transition hover:border-accent-teal hover:text-slate-950 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300 dark:hover:text-white">
      {children}
    </span>
  );
}
