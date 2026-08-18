package com.alliance.insurance.service;

import com.alliance.insurance.dto.CoverageItemDTO;
import com.alliance.insurance.dto.CoverageOverviewDTO;
import com.alliance.insurance.dto.PolicyDTO;
import com.alliance.insurance.entity.Policy;
import com.alliance.insurance.enums.PolicyStatus;
import com.alliance.insurance.exception.ResourceNotFoundException;
import com.alliance.insurance.repository.PolicyRepository;
import com.alliance.insurance.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CoverageService {

    private final PolicyRepository policyRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public CoverageOverviewDTO getOverview(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id " + userId);
        }

        List<Policy> policies = policyRepository.findByUserId(userId);

        List<PolicyDTO> policyDTOs = policies.stream().map(this::toDto).toList();

        int activeCount = (int) policies.stream()
                .filter(p -> p.getStatus() == PolicyStatus.ACTIVE)
                .count();

        BigDecimal totalPremium = policies.stream()
                .filter(p -> p.getStatus() == PolicyStatus.ACTIVE && p.getPremiumAmount() != null)
                .map(Policy::getPremiumAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return CoverageOverviewDTO.builder()
                .totalActivePolicies(activeCount)
                .totalMonthlyPremium(totalPremium)
                .policies(policyDTOs)
                .build();
    }

    @Transactional(readOnly = true)
    public List<PolicyDTO> getPolicies(Long userId) {
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found with id " + userId);
        }
        return policyRepository.findByUserId(userId).stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public PolicyDTO getPolicyDetail(Long policyId) {
        Policy policy = policyRepository.findById(policyId)
                .orElseThrow(() -> new ResourceNotFoundException("Policy not found with id " + policyId));
        return toDto(policy);
    }

    private PolicyDTO toDto(Policy policy) {
        List<CoverageItemDTO> items = policy.getCoverageItems().stream()
                .map(ci -> new CoverageItemDTO(ci.getLabel(), ci.getValue()))
                .toList();

        return PolicyDTO.builder()
                .id(policy.getId())
                .policyNumber(policy.getPolicyNumber())
                .type(policy.getType())
                .status(policy.getStatus())
                .title(policy.getTitle())
                .provider(policy.getProvider())
                .premiumAmount(policy.getPremiumAmount())
                .renewalDate(policy.getRenewalDate())
                .coverageItems(items)
                .build();
    }
}
