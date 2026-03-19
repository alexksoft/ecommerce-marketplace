package com.marketplace.ecommerce.service;

import com.marketplace.ecommerce.entity.Product;
import com.marketplace.ecommerce.entity.User;
import com.marketplace.ecommerce.repository.ProductRepository;
import com.marketplace.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {
    
    @Autowired
    private ProductRepository productRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<Product> getAllApprovedProducts() {
        return productRepository.findByStatus("APPROVED");
    }
    
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
    
    public Product createProduct(Product product, String email) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        product.setSeller(seller);
        product.setStatus("PENDING");
        return productRepository.save(product);
    }
    
    public Product updateProduct(Long id, Product productDetails, String email) {
        Product product = getProductById(id);
        
        if (!product.getSeller().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setStock(productDetails.getStock());
        product.setCategory(productDetails.getCategory());
        product.setImageUrl(productDetails.getImageUrl());
        
        return productRepository.save(product);
    }
    
    public void deleteProduct(Long id, String email) {
        Product product = getProductById(id);
        
        if (!product.getSeller().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }
        
        productRepository.delete(product);
    }
    
    public List<Product> getSellerProducts(String email) {
        User seller = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return productRepository.findBySellerId(seller.getId());
    }
}
