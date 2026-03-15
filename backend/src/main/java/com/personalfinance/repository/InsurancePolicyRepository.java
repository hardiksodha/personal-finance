package com.personalfinance.repository;

import com.personalfinance.entity.InsurancePolicy;
import com.personalfinance.enums.InsuranceType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InsurancePolicyRepository extends JpaRepository<InsurancePolicy, Long> {
    List<InsurancePolicy> findByType(InsuranceType type);
    List<InsurancePolicy> findByActive(boolean active);
}
