package com.personalfinance.controller;

import com.personalfinance.entity.GoldInvestment;
import com.personalfinance.service.GoldService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/gold")
public class GoldController {
    private final GoldService service;

    public GoldController(GoldService service) {
        this.service = service;
    }

    @GetMapping
    public List<GoldInvestment> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public GoldInvestment getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public GoldInvestment create(@RequestBody GoldInvestment investment) { return service.save(investment); }

    @PutMapping("/{id}")
    public GoldInvestment update(@PathVariable Long id, @RequestBody GoldInvestment investment) { return service.update(id, investment); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
