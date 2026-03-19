package com.marketplace.ecommerce.controller;

import com.marketplace.ecommerce.entity.Product;
import com.marketplace.ecommerce.entity.Seller;
import com.marketplace.ecommerce.service.AdminService;
import com.marketplace.ecommerce.service.CommissionService;
import com.marketplace.ecommerce.service.SellerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {
    
    @Autowired
    private AdminService adminService;
    
    @Autowired
    private SellerService sellerService;
    
    @Autowired
    private CommissionService commissionService;
    
    // Seller Management
    @GetMapping("/sellers/pending")
    public ResponseEntity<List<Seller>> getPendingSellers() {
        return ResponseEntity.ok(sellerService.getPendingApplications());
    }
    
    @PutMapping("/sellers/{id}/approve")
    public ResponseEntity<Seller> approveSeller(@PathVariable Long id) {
        return ResponseEntity.ok(sellerService.approveSeller(id));
    }
    
    @PutMapping("/sellers/{id}/reject")
    public ResponseEntity<Seller> rejectSeller(@PathVariable Long id, @RequestParam String reason) {
        return ResponseEntity.ok(sellerService.rejectSeller(id, reason));
    }
    
    // Product Management
    @GetMapping("/products/pending")
    public ResponseEntity<List<Product>> getPendingProducts() {
        return ResponseEntity.ok(adminService.getPendingProducts());
    }
    
    @PutMapping("/products/{id}/approve")
    public ResponseEntity<Product> approveProduct(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.approveProduct(id));
    }
    
    @PutMapping("/products/{id}/reject")
    public ResponseEntity<Product> rejectProduct(@PathVariable Long id) {
        return ResponseEntity.ok(adminService.rejectProduct(id));
    }
    
    @GetMapping("/products/all")
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(adminService.getAllProducts());
    }
    
    // Revenue
    @GetMapping("/revenue/total")
    public ResponseEntity<BigDecimal> getTotalRevenue() {
        return ResponseEntity.ok(commissionService.getTotalMarketplaceCommission());
    }
}
