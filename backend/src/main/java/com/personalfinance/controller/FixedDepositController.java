package com.personalfinance.controller;

import com.personalfinance.entity.FixedDeposit;
import com.personalfinance.service.FixedDepositService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fixed-deposits")
public class FixedDepositController {
    private final FixedDepositService service;

    public FixedDepositController(FixedDepositService service) {
        this.service = service;
    }

    @GetMapping
    public List<FixedDeposit> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public FixedDeposit getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public FixedDeposit create(@RequestBody FixedDeposit fd) { return service.save(fd); }

    @PutMapping("/{id}")
    public FixedDeposit update(@PathVariable Long id, @RequestBody FixedDeposit fd) { return service.update(id, fd); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/maturing/{months}")
    public List<FixedDeposit> getMaturing(@PathVariable int months) { return service.getMaturing(months); }
}
