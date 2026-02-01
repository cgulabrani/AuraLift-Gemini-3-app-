
import React, { useState, useCallback, useEffect } from 'react';
import { generateWorkoutPlan, generateHeaderImage, generateBackgroundImage, generateMoreExercises } from './services/geminiService';
import { UserProfile, WorkoutPlan, Exercise } from './types';
import InputForm from './components/InputForm';
import ExerciseCard from './components/ExerciseCard';
import WorkoutSummary from './components/WorkoutSummary';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [headerImage, setHeaderImage] = useState<string | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Initial header and background images
  useEffect(() => {
    const fetchImages = async () => {
      const [header, bg] = await Promise.all([
        generateHeaderImage("premium black adjustable dumbbells resting on a polished wooden floor in a minimalist studio"),
        generateBackgroundImage()
      ]);
      setHeaderImage(header);
      setBackgroundImage(bg);
    };
    fetchImages();
  }, []);

  const handleGenerateWorkout = useCallback(async (profile: UserProfile) => {
    setLoading(true);
    setError(null);
    setUserProfile(profile);
    
    try {
      const [plan, newHeader] = await Promise.all([
        generateWorkoutPlan(profile),
        generateHeaderImage(`a set of professional dumbbells in a clean home workout space for ${profile.goal} training`)
      ]);
      setWorkoutPlan(plan);
      setHeaderImage(newHeader);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleShowMore = useCallback(async () => {
    if (!workoutPlan || !userProfile || loadingMore) return;
    
    setLoadingMore(true);
    try {
      const existingNames = workoutPlan.exercises.map(ex => ex.name);
      const additionalExercises = await generateMoreExercises(userProfile, existingNames);
      
      if (additionalExercises.length > 0) {
        setWorkoutPlan(prev => prev ? ({
          ...prev,
          exercises: [...prev.exercises, ...additionalExercises]
        }) : null);
      }
    } catch (err) {
      console.error("Failed to fetch more exercises:", err);
    } finally {
      setLoadingMore(false);
    }
  }, [workoutPlan, userProfile, loadingMore]);

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-slate-50">
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
      
      {/* Global Background Image (Subtle & Fixed) */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none opacity-40 mix-blend-multiply"
        style={{ 
          backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(40px)'
        }}
      />

      {/* Hero Header with Dynamic Dumbbell Image */}
      <div className="relative h-[45vh] md:h-[55vh] overflow-hidden z-10 shadow-2xl">
        {headerImage ? (
          <img 
            src={headerImage} 
            alt="Dumbbell Motivation" 
            className="w-full h-full object-cover animate-subtle-zoom transition-opacity duration-1000"
          />
        ) : (
          <div className="w-full h-full bg-slate-100 flex items-center justify-center">
            <div className="animate-pulse flex flex-col items-center">
              <svg className="w-20 h-20 text-slate-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6,5V19H9V5H6M15,5V19H18V5H15M2,9V15H5V9H2M19,9V15H22V9H19M9,11V13H15V11H9Z" />
              </svg>
              <div className="h-4 w-32 bg-slate-200 rounded"></div>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-slate-50/10"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-[3rem] border border-white/20 shadow-2xl">
            <h1 className="text-6xl md:text-8xl font-black text-white drop-shadow-2xl tracking-tighter mb-2 flex items-center justify-center">
              <span className="hidden md:inline mr-4">
                <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6,5V19H9V5H6M15,5V19H18V5H15M2,9V15H5V9H2M19,9V15H22V9H19M9,11V13H15V11H9Z" />
                </svg>
              </span>
              AuraLift
            </h1>
            <p className="text-white text-lg md:text-2xl font-semibold drop-shadow-lg max-w-xl mx-auto opacity-90">
              Personalized Dumbbell Training. Crafted by AI.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 -mt-24 relative z-20">
        {/* Hero / Input Section */}
        {!workoutPlan && !loading && (
          <div className="max-w-3xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
             <div className="bg-white/80 backdrop-blur-2xl border border-white p-5 rounded-3xl mb-8 flex items-center space-x-5 shadow-2xl shadow-slate-300/50">
                <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-4 rounded-2xl shadow-lg shadow-blue-200 shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-slate-900 font-black text-sm uppercase tracking-wider">AI-Powered Workouts</h4>
                  <p className="text-slate-500 text-sm font-medium">
                    Tell us about your body and goals. We'll handle the routines.
                  </p>
                </div>
             </div>
             <div className="bg-white/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl">
               <InputForm onSubmit={handleGenerateWorkout} isLoading={loading} />
             </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-8 animate-in fade-in duration-300">
            <div className="relative">
               <div className="w-32 h-32 border-8 border-white/50 rounded-full shadow-inner"></div>
               <div className="w-32 h-32 border-8 border-blue-600 border-t-transparent rounded-full animate-spin absolute top-0 left-0 shadow-xl"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl animate-bounce">💪</span>
               </div>
            </div>
            <div className="text-center bg-white/20 backdrop-blur-md p-6 rounded-3xl border border-white/30">
               <h2 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">Designing Your Legacy...</h2>
               <p className="text-slate-500 text-lg font-medium italic px-4">Calculating resistance and programming your customized dumbbell routine.</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="max-w-md mx-auto mt-8 bg-red-50/90 backdrop-blur-xl border border-red-100 p-8 rounded-[2.5rem] text-red-600 text-center shadow-2xl shadow-red-200/20">
             <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
             </div>
             <p className="font-black text-xl mb-4 leading-tight">{error}</p>
             <button 
               onClick={() => setError(null)}
               className="px-10 py-4 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition transform hover:scale-105 shadow-lg shadow-red-200"
             >
               Try Again
             </button>
          </div>
        )}

        {/* Workout Result */}
        {workoutPlan && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 bg-white/30 backdrop-blur-md p-8 rounded-[3rem] border border-white/40">
              <div>
                <div className="flex items-center space-x-2 mb-3">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200">AI Generated</span>
                  <span className="bg-slate-200/50 backdrop-blur-md text-slate-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Weight Guidance</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-none tracking-tighter">{workoutPlan.title}</h2>
                <p className="text-slate-600 font-bold mt-4 text-xl">
                  A targeted <span className="text-blue-600">{workoutPlan.estimatedDuration} minute</span> home session.
                </p>
              </div>
              <button 
                onClick={() => { setWorkoutPlan(null); setUserProfile(null); }}
                className="px-8 py-5 bg-white/90 hover:bg-white border border-slate-200 rounded-3xl text-slate-900 font-black transition shadow-xl shadow-slate-200/50 hover:shadow-2xl flex items-center backdrop-blur-md"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                New Routine
              </button>
            </div>

            <WorkoutSummary plan={workoutPlan} />

            {/* Warmup Section */}
            <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[3rem] p-10 mb-10 shadow-2xl shadow-slate-200/20">
              <h3 className="text-3xl font-black text-slate-900 mb-8 flex items-center">
                <span className="mr-4 p-3 bg-orange-100 text-orange-600 rounded-2xl shadow-sm">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                  </svg>
                </span> 
                Ignition: Warmup
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workoutPlan.warmup.map((step, i) => (
                  <li key={i} className="flex items-center space-x-4 text-slate-700 bg-white/50 backdrop-blur-md p-6 rounded-[2rem] border border-white transition-all hover:bg-white hover:border-blue-100 group shadow-sm">
                    <span className="bg-white text-slate-900 border border-slate-200 w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all shrink-0 shadow-sm">{i+1}</span>
                    <span className="font-bold text-lg leading-snug">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Main Exercises */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
              {workoutPlan.exercises.map((ex, i) => (
                <div key={i} className="bg-white/60 backdrop-blur-xl rounded-3xl overflow-hidden h-full shadow-lg">
                  <ExerciseCard exercise={ex} index={i} />
                </div>
              ))}
            </div>

            {/* Show More Button */}
            <div className="flex justify-center mb-16">
              <button 
                onClick={handleShowMore}
                disabled={loadingMore}
                className={`group px-12 py-6 rounded-[2.5rem] font-black text-xl tracking-tight transition-all transform hover:scale-105 active:scale-95 flex items-center space-x-4 border-4 shadow-xl ${
                  loadingMore 
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-white border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white shadow-blue-200/50'
                }`}
              >
                {loadingMore ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-slate-400"></div>
                    <span>Summoning More Gains...</span>
                  </>
                ) : (
                  <>
                    <span>Add Supplemental Exercises</span>
                    <svg className="w-6 h-6 transform group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </>
                )}
              </button>
            </div>

            {/* Cooldown Section */}
            <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-[3rem] p-10 shadow-2xl shadow-slate-200/20">
              <h3 className="text-3xl font-black text-slate-900 mb-8 flex items-center">
                <span className="mr-4 p-3 bg-teal-100 text-teal-600 rounded-2xl shadow-sm">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span> 
                Restoration: Cooldown
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {workoutPlan.cooldown.map((step, i) => (
                  <li key={i} className="flex items-center space-x-4 text-slate-700 bg-white/50 backdrop-blur-md p-6 rounded-[2rem] border border-white transition-all hover:bg-white hover:border-teal-100 group shadow-sm">
                    <span className="bg-white text-slate-900 border border-slate-200 w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all shrink-0 shadow-sm">{i+1}</span>
                    <span className="font-bold text-lg leading-snug">{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="mt-24 text-center text-slate-400 text-sm border-t border-slate-200/50 pt-16 pb-12 z-20 relative bg-white/10 backdrop-blur-md">
              <div className="flex items-center justify-center space-x-2 mb-4">
                <svg className="w-6 h-6 text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6,5V19H9V5H6M15,5V19H18V5H15M2,9V15H5V9H2M19,9V15H22V9H19M9,11V13H15V11H9Z" />
                </svg>
                <span className="font-black text-slate-900 tracking-tighter text-xl">AuraLift</span>
              </div>
              <p className="max-w-2xl mx-auto italic font-medium leading-relaxed px-4">
                Empowering your home sanctuary with intelligence and weight. 
                Train purposefully, recover fully. 
                Always consult a professional before starting new physical activities.
              </p>
            </footer>
          </div>
        )}
      </div>

      {/* Sticky Bottom Branding for mobile */}
      {!loading && (
        <div className="fixed bottom-0 left-0 right-0 p-6 md:hidden pointer-events-none z-50">
          <div className="bg-white/90 backdrop-blur-2xl border border-white p-4 rounded-[2rem] shadow-2xl flex items-center justify-center max-w-xs mx-auto pointer-events-auto shadow-slate-400/20">
            <span className="text-blue-600 font-black tracking-tight flex items-center text-lg">
              <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6,5V19H9V5H6M15,5V19H18V5H15M2,9V15H5V9H2M19,9V15H22V9H19M9,11V13H15V11H9Z" />
              </svg>
              AuraLift
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
