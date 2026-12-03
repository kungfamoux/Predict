import React from 'react';

export function PerformanceBadge({ level }) {
  const styles = {
    Excellent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Good: 'bg-blue-50 text-blue-700 border-blue-200',
    Average: 'bg-slate-100 text-slate-700 border-slate-200',
    Fair: 'bg-amber-50 text-amber-700 border-amber-200',
    Poor: 'bg-rose-50 text-rose-700 border-rose-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[level] || styles.Average
      }`}
    >
      {level}
    </span>
  );
}

export function RiskBadge({ level }) {
  const styles = {
    'Low Risk': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    'Moderate Risk': 'bg-amber-100 text-amber-800 border-amber-200',
    'High Risk': 'bg-rose-100 text-rose-800 border-rose-200',
  };

  const dotStyles = {
    'Low Risk': 'bg-emerald-500',
    'Moderate Risk': 'bg-amber-500',
    'High Risk': 'bg-rose-500',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        styles[level] || styles['Moderate Risk']
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotStyles[level] || 'bg-slate-500'}`} />
      {level}
    </span>
  );
}
