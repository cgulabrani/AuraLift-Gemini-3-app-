
export enum FitnessLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced'
}

export enum WorkoutGoal {
  STRENGTH = 'Strength',
  HYPERTROPHY = 'Muscle Growth',
  ENDURANCE = 'Endurance',
  FAT_LOSS = 'Fat Loss'
}

export interface UserProfile {
  weight: number; // in lbs
  height: number; // in inches
  age: number;
  fitnessLevel: FitnessLevel;
  goal: WorkoutGoal;
  workoutDuration: number; // in minutes
}

export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  restSeconds: number;
  description: string;
  muscleGroup: string;
  tips: string;
  suggestedWeightLbs: string; // e.g. "15-20 lbs" or "Bodyweight"
}

export interface WorkoutPlan {
  title: string;
  estimatedDuration: number;
  exercises: Exercise[];
  warmup: string[];
  cooldown: string[];
  totalCaloriesEstimate: number;
  dailyProteinGuideline: string; // Recommended protein intake in grams
}
