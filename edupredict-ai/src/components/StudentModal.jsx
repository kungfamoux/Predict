import React, { useState, useEffect } from 'react';
import { X, AlertCircle } from 'lucide-react';

const DEPARTMENTS = [
  'Computer Science',
  'Data Science',
  'Software Engineering',
  'Information Systems',
  'Cybersecurity',
];

export default function StudentModal({
  isOpen,
  onClose,
  onSave,
  editingStudent,
  existingStudents,
}) {
  const [formData, setFormData] = useState({
    studentId: '',
    name: '',
    gender: 'Female',
    age: 20,
    year: 1,
    department: 'Computer Science',
    attendance: 80,
    previousScore: 75,
    assignmentScore: 75,
    studyHours: 4,
    participation: 75,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({ ...editingStudent });
    } else {
      // Suggest next available STU ID
      const maxNum = existingStudents.reduce((max, s) => {
        const match = /^STU(\d+)$/i.exec(s.studentId.trim());
        return match ? Math.max(max, parseInt(match[1], 10)) : max;
      }, 0);
      const nextId = `STU${String(maxNum + 1).padStart(3, '0')}`;
      setFormData({
        studentId: nextId,
        name: '',
        gender: 'Female',
        age: 20,
        year: 1,
        department: 'Computer Science',
        attendance: 80,
        previousScore: 75,
        assignmentScore: 75,
        studyHours: 4,
        participation: 75,
      });
    }
    setErrors({});
  }, [editingStudent, existingStudents, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    const trimmedId = String(formData.studentId || '').trim();

    if (!trimmedId) {
      newErrors.studentId = 'Student ID is required.';
    } else {
      const duplicate = existingStudents.some(
        (s) =>
          s.studentId.toLowerCase() === trimmedId.toLowerCase() &&
          (!editingStudent || s.studentId !== editingStudent.studentId)
      );
      if (duplicate) {
        newErrors.studentId = `Student ID "${trimmedId}" already exists.`;
      }
    }

    if (!String(formData.name || '').trim()) {
      newErrors.name = 'Full name is required.';
    }

    const age = Number(formData.age);
    if (formData.age === '' || Number.isNaN(age) || age < 5 || age > 100) {
      newErrors.age = 'Age must be between 5 and 100.';
    }

    const year = Number(formData.year);
    if (formData.year === '' || Number.isNaN(year) || year < 1 || year > 6) {
      newErrors.year = 'Year must be between 1 and 6.';
    }

    const checkRange = (field, label, min, max) => {
      const val = Number(formData[field]);
      if (formData[field] === '' || Number.isNaN(val) || val < min || val > max) {
        newErrors[field] = `${label} must be between ${min} and ${max}.`;
      }
    };

    checkRange('attendance', 'Attendance', 0, 100);
    checkRange('previousScore', 'Previous Score', 0, 100);
    checkRange('assignmentScore', 'Assignment Score', 0, 100);
    checkRange('participation', 'Participation', 0, 100);
    checkRange('studyHours', 'Study Hours', 0, 24);

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSave({
      studentId: String(formData.studentId).trim(),
      name: String(formData.name).trim(),
      gender: formData.gender,
      age: Number(formData.age),
      year: Number(formData.year),
      department: formData.department,
      attendance: Number(formData.attendance),
      previousScore: Number(formData.previousScore),
      assignmentScore: Number(formData.assignmentScore),
      studyHours: Number(formData.studyHours),
      participation: Number(formData.participation),
    });
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xl w-full max-w-2xl overflow-hidden my-8">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {editingStudent ? `Edit Student (${editingStudent.studentId})` : 'Add New Student'}
            </h3>
            <p className="text-xs text-slate-500">
              All academic metrics are validated against model input bounds
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Identity Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Student ID *
              </label>
              <input
                type="text"
                value={formData.studentId}
                disabled={Boolean(editingStudent)}
                onChange={(e) => handleChange('studentId', e.target.value)}
                placeholder="e.g., STU019"
                className={`w-full px-3 py-2 text-sm rounded-lg border ${
                  editingStudent ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : 'bg-white'
                } ${errors.studentId ? 'border-rose-400' : 'border-slate-300'}`}
              />
              {errors.studentId && (
                <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.studentId}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g., Jordan Taylor"
                className={`w-full px-3 py-2 text-sm rounded-lg border ${
                  errors.name ? 'border-rose-400' : 'border-slate-300'
                }`}
              />
              {errors.name && (
                <p className="text-[11px] text-rose-600 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  {errors.name}
                </p>
              )}
            </div>
          </div>

          {/* Demographics & Program */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
              <select
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Non-Binary">Non-Binary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Age (5–100) *
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => handleChange('age', e.target.value)}
                className={`w-full px-3 py-2 text-sm rounded-lg border ${
                  errors.age ? 'border-rose-400' : 'border-slate-300'
                }`}
              />
              {errors.age && <p className="text-[11px] text-rose-600 mt-1">{errors.age}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Year (1–6)</label>
              <select
                value={formData.year}
                onChange={(e) => handleChange('year', Number(e.target.value))}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {[1, 2, 3, 4, 5, 6].map((y) => (
                  <option key={y} value={y}>
                    Year {y}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Department
              </label>
              <select
                value={formData.department}
                onChange={(e) => handleChange('department', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Academic Features */}
          <div className="pt-2 border-t border-slate-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Academic Performance Features
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Attendance (0–100%)
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.attendance}
                  onChange={(e) => handleChange('attendance', e.target.value)}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.attendance ? 'border-rose-400' : 'border-slate-300'
                  }`}
                />
                {errors.attendance && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.attendance}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Previous Score (0–100)
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.previousScore}
                  onChange={(e) => handleChange('previousScore', e.target.value)}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.previousScore ? 'border-rose-400' : 'border-slate-300'
                  }`}
                />
                {errors.previousScore && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.previousScore}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Assignment Score (0–100)
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.assignmentScore}
                  onChange={(e) => handleChange('assignmentScore', e.target.value)}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.assignmentScore ? 'border-rose-400' : 'border-slate-300'
                  }`}
                />
                {errors.assignmentScore && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.assignmentScore}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Study Hours / Day (0–24)
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={formData.studyHours}
                  onChange={(e) => handleChange('studyHours', e.target.value)}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.studyHours ? 'border-rose-400' : 'border-slate-300'
                  }`}
                />
                {errors.studyHours && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.studyHours}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Participation (0–100)
                </label>
                <input
                  type="number"
                  step="any"
                  value={formData.participation}
                  onChange={(e) => handleChange('participation', e.target.value)}
                  className={`w-full px-3 py-2 text-sm rounded-lg border ${
                    errors.participation ? 'border-rose-400' : 'border-slate-300'
                  }`}
                />
                {errors.participation && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.participation}</p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition shadow-xs"
            >
              {editingStudent ? 'Save Changes' : 'Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
