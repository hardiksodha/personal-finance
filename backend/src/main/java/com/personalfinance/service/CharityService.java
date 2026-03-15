package com.personalfinance.service;

import com.personalfinance.entity.Charity;
import com.personalfinance.repository.CharityRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CharityService {
    private final CharityRepository repository;

    public CharityService(CharityRepository repository) {
        this.repository = repository;
    }

    public List<Charity> getAll() { return repository.findAll(); }
    public Charity getById(Long id) { return repository.findById(id).orElseThrow(); }
    public Charity save(Charity charity) { return repository.save(charity); }
    public Charity update(Long id, Charity charity) {
        charity.setId(id);
        return repository.save(charity);
    }
    public void delete(Long id) { repository.deleteById(id); }
    public List<Charity> getByFiscalYear(int year) { return repository.findByFiscalYear(year); }
}
