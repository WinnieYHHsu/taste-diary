import { Component, inject, signal, computed } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, DecimalPipe, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { DietService } from './services/diet.service';
import { MealEntry } from './models/diet.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, ReactiveFormsModule, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private dietService = inject(DietService);
  private fb = inject(FormBuilder);
  
  isAddModalOpen = signal(false);
  selectedMeal = signal<MealEntry | null>(null);
  isEditing = signal(false);

  // 取得今天日期字串 (YYYY-MM-DD)
  private getTodayString(): string {
    return new Date().toLocaleDateString('sv-SE'); // sv-SE 格式正好是 ISO 的日部分
  }

  mealForm: FormGroup = this.fb.group({
    logDate: [this.getTodayString(), Validators.required],
    mealType: [0, Validators.required],
    foodName: ['', [Validators.required, Validators.maxLength(30)]],
    calories: [0, [Validators.required, Validators.min(0)]],
    protein: [0, [Validators.required, Validators.min(0)]],
    carbs: [0, [Validators.required, Validators.min(0)]],
    fat: [0, [Validators.required, Validators.min(0)]]
  });

  // 使用 toSignal 監聽 foodName 變化，以達到即時更新字數
  foodNameLength = toSignal(
    this.mealForm.get('foodName')!.valueChanges.pipe(), 
    { initialValue: '' }
  );

  // 取得即時字數
  getWordCount() {
    return this.foodNameLength()?.length || 0;
  }

  // 取得強制轉型的 FormControl 以避免樣板編譯錯誤
  getControl(name: string): any {
    return this.mealForm.get(name);
  }

  // 監聽路由元件啟動
  onActivate(component: any) {
    if (component.openDetail) {
      component.openDetail.subscribe((meal: MealEntry) => this.openDetail(meal));
    }
  }

  openAddModal() {
    this.mealForm.reset({ 
      logDate: this.getTodayString(),
      mealType: 0, 
      calories: 0, 
      protein: 0, 
      carbs: 0, 
      fat: 0 
    });
    this.isAddModalOpen.set(true);
  }

  closeAddModal() {
    this.isAddModalOpen.set(false);
  }

  openDetail(meal: MealEntry) {
    this.selectedMeal.set(meal);
    this.isEditing.set(false);
  }

  closeDetail() {
    this.selectedMeal.set(null);
    this.isEditing.set(false);
  }

  toggleEdit() {
    if (this.selectedMeal()) {
      this.mealForm.patchValue(this.selectedMeal()!);
      this.isEditing.set(true);
    }
  }

  saveEdit() {
    const meal = this.selectedMeal();
    if (!meal || !meal.id || this.mealForm.invalid) return;

    const updated: MealEntry = {
      ...meal,
      foodName: this.mealForm.value.foodName,
      calories: this.mealForm.value.calories,
      protein: this.mealForm.value.protein,
      carbs: this.mealForm.value.carbs,
      fat: this.mealForm.value.fat
    };

    this.dietService.updateMealEntry(meal.id, updated).subscribe({
      next: () => {
        this.closeDetail();
        window.location.reload();
      }
    });
  }

  submitMeal() {
    if (this.mealForm.invalid) return;
    
    // 組合日期與當前時間並鎖定 UTC+8
    const timeStr = new Date().toTimeString().split(' ')[0]; // HH:mm:ss
    const isoWithOffset = `${this.mealForm.value.logDate}T${timeStr}+08:00`;
    
    const newEntry: MealEntry = {
      ...this.mealForm.value,
      timestamp: isoWithOffset
    };
    
    this.dietService.addMealEntry(newEntry).subscribe({
      next: () => {
        this.closeAddModal();
        window.location.reload();
      },
      error: (err) => console.error('新增失敗:', err)
    });
  }

  getMealTypeName(type: number): string {
    return ['早餐', '午餐', '晚餐', '點心', '宵夜'][type] || '其他';
  }
}
