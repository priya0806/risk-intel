const alerts = [
  {
    id: "ALT-2041",
    title: "Suspicious transfer pattern",
    entity: "ACME-042",
    severity: "High",
    status: "Open",
  },
  {
    id: "ALT-2042",
    title: "New offshore relationship detected",
    entity: "NOVA-311",
    severity: "Medium",
    status: "Investigating",
  },
  {
    id: "ALT-2043",
    title: "Adverse media spike",
    entity: "LUMEN-114",
    severity: "High",
    status: "Open",
  },
];

export default function AlertsPage() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Alert Queue
        </div>
        <h1 className="text-2xl font-semibold text-slate-900">
          Live Triage
        </h1>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {[
            "Severity: All",
            "Status: Open",
            "Source: Adverse Media",
            "Region: Global",
          ].map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-slate-600"
            >
              {chip}
            </span>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-100">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-[0.2em] text-slate-400">
              <tr>
                <th className="px-4 py-3">Alert</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">Severity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr key={alert.id} className="border-t border-slate-100">
                  <td className="px-4 py-3">
                    <div className="font-medium text-slate-900">
                      {alert.title}
                    </div>
                    <div className="text-xs text-slate-500">{alert.id}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-700">
                    {alert.entity}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-rose-100 px-2 py-1 text-xs text-rose-700">
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {alert.status}
                  </td>
                  <td className="px-4 py-3">
                    <button className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600">
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
