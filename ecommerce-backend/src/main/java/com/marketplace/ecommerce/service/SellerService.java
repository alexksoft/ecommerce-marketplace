package com.marketplace.ecommerce.service;

import com.marketplace.ecommerce.dto.SellerApplicationRequest;
import com.marketplace.ecommerce.entity.Seller;
import com.marketplace.ecommerce.entity.User;
import com.marketplace.ecommerce.repository.SellerRepository;
import com.marketplace.ecommerce.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class SellerService {
    
    @Autowired
    private SellerRepository sellerRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public Seller applyAsSeller(SellerApplicationRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (sellerRepository.findByUserId(user.getId()).isPresent()) {
            throw new RuntimeException("Seller application already exists");
        }
        
        Seller seller = new Seller();
        seller.setUser(user);
        seller.setBusinessName(request.getBusinessName());
        seller.setBusinessAddress(request.getBusinessAddress());
        seller.setTaxId(request.getTaxId());
        seller.setBankAccount(request.getBankAccount());
        seller.setStatus("PENDING");
        
        return sellerRepository.save(seller);
    }
    
    @Transactional
    public Seller approveSeller(Long sellerId) {
        Seller seller = sellerRepository.findById(sellerId)
                .orElseThrow(() -> new RuntimeException("Seller not found"));
        
        seller.setStatus("APPROVED");
        seller.setApprovedAt(LocalDateTime.now());
        
        User user = seller.getUser();
        user.setRole("SELLER");
        userRepository.save(user);
        
        return sellerRepository.save(seller);
    }
    
    @Transactional
    public Seller rejectSeller(Long sellerId, String reason) {
        Seller seller = sellerRepository.findById(sellerId)
                .orElseThrow(() -> new RuntimeException("Seller not found"));
        
        seller.setStatus("REJECTED");
        seller.setRejectionReason(reason);
        
        return sellerRepository.save(seller);
    }
    
    public List<Seller> getPendingApplications() {
        return sellerRepository.findByStatus("PENDING");
    }
    
    public Seller getSellerByUserId(Long userId) {
        return sellerRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Seller not found"));
    }
}
