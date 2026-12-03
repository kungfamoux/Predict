import React, { useState, useEffect, useMemo } from 'react';
import {
  Sliders,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Info,
  History,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { calculatePrediction } from '../utils/scoring';
import { PerformanceBadge, RiskBadge } from './Badges';

export default function PredictionsView({
  students,
  predictions,
  selectedStudentId,
  onSelectStudentId,
  onSavePrediction,
}) {
  const [mode, setMode] = useState('student'); // 'student' | 'custom'
  const [customName, setCustomName] = useState('Custom Test Profile');
  const [savedBanner, setSavedBanner] = useState(false);

  // Baseline inputs (from selected student or custom baseline)
  const [baseInputs, setBaseInputs] = useState({
    attendance: 85,
    previousScore: 78,
    assignmentScore: 82,
    studyHours: 5,
    participation: 75,
  });

  // Live What-If inputs
  const [whatIfInputs, setWhatIfInputs] = useState({
    attendance: 85,
    previousScore: 78,
    assignmentScore: 82,
    studyHours: 5,
    participation: 75,
  });

  const activeStudent = useMemo(
    () => students.find((s) => s.studentId === selectedStudentId) || students[0] || null,
    [students, selectedStudentId]
  );

  useEffect(() => {
    if (mode === 'student' && activeStudent) {
      const next = {
        attendance: activeStudent.attendance,
        previousScore: activeStudent.previousScore,
        assignmentScore: activeStudent.assignmentScore,
        studyHours: activeStudent.studyHours,
        participation: activeStudent.participation,
      };
      setBaseInputs(next);
      setWhatIfInputs(next);
    }
  }, [mode, activeStudent]);

  const baselineResult = useMemo(() => calculatePrediction(baseInputs), [baseInputs]);
  const liveResult = useMemo(() => calculatePrediction(whatIfInputs), [whatIfInputs]);

  const scoreDelta = Number((liveResult.predictedScore - baselineResult.predictedScore).toFixed(2));
  const isModified =
    whatIfInputs.attendance !== baseInputs.attendance ||
    whatIfInputs.previousScore !== baseInputs.previousScore ||
    whatIfInputs.assignmentScore !== baseInputs.assignmentScore ||
    whatIfInputs.studyHours !== baseInputs.studyHours ||
    whatIfInputs.participation !== baseInputs.participation;

  const handleResetSliders = () => {
    setWhatIfInputs({ ...baseInputs });
  };

  const handleSave = () => {
    const newRecord = {
      id: `PRED-${Date.now().toString().slice(-6)}`,
      studentId: mode === 'student' && activeStudent ? activeStudent.studentId : 'CUSTOM',
      studentName:
        mode === 'student' && activeStudent
          ? `${activeStudent.name}${isModified ? ' (What-If Scenario)' : ''}`
          : customName.trim() || 'Custom Test Profile',
      department: mode === 'student' && activeStudent ? activeStudent.department : 'Custom Simulation',
      isCustom: mode === 'custom' || isModified,
      timestamp: new Date().toISOString(),
      inputs: { ...whatIfInputs },
      ...liveResult,
    };

    onSavePrediction(newRecord);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Student Selector vs Custom Input */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              Performance Prediction & What-If Simulator
            </h1>
            <p className="text-xs text-slate-500">
              Inspect weighted factor contributions, test behavioral interventions with sliders, and log predictions
            </p>
          </div>

          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 self-start">
            <button
              onClick={() => setMode('student')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                mode === 'student'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Enrolled Student
            </button>
            <button
              onClick={() => {
                setMode('custom');
                const customDefault = {
                  attendance: 70,
                  previousScore: 65,
                  assignmentScore: 70,
                  studyHours: 3,
                  participation: 65,
                };
                setBaseInputs(customDefault);
                setWhatIfInputs(customDefault);
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                mode === 'custom'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Custom Test Inputs
            </button>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          {mode === 'student' ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Student Record
              </label>
              <select
                value={activeStudent?.studentId || ''}
                onChange={(e) => onSelectStudentId(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white font-medium text-slate-800"
              >
                {students.map((s) => (
                  <option key={s.studentId} value={s.studentId}>
                    {s.studentId} — {s.name} ({s.department}, Year {s.year})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Simulation Label
              </label>
              <input
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder="Enter custom scenario label..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300"
              />
            </div>
          )}

          {mode === 'student' && activeStudent && (
            <div className="flex flex-wrap items-center gap-3 text-xs bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200">
              <UserCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>
                <strong>{activeStudent.name}</strong> • {activeStudent.gender}, Age{' '}
                {activeStudent.age} • Year {activeStudent.year} • {activeStudent.department}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Workspace: Left Sliders + Right Breakdown & Decision Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* What-If Interactive Controls */}
        <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-600" />
              <h2 className="text-base font-bold text-slate-900">What-If Intervention Sliders</h2>
            </div>
            {isModified && (
              <button
                onClick={handleResetSliders}
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset to Baseline
              </button>
            )}
          </div>

          {/* Attendance Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700">Attendance Rate (Weight: 20%)</span>
              <span className="text-indigo-700">
                {whatIfInputs.attendance}%{' '}
                {whatIfInputs.attendance !== baseInputs.attendance && (
                  <span className="text-slate-400 font-normal">
                    (base: {baseInputs.attendance}%)
                  </span>
                )}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={whatIfInputs.attendance}
              onChange={(e) =>
                setWhatIfInputs((prev) => ({ ...prev, attendance: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Study Hours Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700">Daily Study Hours (Weight: 15% of hrs/24×100)</span>
              <span className="text-indigo-700">
                {whatIfInputs.studyHours} hrs/day{' '}
                {whatIfInputs.studyHours !== baseInputs.studyHours && (
                  <span className="text-slate-400 font-normal">
                    (base: {baseInputs.studyHours}h)
                  </span>
                )}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={whatIfInputs.studyHours}
              onChange={(e) =>
                setWhatIfInputs((prev) => ({ ...prev, studyHours: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Assignment Score Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700">Assignment Score (Weight: 15%)</span>
              <span className="text-indigo-700">
                {whatIfInputs.assignmentScore} / 100{' '}
                {whatIfInputs.assignmentScore !== baseInputs.assignmentScore && (
                  <span className="text-slate-400 font-normal">
                    (base: {baseInputs.assignmentScore})
                  </span>
                )}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={whatIfInputs.assignmentScore}
              onChange={(e) =>
                setWhatIfInputs((prev) => ({ ...prev, assignmentScore: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Participation Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700">Class Participation (Weight: 20%)</span>
              <span className="text-indigo-700">
                {whatIfInputs.participation} / 100{' '}
                {whatIfInputs.participation !== baseInputs.participation && (
                  <span className="text-slate-400 font-normal">
                    (base: {baseInputs.participation})
                  </span>
                )}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={whatIfInputs.participation}
              onChange={(e) =>
                setWhatIfInputs((prev) => ({ ...prev, participation: Number(e.target.value) }))
              }
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {/* Previous Score (Editable baseline) */}
          <div className="pt-3 border-t border-slate-100">
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-slate-700">Previous Exam Score (Weight: 30%)</span>
              <span className="text-slate-800">{whatIfInputs.previousScore} / 100</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={whatIfInputs.previousScore}
              onChange={(e) =>
                setWhatIfInputs((prev) => ({ ...prev, previousScore: Number(e.target.value) }))
              }
              className="w-full accent-slate-600 cursor-pointer"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            {savedBanner ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                Saved to prediction history!
              </span>
            ) : (
              <span className="text-[11px] text-slate-400">
                Formula: 0.20·Att + 0.30·Prev + 0.15·Assign + 0.15·(Hrs/24×100) + 0.20·Part
              </span>
            )}

            <button
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg transition shadow-2xs shrink-0"
            >
              <Save className="w-3.5 h-3.5" />
              Save Prediction
            </button>
          </div>
        </div>

        {/* Right: Predicted Score, Breakdown & Recommendation */}
        <div className="lg:col-span-6 space-y-6">
          {/* Score Hero Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Predicted Academic Score
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl font-extrabold text-slate-900">
                    {liveResult.predictedScore.toFixed(2)}
                  </span>
                  <span className="text-sm text-slate-400 font-medium">/ 100</span>

                  {isModified && scoreDelta !== 0 && (
                    <span
                      className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-xs font-bold ${
                        scoreDelta > 0
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border border-rose-200'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {scoreDelta > 0 ? `+${scoreDelta}` : scoreDelta} vs baseline
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <PerformanceBadge level={liveResult.performanceLevel} />
                <RiskBadge level={liveResult.riskLevel} />
              </div>
            </div>

            {/* Input Completeness Confidence */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-700">
                Input Completeness Confidence:{' '}
                <span className="text-indigo-700 font-bold">{liveResult.confidence}%</span>
              </span>
              <span className="text-slate-500">
                Sum of present feature weights (20+30+15+15+20) — input completeness, not calibrated probability
              </span>
            </div>

            {/* Weighted Factor Breakdown */}
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Weighted Contribution Breakdown
              </h3>
              <div className="space-y-2.5">
                {Object.entries(liveResult.breakdown).map(([key, item]) => (
                  <div key={key} className="bg-slate-50 rounded-lg p-2.5 border border-slate-200/70">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-semibold text-slate-800">
                        {item.label}{' '}
                        <span className="text-slate-400 font-normal">
                          (Raw: {item.raw} {item.unit} • Weight: {item.weightPct}%)
                        </span>
                      </span>
                      <span className="font-bold text-indigo-700">
                        +{item.weightedPoints.toFixed(2)} pts
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{
                          width: `${Math.min(100, (item.weightedPoints / item.weightPct) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendation & Disclaimer */}
          <div
            className={`rounded-xl border p-5 ${
              liveResult.riskLevel === 'High Risk'
                ? 'bg-rose-50/70 border-rose-200'
                : liveResult.riskLevel === 'Moderate Risk'
                ? 'bg-amber-50/70 border-amber-200'
                : 'bg-emerald-50/70 border-emerald-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-5 h-5 shrink-0 mt-0.5 ${
                  liveResult.riskLevel === 'High Risk'
                    ? 'text-rose-600'
                    : liveResult.riskLevel === 'Moderate Risk'
                    ? 'text-amber-600'
                    : 'text-emerald-600'
                }`}
              />
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900">
                  {liveResult.recommendation.title}
                </h3>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {liveResult.recommendation.action}
                </p>
                <div className="pt-2 flex items-start gap-1.5 text-[11px] text-slate-600 border-t border-slate-200/60">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-500" />
                  <span>{liveResult.recommendation.disclaimer}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prediction History Log */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Saved Prediction History</h2>
              <p className="text-xs text-slate-500">
                Persisted locally in your browser ({predictions.length} total records)
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto max-h-80">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="py-2.5 px-4">Prediction ID</th>
                <th className="py-2.5 px-4">Student / Scenario</th>
                <th className="py-2.5 px-4">Inputs (Att/Prev/Ass/Hrs/Part)</th>
                <th className="py-2.5 px-4">Score</th>
                <th className="py-2.5 px-4">Performance</th>
                <th className="py-2.5 px-4">Risk Level</th>
                <th className="py-2.5 px-4">Completeness</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {predictions.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 font-mono text-slate-600">{p.id}</td>
                  <td className="py-2.5 px-4">
                    <div className="font-semibold text-slate-900">{p.studentName}</div>
                    <div className="text-[11px] text-slate-500">
                      {p.studentId} • {new Date(p.timestamp).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="py-2.5 px-4 font-mono text-slate-600">
                    {p.inputs.attendance}% / {p.inputs.previousScore} / {p.inputs.assignmentScore} /{' '}
                    {p.inputs.studyHours}h / {p.inputs.participation}
                  </td>
                  <td className="py-2.5 px-4 font-bold text-slate-900">
                    {Number(p.predictedScore).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-4">
                    <PerformanceBadge level={p.performanceLevel} />
                  </td>
                  <td className="py-2.5 px-4">
                    <RiskBadge level={p.riskLevel} />
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-indigo-700">{p.confidence}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
