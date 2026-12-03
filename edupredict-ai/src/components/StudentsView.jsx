import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Calculator,
  Filter,
} from 'lucide-react';
import { calculatePrediction } from '../utils/scoring';
import { PerformanceBadge, RiskBadge } from './Badges';
import StudentModal from './StudentModal';

const PAGE_SIZE = 8;

export default function StudentsView({
  students,
  role,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onInspectStudentPrediction,
}) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [yearFilter, setYearFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(students.map((s) => s.department))).sort();
    return ['All', ...unique];
  }, [students]);

  const enrichedFiltered = useMemo(() => {
    return students
      .map((student) => ({
        ...student,
        eval: calculatePrediction(student),
      }))
      .filter((s) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.studentId.toLowerCase().includes(q) ||
          s.department.toLowerCase().includes(q);
        const matchesDept = deptFilter === 'All' || s.department === deptFilter;
        const matchesRisk = riskFilter === 'All' || s.eval.riskLevel === riskFilter;
        const matchesYear = yearFilter === 'All' || String(s.year) === yearFilter;
        return matchesSearch && matchesDept && matchesRisk && matchesYear;
      });
  }, [students, search, deptFilter, riskFilter, yearFilter]);

  const totalPages = Math.max(1, Math.ceil(enrichedFiltered.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return enrichedFiltered.slice(start, start + PAGE_SIZE);
  }, [enrichedFiltered, safePage]);

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (student) => {
    setEditingStudent(student);
    setIsModalOpen(true);
  };

  const handleSaveModal = (studentData) => {
    if (editingStudent) {
      onUpdateStudent(studentData);
    } else {
      onAddStudent(studentData);
    }
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  const handleDelete = (student) => {
    if (
      window.confirm(
        `Delete ${student.name} (${student.studentId})? This will also remove all saved predictions associated with this student.`
      )
    ) {
      onDeleteStudent(student.studentId);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Student Cohort Directory</h1>
            <p className="text-xs text-slate-500">
              Manage student records, filter by risk profile, or launch individual score simulations ({role} role)
            </p>
          </div>

          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition shadow-2xs self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Student
          </button>
        </div>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-slate-100">
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by ID, name, or department..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={deptFilter}
              onChange={(e) => {
                setDeptFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Departments' : d}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={riskFilter}
              onChange={(e) => {
                setRiskFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="All">All Risk Levels</option>
              <option value="Low Risk">Low Risk (60–100)</option>
              <option value="Moderate Risk">Moderate Risk (40–59)</option>
              <option value="High Risk">High Risk (0–39)</option>
            </select>
          </div>

          <div>
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
            >
              <option value="All">All Study Years</option>
              <option value="1">Year 1</option>
              <option value="2">Year 2</option>
              <option value="3">Year 3</option>
              <option value="4">Year 4</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 px-4">ID / Student</th>
                <th className="py-3 px-4">Program</th>
                <th className="py-3 px-4">Att %</th>
                <th className="py-3 px-4">Prev</th>
                <th className="py-3 px-4">Assign</th>
                <th className="py-3 px-4">Study</th>
                <th className="py-3 px-4">Partic.</th>
                <th className="py-3 px-4">Predicted</th>
                <th className="py-3 px-4">Performance</th>
                <th className="py-3 px-4">Risk</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {paginatedStudents.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-8 text-center text-slate-500">
                    No matching students found. Try clearing your filters or add a new student.
                  </td>
                </tr>
              ) : (
                paginatedStudents.map((s) => (
                  <tr key={s.studentId} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-4">
                      <div className="font-semibold text-slate-900">{s.name}</div>
                      <div className="text-xs text-slate-500 font-mono">
                        {s.studentId} • {s.gender}, {s.age}y
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-slate-800 font-medium">{s.department}</div>
                      <div className="text-xs text-slate-500">Year {s.year}</div>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700">{s.attendance}%</td>
                    <td className="py-3 px-4 font-medium text-slate-700">{s.previousScore}</td>
                    <td className="py-3 px-4 font-medium text-slate-700">{s.assignmentScore}</td>
                    <td className="py-3 px-4 font-medium text-slate-700">{s.studyHours}h</td>
                    <td className="py-3 px-4 font-medium text-slate-700">{s.participation}</td>
                    <td className="py-3 px-4">
                      <span className="font-bold text-slate-900">
                        {s.eval.predictedScore.toFixed(1)}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <PerformanceBadge level={s.eval.performanceLevel} />
                    </td>
                    <td className="py-3 px-4">
                      <RiskBadge level={s.eval.riskLevel} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => onInspectStudentPrediction(s.studentId)}
                          title="Predict & Simulate What-If"
                          className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                        >
                          <Calculator className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(s)}
                          title="Edit Student"
                          className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-lg transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(s)}
                          title="Delete Student"
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <div>
            Showing{' '}
            <span className="font-semibold text-slate-900">
              {enrichedFiltered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}
            </span>{' '}
            to{' '}
            <span className="font-semibold text-slate-900">
              {Math.min(safePage * PAGE_SIZE, enrichedFiltered.length)}
            </span>{' '}
            of <span className="font-semibold text-slate-900">{enrichedFiltered.length}</span>{' '}
            students
          </div>

          <div className="flex items-center gap-1.5">
            <button
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100 transition font-medium"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <span className="px-2 font-semibold text-slate-700">
              Page {safePage} of {totalPages}
            </span>
            <button
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white disabled:opacity-40 hover:bg-slate-100 transition font-medium"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <StudentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveModal}
        editingStudent={editingStudent}
        existingStudents={students}
      />
    </div>
  );
}
