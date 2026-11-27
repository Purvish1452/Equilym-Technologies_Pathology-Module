package com.pathology.service;

import com.pathology.entity.TestOrder;
import com.pathology.entity.TestResult;
import com.pathology.repository.TestResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestResultService {

    @Autowired
    private TestResultRepository testResultRepository;

    @Autowired
    private TestOrderService testOrderService;

    // Save a new result
    public TestResult saveResult(TestResult testResult) {
        // Load the full TestOrder from DB
        if (testResult.getTestOrder() != null && testResult.getTestOrder().getId() != null) {
            TestOrder order = testOrderService.getOrderById(testResult.getTestOrder().getId());
            testResult.setTestOrder(order);
        }
        testResult.setStatus("PENDING");
        return testResultRepository.save(testResult);
    }

    // Mark result as completed
    public TestResult markAsCompleted(Long id) {
        TestResult result = testResultRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Result not found with id: " + id));
        result.setStatus("COMPLETED");
        return testResultRepository.save(result);
    }

    // Get all completed results
    public List<TestResult> getCompletedResults() {
        return testResultRepository.findByStatus("COMPLETED");
    }

    // Get all results
    public List<TestResult> getAllResults() {
        return testResultRepository.findAll();
    }
}
