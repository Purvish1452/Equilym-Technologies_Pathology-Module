package com.pathology.service;

import com.pathology.entity.Test;
import com.pathology.repository.TestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TestService {

    @Autowired
    private TestRepository testRepository;

    // Add a new test
    public Test addTest(Test test) {
        return testRepository.save(test);
    }

    // Get all tests
    public List<Test> getAllTests() {
        return testRepository.findAll();
    }

    // Search tests by name
    public List<Test> searchByName(String name) {
        return testRepository.findByNameContainingIgnoreCase(name);
    }

    // Get test by id
    public Test getTestById(Long id) {
        return testRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Test not found with id: " + id));
    }
}
