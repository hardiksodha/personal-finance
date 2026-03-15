package com.personalfinance.controller;

import com.personalfinance.entity.Charity;
import com.personalfinance.service.CharityService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/charity")
public class CharityController {
    private final CharityService service;

    public CharityController(CharityService service) {
        this.service = service;
    }

    @GetMapping
    public List<Charity> getAll(@RequestParam(required = false) Integer fiscalYear) {
        if (fiscalYear != null) return service.getByFiscalYear(fiscalYear);
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Charity getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Charity create(@RequestBody Charity charity) { return service.save(charity); }

    @PutMapping("/{id}")
    public Charity update(@PathVariable Long id, @RequestBody Charity charity) { return service.update(id, charity); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
