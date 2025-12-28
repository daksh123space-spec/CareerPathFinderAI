
import React, { useState } from 'react';
import { UserGrade, GradeValue } from '../types';
import { COMMON_SUBJECTS, GRADE_OPTIONS } from '../constants';

interface GradeFormProps {
  onAnalyze: (grades: UserGrade[]) => void;
  isLoading: boolean;
}

const GradeForm: React.FC<GradeFormProps> = ({ onAnalyze, isLoading }) => {
  const [grades, setGrades] = useState<UserGrade[]>([
    { id: '1', subject: '', grade: GradeValue.A }
  ]);

  const addGrade = () => {
    setGrades([...grades, { id: Math.random().toString(36).substr(2, 9), subject: '', grade: GradeValue.A }]);
  };

  const removeGrade = (id: string) => {
    if (grades.length > 1) {
      setGrades(grades.filter(g => g.id !== id));
    }
  };

  const updateGrade = (id: string, field: keyof UserGrade, value: string) => {
    setGrades(grades.map(g => g.id === id ? { ...g, [field]: value } : g));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validGrades = grades.filter(g => g.subject.trim() !== '');
    if (validGrades.length === 0) {
      alert("Please add at least one subject.");
      return;
    }
    onAnalyze(validGrades);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-xl border border-slate-100">
      <div className="space-y-4">
        {grades.map((grade, index) => (
          <div key={grade.id} className="flex gap-4 items-end animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="flex-grow">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
                Subject
              </label>
              <input
                list="subjects-list"
                value={grade.subject}
                onChange={(e) => updateGrade(grade.id, 'subject', e.target.value)}
                placeholder="e.g. Advanced Mathematics"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white"
              />
              <datalist id="subjects-list">
                {COMMON_SUBJECTS.map(s => <option key={s} value={s} />)}
              </datalist>
            </div>
            <div className="w-32">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 ml-1">
                Grade
              </label>
              <select
                value={grade.grade}
                onChange={(e) => updateGrade(grade.id, 'grade', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white"
              >
                {GRADE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            <button
              type="button"
              onClick={() => removeGrade(grade.id)}
              className="p-3 text-slate-400 hover:text-red-500 transition-colors"
              title="Remove subject"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <button
          type="button"
          onClick={addGrade}
          className="flex-1 px-6 py-3 border-2 border-indigo-100 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-all flex items-center justify-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Another Subject
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Profile...
            </>
          ) : (
            <>
              Discover My Future
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default GradeForm;
