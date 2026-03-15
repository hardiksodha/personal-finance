package com.personalfinance.service;

import com.personalfinance.entity.MutualFund;
import com.personalfinance.repository.MutualFundRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MutualFundService {
    private final MutualFundRepository repository;

    public MutualFundService(MutualFundRepository repository) {
        this.repository = repository;
    }

    public List<MutualFund> getAll() { return repository.findAll(); }
    public MutualFund getById(Long id) { return repository.findById(id).orElseThrow(); }
    public MutualFund save(MutualFund fund) { return repository.save(fund); }
    public MutualFund update(Long id, MutualFund fund) {
        fund.setId(id);
        return repository.save(fund);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalValue() {
        return repository.findAll().stream().mapToDouble(f -> f.getCurrentValue() != null ? f.getCurrentValue() : 0).sum();
    }
    public double getTotalInvested() {
        return repository.findAll().stream().mapToDouble(f -> f.getInvestedAmount() != null ? f.getInvestedAmount() : 0).sum();
    }
    public double getMonthlySip() {
        return repository.findAll().stream().filter(MutualFund::isActive).mapToDouble(f -> f.getSipAmount() != null ? f.getSipAmount() : 0).sum();
    }
}
