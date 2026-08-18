package com.alliance.insurance.repository;

import com.alliance.insurance.entity.CoverageItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CoverageItemRepository extends JpaRepository<CoverageItem, Long> {
}
