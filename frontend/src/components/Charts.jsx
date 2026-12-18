import React, { useMemo, useState } from "react";

function safeCurrency(val) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(val) || 0);
}

export function DailyExpenseChart({ transactions = [] }) {
  const list = Array.isArray(transactions) ? transactions : [];

  const defaultMonth = useMemo(() => {
    const expenseDates = list
      .filter((t) => t && t.type === "expense" && typeof t.date === "string" && t.date.length >= 7)
      .map((t) => t.date.slice(0, 7))
      .sort();
    return expenseDates.length > 0
      ? expenseDates[expenseDates.length - 1]
      : new Date().toISOString().slice(0, 7);
  }, [list]);

  const [selectedMonth, setSelectedMonth] = useState(defaultMonth);

  const { dailyData, maxDailySpend, totalMonthSpend, peakDay } = useMemo(() => {
    const parts = (selectedMonth || "2026-12").split("-");
    const year = Number(parts[0]) || 2026;
    const month = Number(parts[1]) || 12;
    const daysInMonth = new Date(year, month, 0).getDate();

    const totalsByDay = Array.from({ length: daysInMonth }, (_, idx) => ({
      day: idx + 1,
      amount: 0,
    }));

    list.forEach((t) => {
      if (t && t.type === "expense" && typeof t.date === "string" && t.date.startsWith(selectedMonth)) {
        const dayNum = Number(t.date.slice(8, 10));
        if (dayNum >= 1 && dayNum <= daysInMonth) {
          totalsByDay[dayNum - 1].amount += Number(t.amount) || 0;
        }
      }
    });

    const maxVal = Math.max(...totalsByDay.map((d) => d.amount), 100);
    const total = totalsByDay.reduce((sum, d) => sum + d.amount, 0);
    const peak = totalsByDay.reduce(
      (best, curr) => (curr.amount > best.amount ? curr : best),
      { day: "-", amount: 0 }
    );

    return {
      dailyData: totalsByDay,
      maxDailySpend: maxVal,
      totalMonthSpend: total,
      peakDay: peak,
    };
  }, [list, selectedMonth]);

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-white">Daily Expenses</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Day-by-day spending breakdown • Total:{" "}
            <span className="font-semibold text-rose-400">{safeCurrency(totalMonthSpend)}</span>
            {peakDay.amount > 0 && (
              <>
                {" "}
                • Peak: Day {peakDay.day} ({safeCurrency(peakDay.amount)})
              </>
            )}
          </p>
        </div>

        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-emerald-500 focus:outline-none"
        />
      </div>

      <div className="mt-6">
        <div className="flex h-52 items-end gap-1.5 border-b border-slate-800/80 pb-2">
          {dailyData.map((item) => {
            const heightPct = item.amount > 0 ? Math.max((item.amount / maxDailySpend) * 100, 6) : 2;
            const hasSpend = item.amount > 0;

            return (
              <div
                key={item.day}
                className="group relative flex h-full flex-1 flex-col items-center justify-end"
              >
                <div className="pointer-events-none absolute -top-9 z-10 hidden whitespace-nowrap rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-[11px] font-medium text-white shadow-lg group-hover:block">
                  Day {item.day}: {safeCurrency(item.amount)}
                </div>

                <div
                  style={{ height: `${heightPct}%` }}
                  className={`w-full max-w-[14px] rounded-t-md transition-all duration-200 ${
                    hasSpend
                      ? "bg-gradient-to-t from-rose-600 to-rose-400 group-hover:from-rose-500 group-hover:to-rose-300"
                      : "bg-slate-800/50"
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
          {dailyData.map((item) => (
            <span key={item.day} className="flex-1 text-center">
              {item.day === 1 || item.day % 5 === 0 ? item.day : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function IncomeExpenseChart() {
  const months = [
    { label: "Jul", income: 78, expense: 36 },
    { label: "Aug", income: 82, expense: 41 },
    { label: "Sep", income: 80, expense: 35 },
    { label: "Oct", income: 88, expense: 45 },
    { label: "Nov", income: 85, expense: 38 },
    { label: "Dec", income: 92, expense: 26 },
  ];

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">Income vs. Expenses</h3>
          <p className="mt-0.5 text-xs text-slate-400">6-month cashflow trend</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            Expense
          </span>
        </div>
      </div>

      <div className="mt-6 flex h-52 items-end justify-around gap-4 border-b border-slate-800/80 pb-3">
        {months.map((m) => (
          <div key={m.label} className="flex h-full flex-col items-center justify-end gap-2">
            <div className="flex h-full items-end gap-1.5">
              <div
                style={{ height: `${m.income}%` }}
                className="w-3 rounded-t-md bg-gradient-to-t from-emerald-600 to-emerald-400"
              />
              <div
                style={{ height: `${m.expense}%` }}
                className="w-3 rounded-t-md bg-gradient-to-t from-rose-600 to-rose-400"
              />
            </div>
            <span className="text-xs text-slate-400">{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CategoryBreakdownChart({ transactions = [] }) {
  const list = Array.isArray(transactions) ? transactions : [];

  const categories = useMemo(() => {
    const expenses = list.filter((t) => t && t.type === "expense");
    const total = expenses.reduce((sum, t) => sum + (Number(t.amount) || 0), 0) || 1;
    const grouped = {};

    expenses.forEach((t) => {
      const cat = t.category || "Other";
      grouped[cat] = (grouped[cat] || 0) + (Number(t.amount) || 0);
    });

    const colors = ["bg-emerald-400", "bg-cyan-400", "bg-amber-400", "bg-violet-400", "bg-rose-400"];

    return Object.entries(grouped)
      .map(([name, amount], i) => ({
        name,
        amount,
        pct: Math.round((amount / total) * 100),
        color: colors[i % colors.length],
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [list]);

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
      <h3 className="text-base font-semibold text-white">Spending by Category</h3>
      <p className="mt-0.5 text-xs text-slate-400">Share of total expenses</p>

      <div className="mt-5 space-y-4">
        {categories.map((cat) => (
          <div key={cat.name}>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-slate-200">{cat.name}</span>
              <span className="text-slate-400">
                {safeCurrency(cat.amount)} ({cat.pct}%)
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${cat.pct}%` }}
                className={`h-full rounded-full ${cat.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DailyExpenseChart;