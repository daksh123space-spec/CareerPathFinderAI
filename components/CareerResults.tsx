
import React from 'react';
import { CareerRecommendation } from '../types';

interface CareerResultsProps {
  recommendations: CareerRecommendation[];
}

const CareerResults: React.FC<CareerResultsProps> = ({ recommendations }) => {
  return (
    <div className="mt-16 space-y-12 pb-24">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Your Career Roadmap</h2>
        <p className="text-slate-500">Based on your academic performance, these paths show significant potential.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {recommendations.map((career, idx) => (
          <div 
            key={idx} 
            className="group bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:border-indigo-500 hover:shadow-xl hover:shadow-indigo-100 transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="h-12 w-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
              <span className="text-xl font-bold">{idx + 1}</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-3">{career.careerTitle}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">{career.description}</p>
            
            <div className="space-y-4 pt-4 border-t border-slate-50">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-1">Why You?</span>
                <p className="text-slate-700 text-sm italic">{career.whyFit}</p>
              </div>
              
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Education</span>
                  <span className="text-xs font-semibold text-slate-700">{career.requiredEducation}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Potential</span>
                  <span className="text-xs font-bold text-indigo-600">{career.salaryExpectation}</span>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest block mb-2">Next Steps</span>
                <ul className="space-y-2">
                  {career.nextSteps.map((step, i) => (
                    <li key={i} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-300 mt-1 flex-shrink-0" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CareerResults;
