package com.marketplace.ecommerce.controller;

import com.marketplace.ecommerce.entity.Product;
import com.marketplace.ecommerce.service.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    
    @Autowired
    private ProductService productService;
    
    @GetMapping("/public")
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllApprovedProducts());
    }
    
    @GetMapping("/public/{id}")
    public ResponseEntity<Product> getProduct(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }
    
    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product, Authentication auth) {
        return ResponseEntity.ok(productService.createProduct(product, auth.getName()));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product product, Authentication auth) {
        return ResponseEntity.ok(productService.updateProduct(id, product, auth.getName()));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id, Authentication auth) {
        productService.deleteProduct(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/seller/my-products")
    public ResponseEntity<List<Product>> getMyProducts(Authentication auth) {
        return ResponseEntity.ok(productService.getSellerProducts(auth.getName()));
    }
}
