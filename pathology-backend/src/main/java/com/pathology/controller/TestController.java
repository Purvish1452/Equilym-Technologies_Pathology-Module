package com.pathology.controller;

import com.pathology.entity.Test;
import com.pathology.service.TestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tests")
@CrossOrigin(origins = "http://localhost:4200")
public class TestController {

    @Autowired
    private TestService testService;

    // POST /api/tests – Add a new test
    @PostMapping
    public ResponseEntity<Test> addTest(@RequestBody Test test) {
        Test saved = testService.addTest(test);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // GET /api/tests – Get all tests
    @GetMapping
    public ResponseEntity<List<Test>> getAllTests() {
        return ResponseEntity.ok(testService.getAllTests());
    }

    // GET /api/tests/search?name=X – Search by name
    @GetMapping("/search")
    public ResponseEntity<List<Test>> searchTests(@RequestParam String name) {
        return ResponseEntity.ok(testService.searchByName(name));
    }
}
