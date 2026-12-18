import React from "react";
import { Wallet, TrendingUp, TrendingDown, Percent } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { DailyExpenseChart, CategoryBreakdownChart } from "../components/Charts";

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

export default function DashboardPage() {
  const { transactions = [] } = useAuth();
  const list = Array.isArray(transactions) ? transactions : [];

  const totalIncome = list
    .filter((t) => t && t.type === "income")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const totalExpenses = list
    .filter((t) => t && t.type === "expense")
    .reduce((sum, t) => sum + (Number(t.amount) || 0), 0);

  const netBalance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((netBalance / totalIncome) * 100).toFixed(1) : "0.0";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Financial Overview</h1>
        <p className="mt-1 text-sm text-slate-400">
          Real-time summary of your income, daily spending, and savings.
        </p>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Net Balance</span>
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-emerald-400">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-white">{formatINR(netBalance)}</p>
          <p className="mt-2 text-xs text-slate-400">
            Income minus expenses{" "}
            <span className="ml-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
              Healthy
            </span>
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Income</span>
            <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-2.5 text-cyan-400">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-white">{formatINR(totalIncome)}</p>
          <p className="mt-2 text-xs text-slate-400">Recorded inflows</p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Expenses</span>
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-2.5 text-rose-400">
              <TrendingDown className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-white">{formatINR(totalExpenses)}</p>
          <p className="mt-2 text-xs text-slate-400">Recorded outflows</p>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Savings Rate</span>
            <div className="rounded-xl border border-violet-500/20 bg-violet-500/10 p-2.5 text-violet-400">
              <Percent className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 text-2xl font-bold text-white">{savingsRate}%</p>
          <p className="mt-2 text-xs text-slate-400">Of total income</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DailyExpenseChart transactions={list} />
        </div>
        <div>
          <CategoryBreakdownChart transactions={list} />
        </div>
      </div>
    </div>
  );
}