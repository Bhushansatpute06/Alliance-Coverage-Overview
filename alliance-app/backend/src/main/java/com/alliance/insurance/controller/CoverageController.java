package com.alliance.insurance.controller;

import com.alliance.insurance.dto.CoverageOverviewDTO;
import com.alliance.insurance.dto.PolicyDTO;
import com.alliance.insurance.service.CoverageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coverage")
@RequiredArgsConstructor
public class CoverageController {

    private final CoverageService coverageService;

    @GetMapping("/overview/{userId}")
    public ResponseEntity<CoverageOverviewDTO> getOverview(@PathVariable Long userId) {
        return ResponseEntity.ok(coverageService.getOverview(userId));
    }

    @GetMapping("/policies/{userId}")
    public ResponseEntity<List<PolicyDTO>> getPolicies(@PathVariable Long userId) {
        return ResponseEntity.ok(coverageService.getPolicies(userId));
    }

    @GetMapping("/policies/detail/{policyId}")
    public ResponseEntity<PolicyDTO> getPolicyDetail(@PathVariable Long policyId) {
        return ResponseEntity.ok(coverageService.getPolicyDetail(policyId));
    }
}
