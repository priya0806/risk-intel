export default function Home() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Alerts", value: "1,284", delta: "+12% vs last week" },
          { label: "High Severity", value: "87", delta: "+4 today" },
          { label: "Open Cases", value: "32", delta: "8 pending review" },
          { label: "Avg. Risk Score", value: "74.6", delta: "-3.1 trend" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
              {item.label}
            </div>
            <div className="mt-3 text-2xl font-semibold text-slate-900">
              {item.value}
            </div>
            <div className="mt-2 text-xs text-slate-500">{item.delta}</div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Risk Trend
              </div>
              <div className="text-lg font-semibold text-slate-900">
                Portfolio Risk Score
              </div>
            </div>
            <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">
              Stable
            </div>
          </div>
          <div className="mt-6 h-48 rounded-xl border border-dashed border-slate-200 bg-slate-50" />
          <div className="mt-3 text-xs text-slate-500">
            Placeholder for chart component.
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Recent Alerts
          </div>
          <div className="mt-2 text-lg font-semibold text-slate-900">
            Latest Signals
          </div>
          <div className="mt-4 space-y-4 text-sm">
            {[
              {
                title: "Suspicious transfer pattern",
                meta: "Entity: ACME-042 · Severity: High",
              },
              {
                title: "New offshore relationship detected",
                meta: "Entity: NOVA-311 · Severity: Medium",
              },
              {
                title: "Adverse media spike",
                meta: "Entity: LUMEN-114 · Severity: High",
              },
            ].map((alert) => (
              <div
                key={alert.title}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                <div className="font-medium text-slate-800">
                  {alert.title}
                </div>
                <div className="text-xs text-slate-500">{alert.meta}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
