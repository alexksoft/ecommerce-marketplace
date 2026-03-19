package com.marketplace.ecommerce.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "commissions")
@Data
public class Commission {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
    
    @ManyToOne
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;
    
    @Column(nullable = false)
    private BigDecimal orderAmount;
    
    @Column(nullable = false)
    private BigDecimal commissionRate;
    
    @Column(nullable = false)
    private BigDecimal commissionAmount;
    
    @Column(nullable = false)
    private BigDecimal sellerAmount;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
