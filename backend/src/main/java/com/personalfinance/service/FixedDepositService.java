package com.personalfinance.service;

import com.personalfinance.entity.FixedDeposit;
import com.personalfinance.repository.FixedDepositRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class FixedDepositService {
    private final FixedDepositRepository repository;

    public FixedDepositService(FixedDepositRepository repository) {
        this.repository = repository;
    }

    public List<FixedDeposit> getAll() { return repository.findAll(); }
    public FixedDeposit getById(Long id) { return repository.findById(id).orElseThrow(); }
    public FixedDeposit save(FixedDeposit fd) { return repository.save(fd); }
    public FixedDeposit update(Long id, FixedDeposit fd) {
        fd.setId(id);
        return repository.save(fd);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public double getTotalValue() {
        return repository.findByActive(true).stream().mapToDouble(fd -> fd.getPresentValue() != null ? fd.getPresentValue() : fd.getFdAmount()).sum();
    }
    public List<FixedDeposit> getMaturing(int months) {
        LocalDate now = LocalDate.now();
        return repository.findByMaturityDateBetween(now, now.plusMonths(months));
    }
}
