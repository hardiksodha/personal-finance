package com.personalfinance.repository;

import com.personalfinance.entity.GoldInvestment;
import com.personalfinance.enums.GoldType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GoldInvestmentRepository extends JpaRepository<GoldInvestment, Long> {
    List<GoldInvestment> findByType(GoldType type);
}
