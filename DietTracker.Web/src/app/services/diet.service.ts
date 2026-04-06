import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DailyLog, MealEntry } from '../models/diet.model';

@Injectable({
  providedIn: 'root'
})
export class DietService {
  // 對應後端預設端口，若後端非 5000 / 5001 請自行替換
  private apiUrl = 'http://localhost:5000/api/diet'; 

  constructor(private http: HttpClient) {}

  getTodayLog(): Observable<DailyLog> {
    return this.http.get<DailyLog>(`${this.apiUrl}/today`);
  }

  addMealEntry(entry: MealEntry): Observable<MealEntry> {
    return this.http.post<MealEntry>(`${this.apiUrl}/entry`, entry);
  }

  getAllLogs(): Observable<DailyLog[]> {
    return this.http.get<DailyLog[]>(`${this.apiUrl}/all`);
  }

  updateMealEntry(id: number, entry: MealEntry): Observable<MealEntry> {
    return this.http.put<MealEntry>(`${this.apiUrl}/entry/${id}`, entry);
  }
}
