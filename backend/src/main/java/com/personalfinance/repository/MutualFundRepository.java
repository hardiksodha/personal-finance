package com.personalfinance.repository;

import com.personalfinance.entity.MutualFund;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MutualFundRepository extends JpaRepository<MutualFund, Long> {
    List<MutualFund> findByActive(boolean active);
    List<MutualFund> findByCategory(String category);
    List<MutualFund> findByHolderName(String holderName);
}
