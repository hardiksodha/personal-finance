package com.personalfinance.service;

import com.personalfinance.entity.RetirementAccount;
import com.personalfinance.repository.RetirementAccountRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RetirementService {
    private final RetirementAccountRepository repository;

    public RetirementService(RetirementAccountRepository repository) {
        this.repository = repository;
    }

    public List<RetirementAccount> getAll() { return repository.findAll(); }
    public RetirementAccount getById(Long id) { return repository.findById(id).orElseThrow(); }
    public RetirementAccount save(RetirementAccount account) { return repository.save(account); }
    public RetirementAccount update(Long id, RetirementAccount account) {
        account.setId(id);
        return repository.save(account);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalValue() {
        return repository.findAll().stream().mapToDouble(a -> a.getCurrentValue() != null ? a.getCurrentValue() : 0).sum();
    }
}
