const timeline = [
  {
    time: "Today 08:20",
    title: "Alert escalated to case",
    detail: "Auto-escalation triggered by high severity score.",
  },
  {
    time: "Today 07:45",
    title: "Analyst assigned",
    detail: "Case assigned to Priya K.",
  },
  {
    time: "Yesterday 23:10",
    title: "Adverse media signal",
    detail: "Confidence: 0.79 from 12 sources.",
  },
];

export default function CaseTimelinePage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Case Timeline
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">CSE-981</h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          {timeline.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
            >
              <div className="text-xs text-slate-500">{item.time}</div>
              <div className="text-sm font-semibold text-slate-900">
                {item.title}
              </div>
              <div className="text-sm text-slate-600">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Notes
        </div>
        <textarea
          className="mt-3 h-32 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-700"
          placeholder="Add analyst notes, decision rationale, or follow-ups..."
        />
        <div className="mt-3 flex justify-end">
          <button className="rounded-full bg-slate-900 px-4 py-2 text-xs text-white">
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
}
