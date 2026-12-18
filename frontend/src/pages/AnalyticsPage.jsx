import React from "react";
import { useAuth } from "../context/AuthContext";
import { monthlyHistory, formatCurrency } from "../services/api";
import { IncomeExpenseChart, CategoryBreakdownChart } from "../components/Charts";

export default function AnalyticsPage() {
  const { transactions } = useAuth();

  const expenses = transactions.filter((t) => t.type === "expense");
  const avgExpense = expenses.length
    ? Math.round(expenses.reduce((s, t) => s + t.amount, 0) / expenses.length)
    : 0;
  const highestExpense = expenses.reduce((max, t) => (t.amount > max.amount ? t : max), { title: "None", amount: 0 });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics & Insights</h1>
        <p className="text-sm text-slate-400">Visual breakdown of cashflow and category trends.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <p className="text-xs uppercase text-slate-400">Average Expense Entry</p>
          <p className="mt-2 text-2xl font-bold text-white">{formatCurrency(avgExpense)}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <p className="text-xs uppercase text-slate-400">Largest Single Expense</p>
          <p className="mt-2 text-2xl font-bold text-rose-400">{formatCurrency(highestExpense.amount)}</p>
          <p className="mt-1 text-xs text-slate-400">{highestExpense.title}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <IncomeExpenseChart data={monthlyHistory} />
        <CategoryBreakdownChart transactions={transactions} />
      </div>
    </div>
  );
}