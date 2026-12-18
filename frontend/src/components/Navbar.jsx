import React from "react";
import { Menu, Plus, Bell } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Navbar({ onMenuClick, onOpenTransactionModal }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-xl border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <p className="text-xs text-slate-400">Welcome back,</p>
          <h2 className="text-sm font-semibold text-white">{user?.name || "User"}</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenTransactionModal}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Add Entry</span>
        </button>

        <button className="relative rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 hover:text-white">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-400" />
        </button>

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 text-xs font-bold text-slate-950">
          {(user?.name || "U").slice(0, 2).toUpperCase()}
        </div>
      </div>
    </header>
  );
}