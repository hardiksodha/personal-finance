package com.personalfinance.repository;

import com.personalfinance.entity.FixedDeposit;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface FixedDepositRepository extends JpaRepository<FixedDeposit, Long> {
    List<FixedDeposit> findByActive(boolean active);
    List<FixedDeposit> findByMaturityDateBefore(LocalDate date);
    List<FixedDeposit> findByMaturityDateBetween(LocalDate start, LocalDate end);
}
