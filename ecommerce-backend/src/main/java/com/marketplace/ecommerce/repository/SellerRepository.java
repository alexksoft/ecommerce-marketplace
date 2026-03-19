package com.marketplace.ecommerce.repository;

import com.marketplace.ecommerce.entity.Seller;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SellerRepository extends JpaRepository<Seller, Long> {
    Optional<Seller> findByUserId(Long userId);
    List<Seller> findByStatus(String status);
}
