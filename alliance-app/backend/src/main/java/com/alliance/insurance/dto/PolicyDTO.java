package com.alliance.insurance.dto;

import com.alliance.insurance.enums.PolicyStatus;
import com.alliance.insurance.enums.PolicyType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PolicyDTO {
    private Long id;
    private String policyNumber;
    private PolicyType type;
    private PolicyStatus status;
    private String title;
    private String provider;
    private BigDecimal premiumAmount;
    private LocalDate renewalDate;
    private List<CoverageItemDTO> coverageItems;
}
