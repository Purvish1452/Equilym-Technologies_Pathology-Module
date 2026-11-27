import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Test, TestOrder, TestResult } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ---- TEST MASTER ----
  addTest(test: Test): Observable<Test> {
    return this.http.post<Test>(`${this.baseUrl}/tests`, test);
  }

  getAllTests(): Observable<Test[]> {
    return this.http.get<Test[]>(`${this.baseUrl}/tests`);
  }

  searchTests(name: string): Observable<Test[]> {
    return this.http.get<Test[]>(`${this.baseUrl}/tests/search?name=${name}`);
  }

  // ---- TEST ORDER ----
  createOrder(order: TestOrder): Observable<TestOrder> {
    return this.http.post<TestOrder>(`${this.baseUrl}/orders`, order);
  }

  getTodayOrders(): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(`${this.baseUrl}/orders/today`);
  }

  getAllOrders(): Observable<TestOrder[]> {
    return this.http.get<TestOrder[]>(`${this.baseUrl}/orders`);
  }

  // ---- RESULT ENTRY ----
  saveResult(result: TestResult): Observable<TestResult> {
    return this.http.post<TestResult>(`${this.baseUrl}/results`, result);
  }

  markAsCompleted(id: number): Observable<TestResult> {
    return this.http.put<TestResult>(`${this.baseUrl}/results/${id}/complete`, {});
  }

  getCompletedResults(): Observable<TestResult[]> {
    return this.http.get<TestResult[]>(`${this.baseUrl}/results/completed`);
  }

  getAllResults(): Observable<TestResult[]> {
    return this.http.get<TestResult[]>(`${this.baseUrl}/results`);
  }
}
