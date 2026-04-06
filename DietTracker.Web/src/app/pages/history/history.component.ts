import { Component, OnInit, inject, signal, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { DietService } from '../../services/diet.service';
import { DailyLog, MealEntry } from '../../models/diet.model';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './history.html'
})
export class HistoryComponent implements OnInit {
  private dietService = inject(DietService);
  @Output() openDetail = new EventEmitter<MealEntry>();

  logs = signal<DailyLog[]>([]);
  expandedLogs = signal<Set<number>>(new Set());
  isLoading = signal(true);

  ngOnInit() {
    this.fetchHistory();
  }

  fetchHistory() {
    this.isLoading.set(true);
    this.dietService.getAllLogs().subscribe({
      next: (data) => {
        this.logs.set(data);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  toggleCollapse(logId: number | undefined) {
    if (!logId) return;
    const newSet = new Set(this.expandedLogs());
    if (newSet.has(logId)) {
      newSet.delete(logId);
    } else {
      newSet.add(logId);
    }
    this.expandedLogs.set(newSet);
  }

  isExpanded(logId: number | undefined): boolean {
    return !!logId && this.expandedLogs().has(logId);
  }

  getDailyTotals(entries: MealEntry[] | undefined) {
    if (!entries) return { calories: 0, protein: 0 };
    return entries.reduce((acc, entry) => {
      acc.calories += entry.calories;
      acc.protein += entry.protein;
      return acc;
    }, { calories: 0, protein: 0 });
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
