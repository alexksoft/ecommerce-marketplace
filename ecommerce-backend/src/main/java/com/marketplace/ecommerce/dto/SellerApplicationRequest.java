package com.marketplace.ecommerce.dto;

import lombok.Data;

@Data
public class SellerApplicationRequest {
    private String businessName;
    private String businessAddress;
    private String taxId;
    private String bankAccount;
}
