package com.pathology.repository;

import com.pathology.entity.TestResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TestResultRepository extends JpaRepository<TestResult, Long> {

    // Get all completed results
    List<TestResult> findByStatus(String status);

    // Check if a result already exists for an order
    Optional<TestResult> findByTestOrderId(Long orderId);
}
