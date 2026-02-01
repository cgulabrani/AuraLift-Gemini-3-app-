
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { WorkoutPlan } from '../types';

interface WorkoutSummaryProps {
  plan: WorkoutPlan;
}

const COLORS = ['#2563eb', '#6366f1', '#8b5cf6', '#d946ef', '#10b981', '#f59e0b'];

const WorkoutSummary: React.FC<WorkoutSummaryProps> = ({ plan }) => {
  const muscleDistribution = plan.exercises.reduce((acc: any[], ex) => {
    const existing = acc.find(i => i.name === ex.muscleGroup);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: ex.muscleGroup, value: 1 });
    }
    return acc;
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
      <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
        <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-3 text-center">Daily Protein</h4>
        <div className="text-4xl font-black text-emerald-600 tracking-tighter">{plan.dailyProteinGuideline}</div>
        <p className="text-slate-500 font-semibold mt-2">Optimal Intake</p>
      </div>

      <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
        <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-3">Est. Calories</h4>
        <div className="text-4xl font-black text-blue-600 tracking-tighter">{plan.totalCaloriesEstimate}</div>
        <p className="text-slate-500 font-semibold mt-2">kcal effort</p>
      </div>

      <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm flex flex-col items-center justify-center transition-transform hover:scale-[1.02]">
        <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-3">Complexity</h4>
        <div className="text-4xl font-black text-indigo-600 tracking-tighter">{plan.exercises.length}</div>
        <p className="text-slate-500 font-semibold mt-2">Exercises</p>
      </div>

      <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm transition-transform hover:scale-[1.02]">
        <h4 className="text-slate-400 text-xs font-black uppercase tracking-widest mb-4 text-center">Muscle Focus</h4>
        <div className="h-24 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={muscleDistribution}
                innerRadius={25}
                outerRadius={40}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {muscleDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '8px' }}
                itemStyle={{ color: '#1e293b', fontWeight: 'bold' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default WorkoutSummary;
