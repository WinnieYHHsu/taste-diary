import { Component, OnInit, inject, signal, computed, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { DietService } from '../../services/diet.service';
import { DailyLog, MealEntry } from '../../models/diet.model';

@Component({
  selector: 'app-today',
  standalone: true,
  imports: [CommonModule, DatePipe, DecimalPipe],
  templateUrl: './today.html'
})
export class TodayComponent implements OnInit {
  private dietService = inject(DietService);
  
  @Output() openDetail = new EventEmitter<MealEntry>();

  dailyLog = signal<DailyLog | null>(null);
  isLoading = signal(true);

  // 目標值
  targetCalories = computed(() => this.dailyLog()?.targetCalories || 2000);
  targetProtein = signal(75);

  // 總量計算
  totalCalories = computed(() => 
    this.dailyLog()?.mealEntries?.reduce((sum, e) => sum + e.calories, 0) || 0
  );
  totalProtein = computed(() => 
    this.dailyLog()?.mealEntries?.reduce((sum, e) => sum + e.protein, 0) || 0
  );

  // 進度條百分比
  calorieProgress = computed(() => Math.min(100, (this.totalCalories() / this.targetCalories()) * 100));
  proteinProgress = computed(() => Math.min(100, (this.totalProtein() / this.targetProtein()) * 100));

  ngOnInit() {
    this.fetchToday();
  }

  fetchToday() {
    this.isLoading.set(true);
    this.dietService.getTodayLog().subscribe({
      next: (log) => {
        this.dailyLog.set(log);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  getSortedEntries(entries: MealEntry[] | undefined) {
    if (!entries) return [];
    const weights: Record<number, number> = { 0: 0, 1: 1, 3: 2, 2: 3, 4: 4 }; // 0早, 1午, 3點, 2晚, 4宵
    return [...entries].sort((a, b) => weights[a.mealType] - weights[b.mealType]);
  }

  getMealTypeName(type: number): string {
    return ['早餐', '午餐', '晚餐', '點心', '宵夜'][type] || '其他';
  }
}
