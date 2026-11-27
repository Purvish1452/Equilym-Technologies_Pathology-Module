import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Test } from '../models/models';

@Component({
  selector: 'app-test-master',
  templateUrl: './test-master.component.html'
})
export class TestMasterComponent implements OnInit {

  tests: Test[] = [];
  searchName = '';
  successMsg = '';
  errorMsg = '';

  newTest: Test = {
    name: '', code: '', sampleType: '', normalRange: '', price: 0
  };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.loadTests();
  }

  loadTests(): void {
    this.api.getAllTests().subscribe({
      next: (data) => this.tests = data,
      error: () => this.showError('Failed to load tests.')
    });
  }

  addTest(): void {
    if (!this.newTest.name || !this.newTest.code) {
      this.showError('Test Name and Code are required.');
      return;
    }
    this.api.addTest(this.newTest).subscribe({
      next: () => {
        this.showSuccess('Test added successfully!');
        this.newTest = { name: '', code: '', sampleType: '', normalRange: '', price: 0 };
        this.loadTests();
      },
      error: () => this.showError('Failed to add test. Code may already exist.')
    });
  }

  searchTests(): void {
    if (!this.searchName.trim()) {
      this.loadTests();
      return;
    }
    this.api.searchTests(this.searchName).subscribe({
      next: (data) => this.tests = data,
      error: () => this.showError('Search failed.')
    });
  }

  clearSearch(): void {
    this.searchName = '';
    this.loadTests();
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
