package com.alliance.insurance.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CoverageOverviewDTO {
    private int totalActivePolicies;
    private BigDecimal totalMonthlyPremium;
    private List<PolicyDTO> policies;
}
