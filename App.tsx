
import React, { useState } from 'react';
import { UserGrade, CareerRecommendation } from './types';
import { getCareerRecommendations } from './services/geminiService';
import GradeForm from './components/GradeForm';
import CareerResults from './components/CareerResults';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastGrades, setLastGrades] = useState<string>('');

  const handleAnalyze = async (grades: UserGrade[]) => {
    setIsLoading(true);
    setError(null);
    const contextStr = grades.map(g => `${g.subject} (${g.grade})`).join(', ');
    setLastGrades(contextStr);

    try {
      const results = await getCareerRecommendations(grades);
      setRecommendations(results);
      // Smooth scroll to results
      setTimeout(() => {
        window.scrollTo({ top: 600, behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Hero Section */}
      <header className="pt-20 pb-16 px-6 text-center bg-gradient-to-b from-indigo-50 to-slate-50 overflow-hidden">
        <div className="relative inline-block mb-6">
          <div className="absolute -inset-1 bg-indigo-500 rounded-full blur opacity-25 animate-pulse"></div>
          <span className="relative px-6 py-2 bg-white border border-indigo-100 rounded-full text-indigo-600 font-bold text-xs uppercase tracking-widest shadow-sm">
            AI-Powered Career Guidance
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight mb-6">
          Your Grades. Your <span className="text-indigo-600">Future.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-slate-600 leading-relaxed">
          Tell us how you're doing in school, and our advanced AI will map out the 
          most promising career paths tailored to your unique academic strengths.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        {/* Input Section */}
        <section className="mb-16">
          <GradeForm onAnalyze={handleAnalyze} isLoading={isLoading} />
        </section>

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-center mb-8 animate-in fade-in zoom-in duration-300">
            {error}
          </div>
        )}

        {/* Results Section */}
        {recommendations.length > 0 && !isLoading && (
          <section id="results-section">
            <CareerResults recommendations={recommendations} />
          </section>
        )}

        {/* Features / Benefits */}
        {recommendations.length === 0 && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 text-center opacity-70">
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Smart Analysis</h4>
              <p className="text-sm text-slate-500">Deep learning models analyze subject synergies to find hidden talents.</p>
            </div>
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Market Data</h4>
              <p className="text-sm text-slate-500">Recommendations include realistic salary projections and job market outlooks.</p>
            </div>
            <div className="p-6">
              <div className="h-12 w-12 bg-white rounded-2xl shadow-md flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.282.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.282.477-4.5 1.253" />
                </svg>
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Education Paths</h4>
              <p className="text-sm text-slate-500">Step-by-step guides on what to major in and which skills to master next.</p>
            </div>
          </div>
        )}
      </main>

      {/* Floating ChatBot */}
      <ChatBot userContext={lastGrades || "Not provided yet"} />
      
      {/* Footer */}
      <footer className="mt-20 py-8 text-center text-slate-400 text-xs border-t border-slate-100">
        &copy; {new Date().getFullYear()} CareerPath AI. Powered by Google Gemini.
      </footer>
    </div>
  );
};

export default App;
