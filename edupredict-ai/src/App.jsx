import React, { useState, useEffect } from 'react';
import { INITIAL_STUDENTS, buildInitialPredictions } from './data/mockData';
import Navbar from './components/Navbar';
import DashboardView from './components/DashboardView';
import StudentsView from './components/StudentsView';
import PredictionsView from './components/PredictionsView';
import MethodologyView from './components/MethodologyView';

const STORAGE_KEYS = {
  STUDENTS: 'edupredict_ai_students_v1',
  PREDICTIONS: 'edupredict_ai_predictions_v1',
  ROLE: 'edupredict_ai_role_v1',
};

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.STUDENTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to seed data
    }
    return INITIAL_STUDENTS;
  });

  const [predictions, setPredictions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PREDICTIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to seed predictions
    }
    return buildInitialPredictions(INITIAL_STUDENTS);
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem(STORAGE_KEYS.ROLE) || 'Lecturer';
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState('STU001');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PREDICTIONS, JSON.stringify(predictions));
  }, [predictions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ROLE, role);
  }, [role]);

  const handleResetMockData = () => {
    if (
      window.confirm(
        'Reset all students and prediction history back to the initial 18 seeded mock records?'
      )
    ) {
      const freshStudents = [...INITIAL_STUDENTS];
      const freshPredictions = buildInitialPredictions(freshStudents);
      setStudents(freshStudents);
      setPredictions(freshPredictions);
      setSelectedStudentId('STU001');
      localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(freshStudents));
      localStorage.setItem(STORAGE_KEYS.PREDICTIONS, JSON.stringify(freshPredictions));
    }
  };

  const handleAddStudent = (newStudent) => {
    setStudents((prev) => [newStudent, ...prev]);
  };

  const handleUpdateStudent = (updatedStudent) => {
    setStudents((prev) =>
      prev.map((s) => (s.studentId === updatedStudent.studentId ? updatedStudent : s))
    );
  };

  const handleDeleteStudent = (studentId) => {
    setStudents((prev) => prev.filter((s) => s.studentId !== studentId));
    // Cascade delete mock predictions associated with this student
    setPredictions((prev) => prev.filter((p) => p.studentId !== studentId));
    if (selectedStudentId === studentId) {
      setSelectedStudentId('');
    }
  };

  const handleSavePrediction = (predictionRecord) => {
    setPredictions((prev) => [predictionRecord, ...prev]);
  };

  const handleInspectStudentPrediction = (studentId) => {
    setSelectedStudentId(studentId);
    setActiveTab('predictions');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        role={role}
        setRole={setRole}
        onResetData={handleResetMockData}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            students={students}
            predictions={predictions}
            role={role}
            onInspectStudentPrediction={handleInspectStudentPrediction}
            onNavigate={setActiveTab}
          />
        )}

        {activeTab === 'students' && (
          <StudentsView
            students={students}
            role={role}
            onAddStudent={handleAddStudent}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
            onInspectStudentPrediction={handleInspectStudentPrediction}
          />
        )}

        {activeTab === 'predictions' && (
          <PredictionsView
            students={students}
            predictions={predictions}
            selectedStudentId={selectedStudentId}
            onSelectStudentId={setSelectedStudentId}
            onSavePrediction={handleSavePrediction}
          />
        )}

        {activeTab === 'methodology' && <MethodologyView />}
      </main>

      <footer className="bg-white border-t border-slate-200 py-4 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            <strong>EduPredict AI</strong> — 100% Frontend Decision-Support Prototype (Mock Data Only)
          </span>
          <span>
            Disclaimer: Predicted scores are weighted estimates for academic advising, not guaranteed outcomes.
          </span>
        </div>
      </footer>
    </div>
  );
}
