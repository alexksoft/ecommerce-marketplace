package com.marketplace.ecommerce.controller;

import com.marketplace.ecommerce.dto.SellerApplicationRequest;
import com.marketplace.ecommerce.entity.Seller;
import com.marketplace.ecommerce.service.CommissionService;
import com.marketplace.ecommerce.service.SellerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;

@RestController
@RequestMapping("/api/seller")
public class SellerController {
    
    @Autowired
    private SellerService sellerService;
    
    @Autowired
    private CommissionService commissionService;
    
    @PostMapping("/apply")
    public ResponseEntity<Seller> applyAsSeller(@RequestBody SellerApplicationRequest request, Authentication auth) {
        return ResponseEntity.ok(sellerService.applyAsSeller(request, auth.getName()));
    }
    
    @GetMapping("/revenue")
    public ResponseEntity<BigDecimal> getRevenue(Authentication auth) {
        // Get seller ID from authenticated user
        return ResponseEntity.ok(BigDecimal.ZERO); // Placeholder
    }
}
