package com.personalfinance.repository;

import com.personalfinance.entity.Transaction;
import com.personalfinance.enums.TransactionType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByType(TransactionType type);
    List<Transaction> findByMonthAndYear(Integer month, Integer year);
    List<Transaction> findByYear(Integer year);
    List<Transaction> findByTypeAndYear(TransactionType type, Integer year);
    List<Transaction> findByTypeAndMonthAndYear(TransactionType type, Integer month, Integer year);
    List<Transaction> findByTransactionDateBetween(LocalDate start, LocalDate end);

    @Query("SELECT t.category, SUM(t.amount) FROM Transaction t WHERE t.type = :type AND t.year = :year GROUP BY t.category")
    List<Object[]> sumByCategory(@Param("type") TransactionType type, @Param("year") Integer year);

    @Query("SELECT t.month, SUM(t.amount) FROM Transaction t WHERE t.type = :type AND t.year = :year GROUP BY t.month ORDER BY t.month")
    List<Object[]> sumByMonth(@Param("type") TransactionType type, @Param("year") Integer year);
}
