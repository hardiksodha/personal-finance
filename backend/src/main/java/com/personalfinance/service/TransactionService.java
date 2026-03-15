package com.personalfinance.service;

import com.personalfinance.entity.Transaction;
import com.personalfinance.enums.TransactionType;
import com.personalfinance.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class TransactionService {
    private final TransactionRepository repository;

    public TransactionService(TransactionRepository repository) {
        this.repository = repository;
    }

    public List<Transaction> getAll() { return repository.findAll(); }
    public Transaction getById(Long id) { return repository.findById(id).orElseThrow(); }

    public Transaction save(Transaction t) {
        if (t.getTransactionDate() != null) {
            t.setMonth(t.getTransactionDate().getMonthValue());
            t.setYear(t.getTransactionDate().getYear());
        }
        return repository.save(t);
    }

    public Transaction update(Long id, Transaction t) {
        t.setId(id);
        if (t.getTransactionDate() != null) {
            t.setMonth(t.getTransactionDate().getMonthValue());
            t.setYear(t.getTransactionDate().getYear());
        }
        return repository.save(t);
    }

    public void delete(Long id) { repository.deleteById(id); }

    public List<Transaction> getByMonthYear(int month, int year) {
        return repository.findByMonthAndYear(month, year);
    }

    public List<Transaction> getByYear(int year) {
        return repository.findByYear(year);
    }

    public double getMonthlyTotal(TransactionType type, int month, int year) {
        return repository.findByTypeAndMonthAndYear(type, month, year)
                .stream().mapToDouble(t -> t.getAmount() != null ? t.getAmount() : 0).sum();
    }

    public Map<String, Double> getCategoryTotals(TransactionType type, int year) {
        List<Object[]> results = repository.sumByCategory(type, year);
        return results.stream().collect(Collectors.toMap(
                r -> (String) r[0],
                r -> ((Number) r[1]).doubleValue()
        ));
    }

    public Map<Integer, Double> getMonthlyTotals(TransactionType type, int year) {
        List<Object[]> results = repository.sumByMonth(type, year);
        return results.stream().collect(Collectors.toMap(
                r -> ((Number) r[0]).intValue(),
                r -> ((Number) r[1]).doubleValue()
        ));
    }
}
