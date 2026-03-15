package com.personalfinance.controller;

import com.personalfinance.entity.MutualFund;
import com.personalfinance.service.MutualFundService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mutual-funds")
public class MutualFundController {
    private final MutualFundService service;

    public MutualFundController(MutualFundService service) {
        this.service = service;
    }

    @GetMapping
    public List<MutualFund> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public MutualFund getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public MutualFund create(@RequestBody MutualFund fund) { return service.save(fund); }

    @PutMapping("/{id}")
    public MutualFund update(@PathVariable Long id, @RequestBody MutualFund fund) { return service.update(id, fund); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
