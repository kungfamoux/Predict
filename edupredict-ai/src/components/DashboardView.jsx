import React, { useMemo } from 'react';
import {
  Users,
  Activity,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Info,
  Sparkles,
} from 'lucide-react';
import { calculatePrediction } from '../utils/scoring';
import { PerformanceBadge, RiskBadge } from './Badges';

export default function DashboardView({
  students,
  predictions,
  role,
  onInspectStudentPrediction,
  onNavigate,
}) {
  const enrichedStudents = useMemo(() => {
    return students.map((student) => ({
      ...student,
      eval: calculatePrediction(student),
    }));
  }, [students]);

  const stats = useMemo(() => {
    const totalStudents = enrichedStudents.length;
    const predictionsGenerated = predictions.length;
    const avgScore =
      totalStudents > 0
        ? (
            enrichedStudents.reduce((acc, s) => acc + s.eval.predictedScore, 0) / totalStudents
          ).toFixed(1)
        : '0.0';
    const highRiskCount = enrichedStudents.filter(
      (s) => s.eval.riskLevel === 'High Risk'
    ).length;

    const perfCounts = {
      Excellent: 0,
      Good: 0,
      Average: 0,
      Fair: 0,
      Poor: 0,
    };
    const riskCounts = {
      'Low Risk': 0,
      'Moderate Risk': 0,
      'High Risk': 0,
    };

    enrichedStudents.forEach((s) => {
      perfCounts[s.eval.performanceLevel] = (perfCounts[s.eval.performanceLevel] || 0) + 1;
      riskCounts[s.eval.riskLevel] = (riskCounts[s.eval.riskLevel] || 0) + 1;
    });

    const watchlist = enrichedStudents
      .filter((s) => s.eval.riskLevel === 'High Risk' || s.eval.riskLevel === 'Moderate Risk')
      .sort((a, b) => a.eval.predictedScore - b.eval.predictedScore);

    return {
      totalStudents,
      predictionsGenerated,
      avgScore,
      highRiskCount,
      perfCounts,
      riskCounts,
      watchlist,
    };
  }, [enrichedStudents, predictions]);

  const perfBars = [
    { label: 'Excellent (85–100)', key: 'Excellent', color: 'bg-emerald-500' },
    { label: 'Good (70–84)', key: 'Good', color: 'bg-blue-500' },
    { label: 'Average (50–69)', key: 'Average', color: 'bg-slate-500' },
    { label: 'Fair (40–49)', key: 'Fair', color: 'bg-amber-500' },
    { label: 'Poor (0–39)', key: 'Poor', color: 'bg-rose-500' },
  ];

  const riskBars = [
    { label: 'Low Risk (60–100)', key: 'Low Risk', color: 'bg-emerald-500', text: 'text-emerald-700' },
    { label: 'Moderate Risk (40–59)', key: 'Moderate Risk', color: 'bg-amber-500', text: 'text-amber-700' },
    { label: 'High Risk (0–39)', key: 'High Risk', color: 'bg-rose-500', text: 'text-rose-700' },
  ];

  const roleBannerText = {
    Lecturer:
      'Classroom Perspective: Monitor attendance & assignment impact across your active modules and test What-If improvements.',
    'Academic Adviser':
      'Advising Perspective: Prioritize High-Risk students in the Early-Intervention Watchlist below for immediate 1-on-1 outreach.',
    Admin:
      'Institutional Perspective: Oversee cohort-wide risk distribution, prediction audit logs, and model benchmark calibration.',
  };

  return (
    <div className="space-y-6">
      {/* Role Context Banner */}
      <div className="bg-indigo-50/80 border border-indigo-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-indigo-950">
              Active Workspace: {role}
            </p>
            <p className="text-xs text-indigo-800 mt-0.5">{roleBannerText[role]}</p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('predictions')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition shrink-0"
        >
          Run New Prediction
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Total Students
            </span>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.totalStudents}</span>
            <span className="text-xs text-slate-500">enrolled in cohort</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Predictions Generated
            </span>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {stats.predictionsGenerated}
            </span>
            <span className="text-xs text-slate-500">saved evaluations</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Average Predicted Score
            </span>
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{stats.avgScore}</span>
            <span className="text-xs text-slate-500">/ 100 cohort mean</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              High-Risk Count
            </span>
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-rose-600">{stats.highRiskCount}</span>
            <span className="text-xs text-slate-500">score 0–39 (immediate action)</span>
          </div>
        </div>
      </div>

      {/* Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Level Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Performance Level Distribution
              </h2>
              <p className="text-xs text-slate-500">
                Cohort breakdown across the 5 academic performance tiers
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {perfBars.map((bar) => {
              const count = stats.perfCounts[bar.key] || 0;
              const pct =
                stats.totalStudents > 0 ? Math.round((count / stats.totalStudents) * 100) : 0;
              return (
                <div key={bar.key}>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700">{bar.label}</span>
                    <span className="text-slate-900 font-semibold">
                      {count} student{count === 1 ? '' : 's'} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${bar.color} rounded-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Risk Level Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Risk Level Stratification</h2>
                <p className="text-xs text-slate-500">
                  Intervention priority segmentation based on predicted score thresholds
                </p>
              </div>
            </div>

            {/* Stacked Horizontal Segment Bar */}
            <div className="w-full h-6 bg-slate-100 rounded-lg overflow-hidden flex my-4 border border-slate-200">
              {riskBars.map((bar) => {
                const count = stats.riskCounts[bar.key] || 0;
                const pct =
                  stats.totalStudents > 0 ? (count / stats.totalStudents) * 100 : 0;
                if (pct === 0) return null;
                return (
                  <div
                    key={bar.key}
                    style={{ width: `${pct}%` }}
                    className={`${bar.color} h-full flex items-center justify-center text-[11px] font-bold text-white transition-all duration-500`}
                    title={`${bar.label}: ${count}`}
                  >
                    {pct >= 12 ? `${Math.round(pct)}%` : ''}
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
              {riskBars.map((bar) => {
                const count = stats.riskCounts[bar.key] || 0;
                const pct =
                  stats.totalStudents > 0 ? Math.round((count / stats.totalStudents) * 100) : 0;
                return (
                  <div
                    key={bar.key}
                    className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70"
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 rounded-full ${bar.color}`} />
                      <span className="text-xs font-semibold text-slate-700">{bar.key}</span>
                    </div>
                    <div className={`text-2xl font-bold mt-1.5 ${bar.text}`}>{count}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      {pct}% of cohort • {bar.label.split(' ')[2]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              Predictions are decision-support estimates derived from weighted academic indicators, not guaranteed outcomes.
            </span>
          </div>
        </div>
      </div>

      {/* Early-Intervention Watchlist */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Early-Intervention Watchlist (High & Moderate Risk)
            </h2>
            <p className="text-xs text-slate-500">
              Sorted by lowest predicted score to prioritize urgent academic advising
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            {stats.watchlist.length} Student{stats.watchlist.length === 1 ? '' : 's'} Flagged
          </span>
        </div>

        {stats.watchlist.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No students currently fall into High or Moderate Risk tiers.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4">Department / Year</th>
                  <th className="py-3 px-4">Key Drivers</th>
                  <th className="py-3 px-4">Predicted Score</th>
                  <th className="py-3 px-4">Performance</th>
                  <th className="py-3 px-4">Risk Tier</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {stats.watchlist.map((student) => (
                  <tr key={student.studentId} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{student.name}</div>
                      <div className="text-xs text-slate-500 font-mono">{student.studentId}</div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-800">{student.department}</div>
                      <div className="text-xs text-slate-500">Year {student.year}</div>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600">
                      Att: <span className="font-semibold">{student.attendance}%</span> • Prev:{' '}
                      <span className="font-semibold">{student.previousScore}</span> • Study:{' '}
                      <span className="font-semibold">{student.studyHours}h</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900">
                        {student.eval.predictedScore.toFixed(1)}
                      </span>
                      <span className="text-xs text-slate-400"> / 100</span>
                    </td>
                    <td className="py-3 px-4">
                      <PerformanceBadge level={student.eval.performanceLevel} />
                    </td>
                    <td className="py-3 px-4">
                      <RiskBadge level={student.eval.riskLevel} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onInspectStudentPrediction(student.studentId)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
                      >
                        Simulate / Inspect
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
