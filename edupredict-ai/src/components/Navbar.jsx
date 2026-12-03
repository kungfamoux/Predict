import React from 'react';
import {
  LayoutDashboard,
  Users,
  Calculator,
  BrainCircuit,
  RotateCcw,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'students', label: 'Students', icon: Users },
  { id: 'predictions', label: 'Predictions', icon: Calculator },
  { id: 'methodology', label: 'Methodology & ML Benchmark', icon: BrainCircuit },
];

const ROLES = [
  {
    id: 'Lecturer',
    badge: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    hint: 'Focus: Class attendance, assignment tracking & What-If score checks',
  },
  {
    id: 'Academic Adviser',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    hint: 'Focus: Early-intervention watchlist, risk triage & student advising plans',
  },
  {
    id: 'Admin',
    badge: 'bg-amber-100 text-amber-800 border-amber-200',
    hint: 'Focus: Full cohort CRUD records, ML benchmark audit & data reset',
  },
];

export default function Navbar({ activeTab, setActiveTab, role, setRole, onResetData }) {
  const currentRoleMeta = ROLES.find((r) => r.id === role) || ROLES[0];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-3 gap-3">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-lg tracking-tight">
                    EduPredict AI
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                    Offline Decision-Support
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Student Academic Performance Prediction System
                </p>
              </div>
            </div>

            {/* Mobile Reset */}
            <button
              onClick={onResetData}
              title="Reset Mock Data"
              className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>

          {/* Role Switcher & Reset */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
              <ShieldCheck className="w-4 h-4 text-slate-500 ml-1.5" />
              <span className="text-xs font-medium text-slate-600 hidden sm:inline">Role:</span>
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRole(r.id)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                    role === r.id
                      ? 'bg-white text-indigo-700 shadow-sm border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r.id}
                </button>
              ))}
            </div>

            <button
              onClick={onResetData}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 border border-slate-300 rounded-lg transition shadow-2xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Mock Data
            </button>
          </div>
        </div>

        {/* Navigation Tabs + Role Context Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-slate-100 pt-2 pb-1 gap-2">
          <nav className="flex items-center gap-1 overflow-x-auto">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                    active
                      ? 'bg-indigo-50 text-indigo-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 text-xs text-slate-500 pb-1 sm:pb-0">
            <span className={`px-2 py-0.5 rounded-full border font-medium ${currentRoleMeta.badge}`}>
              {role} View
            </span>
            <span className="hidden xl:inline">{currentRoleMeta.hint}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
