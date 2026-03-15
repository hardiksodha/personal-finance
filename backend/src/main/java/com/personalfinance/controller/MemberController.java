package com.personalfinance.controller;

import com.personalfinance.entity.Member;
import com.personalfinance.service.MemberService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/members")
public class MemberController {
    private final MemberService service;

    public MemberController(MemberService service) {
        this.service = service;
    }

    @GetMapping
    public List<Member> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Member getById(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Member create(@RequestBody Member member) { return service.save(member); }

    @PutMapping("/{id}")
    public Member update(@PathVariable Long id, @RequestBody Member member) { return service.update(id, member); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
