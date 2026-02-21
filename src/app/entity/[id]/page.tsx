export default function EntityProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Entity Profile
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">ACME-042</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Summary
          </div>
          <div className="mt-2 text-lg font-semibold text-slate-900">
            ACME Holdings LLC
          </div>
          <div className="mt-4 grid gap-4 text-sm text-slate-600 sm:grid-cols-2">
            {[
              ["Risk Score", "88 (High)"],
              ["Jurisdiction", "Cayman Islands"],
              ["Watchlist", "Sanctions Watch"],
              ["Last Seen", "2 hours ago"],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                  {label}
                </div>
                <div className="font-medium text-slate-800">{value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Evidence
          </div>
          <div className="mt-4 space-y-3 text-sm">
            {[
              "Linked to 3 offshore shell entities",
              "Unusual transaction velocity in last 24h",
              "Recent adverse media signal (confidence 0.79)",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-slate-100 bg-slate-50 px-4 py-3"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Activity Timeline
        </div>
        <div className="mt-4 space-y-4 text-sm">
          {[
            "06:14 UTC - Spike in high-value transfers",
            "03:02 UTC - New relationship detected: NOVA-311",
            "Yesterday - Risk score increased from 76 to 88",
          ].map((event) => (
            <div key={event} className="rounded-xl bg-slate-50 px-4 py-3">
              {event}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
