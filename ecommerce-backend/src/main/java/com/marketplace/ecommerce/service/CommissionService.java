package com.marketplace.ecommerce.service;

import com.marketplace.ecommerce.entity.*;
import com.marketplace.ecommerce.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class CommissionService {
    
    @Autowired
    private CommissionRepository commissionRepository;
    
    private final BigDecimal COMMISSION_RATE = new BigDecimal("0.10"); // 10%
    
    @Transactional
    public void calculateCommission(Order order) {
        Map<Long, BigDecimal> sellerTotals = new HashMap<>();
        
        for (OrderItem item : order.getItems()) {
            Long sellerId = item.getProduct().getSeller().getId();
            BigDecimal itemTotal = item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
            sellerTotals.merge(sellerId, itemTotal, BigDecimal::add);
        }
        
        for (Map.Entry<Long, BigDecimal> entry : sellerTotals.entrySet()) {
            Commission commission = new Commission();
            commission.setOrder(order);
            commission.setSeller(order.getItems().get(0).getProduct().getSeller());
            commission.setOrderAmount(entry.getValue());
            commission.setCommissionRate(COMMISSION_RATE);
            commission.setCommissionAmount(entry.getValue().multiply(COMMISSION_RATE));
            commission.setSellerAmount(entry.getValue().subtract(commission.getCommissionAmount()));
            
            commissionRepository.save(commission);
        }
    }
    
    public BigDecimal getSellerRevenue(Long sellerId) {
        BigDecimal revenue = commissionRepository.getSellerRevenue(sellerId);
        return revenue != null ? revenue : BigDecimal.ZERO;
    }
    
    public BigDecimal getTotalMarketplaceCommission() {
        BigDecimal total = commissionRepository.getTotalCommission();
        return total != null ? total : BigDecimal.ZERO;
    }
}
