export enum MealType {
  Breakfast = 0,
  Lunch = 1,
  Dinner = 2,
  Snack = 3,
  MidnightSnack = 4
}

export interface MealEntry {
  id?: number;
  dailyLogId?: number;
  mealType: MealType;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  timestamp: Date | string;
}

export interface DailyLog {
  id?: number;
  logDate: Date | string;
  targetCalories: number;
  mealEntries: MealEntry[];
}
