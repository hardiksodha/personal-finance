package com.personalfinance.service;

import com.personalfinance.entity.GoldInvestment;
import com.personalfinance.repository.GoldInvestmentRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GoldService {
    private final GoldInvestmentRepository repository;

    public GoldService(GoldInvestmentRepository repository) {
        this.repository = repository;
    }

    public List<GoldInvestment> getAll() { return repository.findAll(); }
    public GoldInvestment getById(Long id) { return repository.findById(id).orElseThrow(); }
    public GoldInvestment save(GoldInvestment investment) { return repository.save(investment); }
    public GoldInvestment update(Long id, GoldInvestment investment) {
        investment.setId(id);
        return repository.save(investment);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalValue() {
        return repository.findAll().stream().mapToDouble(g -> g.getCurrentValue() != null ? g.getCurrentValue() : 0).sum();
    }
}
