package com.personalfinance.controller;

import com.personalfinance.entity.InsurancePolicy;
import com.personalfinance.service.InsuranceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/insurance")
public class InsuranceController {
    private final InsuranceService service;

    public InsuranceController(InsuranceService service) {
        this.service = service;
    }

    @GetMapping
    public List<InsurancePolicy> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public InsurancePolicy getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public InsurancePolicy create(@RequestBody InsurancePolicy policy) { return service.save(policy); }

    @PutMapping("/{id}")
    public InsurancePolicy update(@PathVariable Long id, @RequestBody InsurancePolicy policy) { return service.update(id, policy); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
