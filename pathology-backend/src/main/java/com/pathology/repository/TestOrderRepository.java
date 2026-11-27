package com.pathology.repository;

import com.pathology.entity.TestOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TestOrderRepository extends JpaRepository<TestOrder, Long> {

    // Get orders for a specific date (today's orders)
    List<TestOrder> findByOrderDate(LocalDate date);
}
