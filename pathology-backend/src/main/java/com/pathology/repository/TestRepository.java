package com.pathology.repository;

import com.pathology.entity.Test;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TestRepository extends JpaRepository<Test, Long> {

    // Search tests by name (case-insensitive, partial match)
    List<Test> findByNameContainingIgnoreCase(String name);
}
