export default function Topbar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-200 bg-white/70 px-6 py-4 backdrop-blur">
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Risk Intelligence Command Center
        </div>
        <div className="text-lg font-semibold text-slate-900">
          Morning Briefing
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Live Monitoring
        </div>
        <div className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">
          Analyst: Priya
        </div>
      </div>
    </header>
  );
}
