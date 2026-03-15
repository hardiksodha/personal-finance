package com.personalfinance.controller;

import com.personalfinance.entity.RetirementAccount;
import com.personalfinance.service.RetirementService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/retirement")
public class RetirementController {
    private final RetirementService service;

    public RetirementController(RetirementService service) {
        this.service = service;
    }

    @GetMapping
    public List<RetirementAccount> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public RetirementAccount getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public RetirementAccount create(@RequestBody RetirementAccount account) { return service.save(account); }

    @PutMapping("/{id}")
    public RetirementAccount update(@PathVariable Long id, @RequestBody RetirementAccount account) { return service.update(id, account); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
