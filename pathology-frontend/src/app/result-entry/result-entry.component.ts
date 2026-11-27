import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { TestResult, TestOrder } from '../models/models';

@Component({
  selector: 'app-result-entry',
  templateUrl: './result-entry.component.html'
})
export class ResultEntryComponent implements OnInit {

  allResults: TestResult[] = [];
  completedResults: TestResult[] = [];
  orders: TestOrder[] = [];
  successMsg = '';
  errorMsg = '';
  activeTab: 'entry' | 'all' | 'completed' = 'entry';

  newResult: TestResult = {
    testOrder: { id: 0, orderNumber: '', patientName: '', test: { name: '' } },
    result: '',
    technicianNotes: ''
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadOrders();
    this.loadAllResults();
    this.loadCompletedResults();
  }

  loadOrders(): void {
    this.api.getAllOrders().subscribe({
      next: (data) => this.orders = data,
      error: () => this.showError('Could not load orders.')
    });
  }

  loadAllResults(): void {
    this.api.getAllResults().subscribe({
      next: (data) => this.allResults = data,
      error: () => {}
    });
  }

  loadCompletedResults(): void {
    this.api.getCompletedResults().subscribe({
      next: (data) => this.completedResults = data,
      error: () => {}
    });
  }

  saveResult(): void {
    if (!this.newResult.testOrder.id || !this.newResult.result) {
      this.showError('Please select an order and enter the result.');
      return;
    }
    this.api.saveResult(this.newResult).subscribe({
      next: () => {
        this.showSuccess('Result saved successfully!');
        this.newResult = { testOrder: { id: 0, orderNumber: '', patientName: '', test: { name: '' } }, result: '', technicianNotes: '' };
        this.loadAllResults();
        this.loadCompletedResults();
      },
      error: () => this.showError('Failed to save result.')
    });
  }

  markCompleted(id: number): void {
    this.api.markAsCompleted(id).subscribe({
      next: () => {
        this.showSuccess('Result marked as Completed!');
        this.loadAllResults();
        this.loadCompletedResults();
      },
      error: () => this.showError('Failed to update status.')
    });
  }

  showSuccess(msg: string): void {
    this.successMsg = msg;
    this.errorMsg = '';
    setTimeout(() => this.successMsg = '', 3000);
  }

  showError(msg: string): void {
    this.errorMsg = msg;
    this.successMsg = '';
    setTimeout(() => this.errorMsg = '', 4000);
  }
}
