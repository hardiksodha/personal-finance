package com.personalfinance.repository;

import com.personalfinance.entity.Charity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CharityRepository extends JpaRepository<Charity, Long> {
    List<Charity> findByFiscalYear(Integer fiscalYear);
    List<Charity> findByCategory(String category);
}
