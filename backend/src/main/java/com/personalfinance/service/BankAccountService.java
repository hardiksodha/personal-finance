package com.personalfinance.service;

import com.personalfinance.entity.BankAccount;
import com.personalfinance.repository.BankAccountRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BankAccountService {
    private final BankAccountRepository repository;

    public BankAccountService(BankAccountRepository repository) {
        this.repository = repository;
    }

    public List<BankAccount> getAll() { return repository.findAll(); }
    public BankAccount getById(Long id) { return repository.findById(id).orElseThrow(); }
    public BankAccount save(BankAccount account) { return repository.save(account); }
    public BankAccount update(Long id, BankAccount account) {
        account.setId(id);
        return repository.save(account);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalBalance() {
        return repository.findAll().stream().mapToDouble(a -> a.getBalance() != null ? a.getBalance() : 0).sum();
    }
}
