
import React, { useState } from 'react';
import { FitnessLevel, WorkoutGoal, UserProfile } from '../types';

interface InputFormProps {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<UserProfile>({
    weight: 165,
    height: 70, 
    age: 30,
    fitnessLevel: FitnessLevel.BEGINNER,
    goal: WorkoutGoal.HYPERTROPHY,
    workoutDuration: 45
  });

  const [validationError, setValidationError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'fitnessLevel' || name === 'goal' ? value : Number(value)
    }));
  };

  const handleHeightChange = (type: 'feet' | 'inches', value: string) => {
    const val = Number(value);
    const currentFeet = Math.floor(formData.height / 12);
    const currentInches = formData.height % 12;

    if (type === 'feet') {
      setFormData(prev => ({ ...prev, height: (val * 12) + currentInches }));
    } else {
      setFormData(prev => ({ ...prev, height: (currentFeet * 12) + val }));
    }
  };

  const validate = (): boolean => {
    if (formData.weight < 50 || formData.weight > 600) {
      setValidationError("Please enter a realistic weight (50-600 lbs).");
      return false;
    }
    if (formData.age < 13 || formData.age > 100) {
      setValidationError("Age must be between 13 and 100.");
      return false;
    }
    if (formData.workoutDuration < 5 || formData.workoutDuration > 120) {
      setValidationError("Workout duration should be between 5 and 120 minutes.");
      return false;
    }
    if (formData.height < 36 || formData.height > 96) {
      setValidationError("Please enter a realistic height.");
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-8">
      {validationError && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-bold animate-in fade-in slide-in-from-top-2">
          {validationError}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Weight (lbs)</label>
          <input
            type="number"
            name="weight"
            min="50"
            max="600"
            value={formData.weight}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-semibold"
            required
          />
        </div>
        
        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Height</label>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <input
                type="number"
                min="3"
                max="8"
                value={Math.floor(formData.height / 12)}
                onChange={(e) => handleHeightChange('feet', e.target.value)}
                placeholder="Ft"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-semibold"
                required
              />
              <span className="absolute right-3 top-3.5 text-slate-400 text-sm font-bold pointer-events-none">ft</span>
            </div>
            <div className="relative">
              <input
                type="number"
                value={formData.height % 12}
                onChange={(e) => handleHeightChange('inches', e.target.value)}
                placeholder="In"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-semibold"
                required
                max="11"
                min="0"
              />
              <span className="absolute right-3 top-3.5 text-slate-400 text-sm font-bold pointer-events-none">in</span>
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Age</label>
          <input
            type="number"
            name="age"
            min="13"
            max="100"
            value={formData.age}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-semibold"
            required
          />
        </div>
        
        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Duration (min)</label>
          <input
            type="number"
            name="workoutDuration"
            min="5"
            max="120"
            value={formData.workoutDuration}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-semibold"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Fitness Level</label>
          <select
            name="fitnessLevel"
            value={formData.fitnessLevel}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
          >
            {Object.values(FitnessLevel).map(level => (
              <option key={level} value={level}>{level}</option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-bold text-slate-700 ml-1">Goal</label>
          <select
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
          >
            {Object.values(WorkoutGoal).map(goal => (
              <option key={goal} value={goal}>{goal}</option>
            ))}
          </select>
        </div>
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-5 rounded-2xl font-black text-xl tracking-tight transition-all transform hover:scale-[1.01] active:scale-95 flex items-center justify-center space-x-3 ${
          isLoading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xl shadow-blue-200 hover:shadow-2xl hover:shadow-blue-300'
        }`}
      >
        {isLoading ? (
          <>
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-slate-400"></div>
            <span>Designing Your Legacy...</span>
          </>
        ) : (
          <>
            <span>Generate My Workout Routine</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
};

export default InputForm;
