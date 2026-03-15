package com.personalfinance.repository;

import com.personalfinance.entity.RetirementAccount;
import com.personalfinance.enums.RetirementType;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RetirementAccountRepository extends JpaRepository<RetirementAccount, Long> {
    List<RetirementAccount> findByType(RetirementType type);
    List<RetirementAccount> findByHolderName(String holderName);
}
