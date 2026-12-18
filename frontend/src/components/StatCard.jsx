import React from "react";

export default function StatCard({ title, value, subtitle, badge, icon: Icon, accent = "emerald" }) {
  const styles = {
    emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
    rose: "border-rose-500/20 bg-rose-500/10 text-rose-400",
    violet: "border-violet-500/20 bg-violet-500/10 text-violet-400",
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg shadow-black/20 transition hover:border-slate-700">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`rounded-xl border p-2.5 ${styles[accent] || styles.emerald}`}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        <span className="text-slate-400">{subtitle}</span>
        {badge && (
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-medium text-emerald-300">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}