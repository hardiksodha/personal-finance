package com.personalfinance.controller;

import com.personalfinance.entity.Transaction;
import com.personalfinance.enums.TransactionType;
import com.personalfinance.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {
    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @GetMapping
    public List<Transaction> getAll(
            @RequestParam(required = false) Integer month,
            @RequestParam(required = false) Integer year,
            @RequestParam(required = false) String type) {
        if (month != null && year != null) return service.getByMonthYear(month, year);
        if (year != null) return service.getByYear(year);
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Transaction getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Transaction create(@RequestBody Transaction t) { return service.save(t); }

    @PutMapping("/{id}")
    public Transaction update(@PathVariable Long id, @RequestBody Transaction t) { return service.update(id, t); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/summary/category")
    public Map<String, Double> getCategoryTotals(
            @RequestParam String type,
            @RequestParam int year) {
        return service.getCategoryTotals(TransactionType.valueOf(type), year);
    }

    @GetMapping("/summary/monthly")
    public Map<Integer, Double> getMonthlyTotals(
            @RequestParam String type,
            @RequestParam int year) {
        return service.getMonthlyTotals(TransactionType.valueOf(type), year);
    }
}
