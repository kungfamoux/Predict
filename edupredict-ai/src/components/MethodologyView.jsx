import React, { useState } from 'react';
import {
  Layers,
  Cpu,
  CheckCircle2,
  Scale,
  AlertCircle,
  BarChart3,
} from 'lucide-react';
import { CRISP_DM_PHASES, ML_BENCHMARK_MODELS } from '../data/mockData';

export default function MethodologyView() {
  const [selectedPhase, setSelectedPhase] = useState(CRISP_DM_PHASES[0]);
  const [selectedModelKey, setSelectedModelKey] = useState('randomForest');

  const activeModel = ML_BENCHMARK_MODELS[selectedModelKey];
  const cm = activeModel.confusionMatrix;
  const totalTest = cm.tp + cm.fp + cm.fn + cm.tn;

  return (
    <div className="space-y-6">
      {/* Architecture Distinction Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
            <Scale className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h1 className="text-lg font-bold text-slate-900">
              Methodology & Candidate Machine Learning Benchmark
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              <strong>Architectural Distinction:</strong> The interactive predictions and What-If
              simulations in <strong>EduPredict AI</strong> are computed by a{' '}
              <span className="text-indigo-700 font-semibold">
                deterministic weighted linear scoring formula
              </span>{' '}
              (<code>0.20·Attendance + 0.30·Previous + 0.15·Assignments + 0.15·(StudyHours/24×100) + 0.20·Participation</code>)
              with an <strong>input completeness confidence metric</strong> (20+30+15+15+20 = 100%).
              Separately, the benchmark section below presents offline experimental evaluations of
              three supervised classification algorithms (
              <strong>Logistic Regression</strong>, <strong>Decision Tree</strong>, and{' '}
              <strong>Random Forest</strong>) trained on historical student records to validate
              risk-tier separability.
            </p>
          </div>
        </div>

        {/* Formula & Threshold Reference Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5 pt-5 border-t border-slate-100 text-xs">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-slate-900 mb-1.5">1. Feature Weight Allocation</div>
            <ul className="space-y-1 text-slate-600">
              <li>• Previous Exam Score: <strong>30%</strong></li>
              <li>• Attendance Rate: <strong>20%</strong></li>
              <li>• Class Participation: <strong>20%</strong></li>
              <li>• Assignment Score: <strong>15%</strong></li>
              <li>• Study Hours (hrs/24 × 100): <strong>15%</strong></li>
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-slate-900 mb-1.5">2. Performance Level Bands</div>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>85–100:</strong> Excellent</li>
              <li>• <strong>70–84:</strong> Good</li>
              <li>• <strong>50–69:</strong> Average</li>
              <li>• <strong>40–49:</strong> Fair</li>
              <li>• <strong>0–39:</strong> Poor</li>
            </ul>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="font-bold text-slate-900 mb-1.5">3. Academic Risk Stratification</div>
            <ul className="space-y-1 text-slate-600">
              <li>• <strong>60–100:</strong> Low Risk (Maintain performance)</li>
              <li>• <strong>40–59:</strong> Moderate Risk (Additional support)</li>
              <li>• <strong>0–39:</strong> High Risk (Immediate intervention)</li>
              <li className="pt-1 text-slate-500 italic">
                Confidence reflects present input weight sum, not probabilistic calibration.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Interactive CRISP-DM Visual Workflow */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-5">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-600" />
          <div>
            <h2 className="text-base font-bold text-slate-900">
              CRISP-DM Lifecycle Framework
            </h2>
            <p className="text-xs text-slate-500">
              Click any phase below to inspect methodology deliverables and governance controls
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {CRISP_DM_PHASES.map((phase) => {
            const active = selectedPhase.step === phase.step;
            return (
              <button
                key={phase.step}
                onClick={() => setSelectedPhase(phase)}
                className={`p-3.5 rounded-xl border text-left transition flex flex-col justify-between ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <span
                  className={`text-xs font-mono font-bold ${
                    active ? 'text-indigo-200' : 'text-indigo-600'
                  }`}
                >
                  PHASE {phase.step}
                </span>
                <span className="text-xs font-bold mt-2 leading-snug">{phase.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Phase Detail Panel */}
        <div className="p-5 rounded-xl bg-indigo-50/60 border border-indigo-200">
          <div className="flex items-center gap-2 text-indigo-950 font-bold text-sm">
            <span>
              Phase {selectedPhase.step}: {selectedPhase.title}
            </span>
          </div>
          <p className="text-xs text-indigo-900 mt-1">{selectedPhase.summary}</p>
          <ul className="mt-3 space-y-1.5">
            {selectedPhase.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Candidate ML Model Benchmark Explorer */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Cpu className="w-5 h-5 text-indigo-600" />
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Candidate Supervised ML Model Benchmark (Offline Study)
              </h2>
              <p className="text-xs text-slate-500">
                Compare classifier evaluation metrics & confusion matrices on stratified historical validation data
              </p>
            </div>
          </div>

          {/* Model Selector Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
            {Object.values(ML_BENCHMARK_MODELS).map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModelKey(model.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                  selectedModelKey === model.id
                    ? 'bg-white text-indigo-700 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {model.name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Model Summary */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-sm">{activeModel.name}</span>
              <span className="px-2 py-0.5 text-[11px] font-medium bg-indigo-100 text-indigo-800 rounded">
                {activeModel.type}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">{activeModel.notes}</p>
          </div>
          <div className="text-xs text-slate-500 shrink-0">
            <div>{activeModel.trainingSplit}</div>
            <div className="font-medium text-slate-700 mt-0.5">
              ROC-AUC: {activeModel.rocAuc} • Inference: {activeModel.latencyMs}ms
            </div>
          </div>
        </div>

        {/* Metrics + Confusion Matrix Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Evaluation Metrics Bars */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
              <BarChart3 className="w-4 h-4 text-indigo-600" />
              Classification Metrics (%)
            </div>

            {[
              { label: 'Accuracy', value: activeModel.accuracy, color: 'bg-indigo-600' },
              { label: 'Precision (At-Risk)', value: activeModel.precision, color: 'bg-blue-600' },
              { label: 'Recall / Sensitivity (At-Risk)', value: activeModel.recall, color: 'bg-emerald-600' },
              { label: 'F1-Score', value: activeModel.f1Score, color: 'bg-violet-600' },
            ].map((metric) => (
              <div key={metric.label}>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">{metric.label}</span>
                  <span className="text-slate-900">{metric.value.toFixed(1)}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${metric.color} rounded-full transition-all duration-500`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>
              </div>
            ))}

            {/* Side-by-side mini comparison table */}
            <div className="pt-3">
              <table className="w-full text-xs text-left border border-slate-200 rounded-lg overflow-hidden">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-2 px-3">Candidate Model</th>
                    <th className="py-2 px-3">Acc</th>
                    <th className="py-2 px-3">Prec</th>
                    <th className="py-2 px-3">Rec</th>
                    <th className="py-2 px-3">F1</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Object.values(ML_BENCHMARK_MODELS).map((m) => (
                    <tr
                      key={m.id}
                      onClick={() => setSelectedModelKey(m.id)}
                      className={`cursor-pointer transition ${
                        m.id === selectedModelKey ? 'bg-indigo-50/70 font-semibold' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-2 px-3 text-slate-800">{m.name.split(' (')[0]}</td>
                      <td className="py-2 px-3">{m.accuracy}%</td>
                      <td className="py-2 px-3">{m.precision}%</td>
                      <td className="py-2 px-3">{m.recall}%</td>
                      <td className="py-2 px-3 text-indigo-700">{m.f1Score}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive 2x2 Confusion Matrix */}
          <div className="lg:col-span-6 bg-slate-50 rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Confusion Matrix (Test Set n = {totalTest})
              </h3>
              <span className="text-[11px] text-slate-500">Target: At-Risk vs. Low-Risk</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div />
              <div className="font-semibold text-slate-600 py-1.5 bg-white rounded border border-slate-200">
                Predicted: At-Risk
              </div>
              <div className="font-semibold text-slate-600 py-1.5 bg-white rounded border border-slate-200">
                Predicted: Low-Risk
              </div>

              <div className="font-semibold text-slate-600 flex items-center justify-center p-2 bg-white rounded border border-slate-200">
                Actual: At-Risk
              </div>
              <div className="p-4 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-950">
                <div className="text-2xl font-extrabold">{cm.tp}</div>
                <div className="text-[11px] font-semibold mt-0.5">True Positive (TP)</div>
                <div className="text-[10px] text-emerald-800">Correctly flagged</div>
              </div>
              <div className="p-4 rounded-lg bg-rose-100 border border-rose-300 text-rose-950">
                <div className="text-2xl font-extrabold">{cm.fn}</div>
                <div className="text-[11px] font-semibold mt-0.5">False Negative (FN)</div>
                <div className="text-[10px] text-rose-800">Missed at-risk student</div>
              </div>

              <div className="font-semibold text-slate-600 flex items-center justify-center p-2 bg-white rounded border border-slate-200">
                Actual: Low-Risk
              </div>
              <div className="p-4 rounded-lg bg-amber-100 border border-amber-300 text-amber-950">
                <div className="text-2xl font-extrabold">{cm.fp}</div>
                <div className="text-[11px] font-semibold mt-0.5">False Positive (FP)</div>
                <div className="text-[10px] text-amber-800">Precautionary check</div>
              </div>
              <div className="p-4 rounded-lg bg-blue-100 border border-blue-300 text-blue-950">
                <div className="text-2xl font-extrabold">{cm.tn}</div>
                <div className="text-[11px] font-semibold mt-0.5">True Negative (TN)</div>
                <div className="text-[10px] text-blue-800">Correctly cleared</div>
              </div>
            </div>

            <div className="mt-4 flex items-start gap-2 text-[11px] text-slate-600 bg-white p-3 rounded-lg border border-slate-200">
              <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              <span>
                In academic advising, minimizing <strong>False Negatives ({cm.fn})</strong> is
                prioritized so struggling students receive timely outreach before exams.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
