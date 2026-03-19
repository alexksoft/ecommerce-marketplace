package com.marketplace.ecommerce.repository;

import com.marketplace.ecommerce.entity.Commission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;
import java.util.List;

public interface CommissionRepository extends JpaRepository<Commission, Long> {
    List<Commission> findBySellerId(Long sellerId);
    
    @Query("SELECT SUM(c.commissionAmount) FROM Commission c")
    BigDecimal getTotalCommission();
    
    @Query("SELECT SUM(c.sellerAmount) FROM Commission c WHERE c.seller.id = :sellerId")
    BigDecimal getSellerRevenue(Long sellerId);
}
