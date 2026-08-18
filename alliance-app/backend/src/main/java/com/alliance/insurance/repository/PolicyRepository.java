package com.alliance.insurance.repository;

import com.alliance.insurance.entity.Policy;
import com.alliance.insurance.enums.PolicyStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PolicyRepository extends JpaRepository<Policy, Long> {
    List<Policy> findByUserId(Long userId);
    List<Policy> findByUserIdAndStatus(Long userId, PolicyStatus status);
}
