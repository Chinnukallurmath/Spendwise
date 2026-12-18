import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../services/api";
import BudgetModal from "../components/BudgetModal";

export default function BudgetsPage() {
  const { budgets, transactions } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Budgets</h1>
          <p className="text-sm text-slate-400">Monitor category spending limits in real time.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" /> Set Budget
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {budgets.map((b) => {
          const spent = transactions
            .filter((t) => t.type === "expense" && t.category === b.category)
            .reduce((sum, t) => sum + t.amount, 0);
          const pct = Math.min(100, Math.round((spent / b.limit) * 100));
          const over = spent > b.limit;

          return (
            <div key={b.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white">{b.category}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    over ? "bg-rose-500/20 text-rose-300" : "bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  {pct}% used
                </span>
              </div>

              <p className="mt-3 text-2xl font-bold text-white">
                {formatCurrency(spent)}{" "}
                <span className="text-sm font-normal text-slate-400">of {formatCurrency(b.limit)}</span>
              </p>

              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${over ? "bg-rose-500" : "bg-emerald-500"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Cycle: {b.period} • Remaining:{" "}
                <span className="text-slate-200">{formatCurrency(Math.max(0, b.limit - spent))}</span>
              </p>
            </div>
          );
        })}
      </div>

      <BudgetModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}