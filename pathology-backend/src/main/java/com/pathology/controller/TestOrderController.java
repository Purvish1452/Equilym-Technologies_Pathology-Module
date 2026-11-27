package com.pathology.controller;

import com.pathology.entity.TestOrder;
import com.pathology.service.TestOrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:4200")
public class TestOrderController {

    @Autowired
    private TestOrderService testOrderService;

    // POST /api/orders – Create a new order
    @PostMapping
    public ResponseEntity<TestOrder> createOrder(@RequestBody TestOrder order) {
        TestOrder saved = testOrderService.createOrder(order);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // GET /api/orders/today – Get today's orders
    @GetMapping("/today")
    public ResponseEntity<List<TestOrder>> getTodayOrders() {
        return ResponseEntity.ok(testOrderService.getTodayOrders());
    }

    // GET /api/orders – Get all orders
    @GetMapping
    public ResponseEntity<List<TestOrder>> getAllOrders() {
        return ResponseEntity.ok(testOrderService.getAllOrders());
    }
}
