import React, { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../services/api";

export default function AIAssistantPage() {
  const { transactions } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! Ask me about your top spending categories, savings potential, or monthly cashflow.",
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);

    const userMsg = { role: "user", text: input.trim() };
    const botMsg = {
      role: "assistant",
      text: `You have recorded ${formatCurrency(income)} in income and ${formatCurrency(
        expense
      )} in expenses, leaving ${formatCurrency(income - expense)} net savings. Housing is your largest fixed outflow.`,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5">
        <div className="rounded-xl bg-emerald-500/15 p-2 text-emerald-400">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">AI Financial Assistant</h1>
          <p className="text-sm text-slate-400">Interactive insights powered by your SpendWise data.</p>
        </div>
      </div>

      <div className="flex h-[500px] flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
        <div className="flex-1 space-y-3 overflow-y-auto pr-1">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`max-w-xl rounded-2xl px-4 py-3 text-sm ${
                m.role === "assistant"
                  ? "bg-slate-800 text-slate-100"
                  : "ml-auto bg-emerald-500 font-medium text-slate-950"
              }`}
            >
              {m.text}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="mt-4 flex gap-2 border-t border-slate-800 pt-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., How much did I save this month?"
            className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
          >
            <Send className="h-4 w-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
}