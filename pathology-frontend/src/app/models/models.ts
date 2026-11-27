// Test model
export interface Test {
  id?: number;
  name: string;
  code: string;
  sampleType: string;
  normalRange: string;
  price: number;
}

// TestOrder model
export interface TestOrder {
  id?: number;
  orderNumber?: string;
  patientName: string;
  phone: string;
  orderDate: string;
  test: { id: number; name?: string; code?: string; price?: number; sampleType?: string; normalRange?: string };
}

// TestResult model
export interface TestResult {
  id?: number;
  testOrder: {
    id: number;
    orderNumber: string;
    patientName: string;
    test: { id?: number; name: string; code?: string; price?: number };
  };
  result: string;
  technicianNotes: string;
  status?: string;
  createdAt?: string;
}
