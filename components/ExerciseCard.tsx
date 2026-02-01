
import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => {
  const [completed, setCompleted] = useState(false);

  return (
    <div className={`relative bg-white rounded-3xl border-2 shadow-sm transition-all duration-300 overflow-hidden flex flex-col h-full ${completed ? 'border-green-500 bg-green-50/20' : 'border-slate-100 hover:border-blue-100 hover:shadow-lg'}`}>
      
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-grow pr-4">
            <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-full mb-2 inline-block ${completed ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
              Move {index + 1}
            </span>
            <h3 className="text-2xl font-extrabold text-slate-900 leading-tight">{exercise.name}</h3>
          </div>
          <button 
            onClick={() => setCompleted(!completed)}
            className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all shrink-0 ${
              completed ? 'bg-green-500 border-green-500 text-white shadow-lg shadow-green-200 rotate-0' : 'bg-slate-50 border-slate-200 text-transparent hover:border-blue-500 hover:bg-white'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center">
            <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-1">Sets x Reps</p>
            <p className="text-xl font-black text-slate-800">{exercise.sets} x {exercise.reps}</p>
          </div>
          <div className="bg-blue-600 border border-blue-600 rounded-2xl p-3 text-center shadow-lg shadow-blue-200">
            <p className="text-[10px] text-blue-100 uppercase font-black tracking-widest mb-1">Weight</p>
            <p className="text-lg font-black text-white leading-tight">{exercise.suggestedWeightLbs}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-xs">
            <div>
              <p className="font-black text-slate-400 uppercase tracking-widest">Target</p>
              <p className="font-bold text-slate-700">{exercise.muscleGroup}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-slate-400 uppercase tracking-widest">Rest</p>
              <p className="font-bold text-slate-700">{exercise.restSeconds}s</p>
            </div>
          </div>
          
          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">How to</p>
            <p className="text-sm text-slate-600 leading-relaxed font-medium line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">{exercise.description}</p>
          </div>
          
          {exercise.tips && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 border-l-4 border-l-blue-500">
              <p className="text-xs font-semibold text-slate-600 italic">
                <span className="text-blue-600 font-black not-italic mr-1">TIPS:</span> {exercise.tips}
              </p>
            </div>
          )}
        </div>
      </div>
      
      {completed && (
        <div className="bg-green-500 h-2 w-full absolute bottom-0 left-0 animate-in slide-in-from-left duration-500"></div>
      )}
    </div>
  );
};

export default ExerciseCard;
