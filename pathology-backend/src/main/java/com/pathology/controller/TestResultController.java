package com.pathology.controller;

import com.pathology.entity.TestResult;
import com.pathology.service.TestResultService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:4200")
public class TestResultController {

    @Autowired
    private TestResultService testResultService;

    // POST /api/results – Save a result
    @PostMapping
    public ResponseEntity<TestResult> saveResult(@RequestBody TestResult testResult) {
        TestResult saved = testResultService.saveResult(testResult);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // PUT /api/results/{id}/complete – Mark as completed
    @PutMapping("/{id}/complete")
    public ResponseEntity<TestResult> markAsCompleted(@PathVariable Long id) {
        TestResult updated = testResultService.markAsCompleted(id);
        return ResponseEntity.ok(updated);
    }

    // GET /api/results/completed – Get all completed results
    @GetMapping("/completed")
    public ResponseEntity<List<TestResult>> getCompletedResults() {
        return ResponseEntity.ok(testResultService.getCompletedResults());
    }

    // GET /api/results – Get all results
    @GetMapping
    public ResponseEntity<List<TestResult>> getAllResults() {
        return ResponseEntity.ok(testResultService.getAllResults());
    }
}
