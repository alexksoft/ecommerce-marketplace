package com.marketplace.ecommerce.service;

import com.marketplace.ecommerce.entity.Product;
import com.marketplace.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class AdminService {
    
    @Autowired
    private ProductRepository productRepository;
    
    public List<Product> getPendingProducts() {
        return productRepository.findByStatus("PENDING");
    }
    
    @Transactional
    public Product approveProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        product.setStatus("APPROVED");
        return productRepository.save(product);
    }
    
    @Transactional
    public Product rejectProduct(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        
        product.setStatus("REJECTED");
        return productRepository.save(product);
    }
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
}
