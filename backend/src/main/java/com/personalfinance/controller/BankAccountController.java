package com.personalfinance.controller;

import com.personalfinance.entity.BankAccount;
import com.personalfinance.service.BankAccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/bank-accounts")
public class BankAccountController {
    private final BankAccountService service;

    public BankAccountController(BankAccountService service) {
        this.service = service;
    }

    @GetMapping
    public List<BankAccount> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public BankAccount getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public BankAccount create(@RequestBody BankAccount account) { return service.save(account); }

    @PutMapping("/{id}")
    public BankAccount update(@PathVariable Long id, @RequestBody BankAccount account) { return service.update(id, account); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
