import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../services/api";
import TransactionModal from "../components/TransactionModal";

export default function IncomePage() {
  const { transactions, deleteTransaction } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);

  const incomes = transactions.filter((t) => t.type === "income");
  const total = incomes.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Income Streams</h1>
          <p className="text-sm text-slate-400">Total recorded income: {formatCurrency(total)}</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
        >
          <Plus className="h-4 w-4" /> Add Income
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="divide-y divide-slate-800">
          {incomes.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-3.5">
              <div>
                <p className="font-medium text-white">{item.title}</p>
                <p className="text-xs text-slate-400">
                  {item.category} • {item.account} • {item.date}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-emerald-400">+{formatCurrency(item.amount)}</span>
                <button
                  onClick={() => deleteTransaction(item.id)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <TransactionModal isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultType="income" />
    </div>
  );
}