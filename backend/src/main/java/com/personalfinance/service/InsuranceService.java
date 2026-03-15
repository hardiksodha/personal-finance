package com.personalfinance.service;

import com.personalfinance.entity.InsurancePolicy;
import com.personalfinance.repository.InsurancePolicyRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InsuranceService {
    private final InsurancePolicyRepository repository;

    public InsuranceService(InsurancePolicyRepository repository) {
        this.repository = repository;
    }

    public List<InsurancePolicy> getAll() { return repository.findAll(); }
    public InsurancePolicy getById(Long id) { return repository.findById(id).orElseThrow(); }
    public InsurancePolicy save(InsurancePolicy policy) { return repository.save(policy); }
    public InsurancePolicy update(Long id, InsurancePolicy policy) {
        policy.setId(id);
        return repository.save(policy);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalCoverage() {
        return repository.findByActive(true).stream().mapToDouble(p -> p.getSumAssured() != null ? p.getSumAssured() : 0).sum();
    }
    public double getTotalAnnualPremium() {
        return repository.findByActive(true).stream().mapToDouble(p -> {
            if (p.getPremium() == null || p.getPremiumFrequency() == null) return 0;
            return switch (p.getPremiumFrequency()) {
                case MONTHLY -> p.getPremium() * 12;
                case QUARTERLY -> p.getPremium() * 4;
                case SEMI_ANNUAL -> p.getPremium() * 2;
                case ANNUAL -> p.getPremium();
                case SINGLE -> 0;
            };
        }).sum();
    }
}
