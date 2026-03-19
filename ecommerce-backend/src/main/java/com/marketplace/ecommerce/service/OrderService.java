package com.marketplace.ecommerce.service;

import com.marketplace.ecommerce.entity.*;
import com.marketplace.ecommerce.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    
    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private CommissionService commissionService;
    
    @Transactional
    public Order createOrder(Order order, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        order.setUser(user);
        
        BigDecimal total = BigDecimal.ZERO;
        for (OrderItem item : order.getItems()) {
            Product product = productRepository.findById(item.getProduct().getId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            
            if (product.getStock() < item.getQuantity()) {
                throw new RuntimeException("Insufficient stock for " + product.getName());
            }
            
            item.setPrice(product.getPrice());
            item.setOrder(order);
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
            
            product.setStock(product.getStock() - item.getQuantity());
            productRepository.save(product);
        }
        
        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);
        
        // Calculate commission
        commissionService.calculateCommission(savedOrder);
        
        return savedOrder;
    }
    
    public List<Order> getUserOrders(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findByUserId(user.getId());
    }
    
    public Order getOrderById(Long id, String email) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (!order.getUser().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }
        
        return order;
    }
}
