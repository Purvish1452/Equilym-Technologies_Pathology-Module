package com.pathology.service;

import com.pathology.entity.Test;
import com.pathology.entity.TestOrder;
import com.pathology.repository.TestOrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Random;

@Service
public class TestOrderService {

    @Autowired
    private TestOrderRepository testOrderRepository;

    @Autowired
    private TestService testService;

    // Create a new order
    public TestOrder createOrder(TestOrder order) {
        // Auto-generate order number: PATH-YYYYMMDD-XXXX
        String dateStr = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        int randomNum = new Random().nextInt(9000) + 1000;
        order.setOrderNumber("PATH-" + dateStr + "-" + randomNum);

        // Set today's date if not provided
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDate.now());
        }

        // Load the full Test entity from DB
        if (order.getTest() != null && order.getTest().getId() != null) {
            Test test = testService.getTestById(order.getTest().getId());
            order.setTest(test);
        }

        return testOrderRepository.save(order);
    }

    // Get today's orders
    public List<TestOrder> getTodayOrders() {
        return testOrderRepository.findByOrderDate(LocalDate.now());
    }

    // Get all orders
    public List<TestOrder> getAllOrders() {
        return testOrderRepository.findAll();
    }

    // Get order by id
    public TestOrder getOrderById(Long id) {
        return testOrderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + id));
    }
}
