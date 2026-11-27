import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { TestOrder, Test } from '../models/models';

@Component({
  selector: 'app-test-order',
  templateUrl: './test-order.component.html'
})
export class TestOrderComponent implements OnInit {

  orders: TestOrder[] = [];
  tests: Test[] = [];
  successMsg = '';
  errorMsg = '';

  newOrder: TestOrder = {
    patientName: '',
    phone: '',
    orderDate: new Date().toISOString().split('T')[0],
    test: { id: 0 }
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadTests();
    this.loadTodayOrders();
  }

  loadTests(): void {
    this.api.getAllTests().subscribe({
      next: (data) => this.tests = data,
      error: () => this.showError('Could not load tests.')
    });
  }

  loadTodayOrders(): void {
    this.api.getTodayOrders().subscribe({
      next: (data) => this.orders = data,
      error: () => this.showError('Could not load today\'s orders.')
    });
  }

  createOrder(): void {
    if (!this.newOrder.patientName || !this.newOrder.test.id) {
      this.showError('Patient name and test selection are required.');
      return;
    }
    this.api.createOrder(this.newOrder).subscribe({
      next: () => {
        this.showSuccess('Order created successfully!');
        this.newOrder = {
          patientName: '',
          phone: '',
          orderDate: new Date().toISOString().split('T')[0],
          test: { id: 0 }
        };
        this.loadTodayOrders();
      },
      error: () => this.showError('Failed to create order.')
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
