import Link from "next/link";

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/alerts", label: "Alert Queue" },
  { href: "/entity/ACME-042", label: "Entity Profile" },
  { href: "/cases/CSE-981", label: "Case Timeline" },
];

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-64 flex-col border-r border-slate-200 bg-white/70 px-4 py-6 backdrop-blur lg:flex">
      <div className="mb-8">
        <div className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Quantifind
        </div>
        <div className="text-lg font-semibold text-slate-900">
          Risk Intelligence
        </div>
      </div>

      <nav className="flex flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-xl px-3 py-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl bg-slate-900 px-4 py-5 text-slate-100">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Active Profile
        </div>
        <div className="mt-1 text-sm font-semibold">Analyst Console</div>
        <p className="mt-2 text-xs text-slate-300">
          Monitoring 42 high-risk entities.
        </p>
      </div>
    </aside>
  );
}
