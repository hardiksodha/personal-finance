package com.personalfinance.service;

import com.personalfinance.entity.Member;
import com.personalfinance.repository.MemberRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MemberService {
    private final MemberRepository repository;

    public MemberService(MemberRepository repository) {
        this.repository = repository;
    }

    public List<Member> getAll() { return repository.findAll(); }
    public Member getById(Long id) { return repository.findById(id).orElseThrow(); }
    public Member save(Member member) { return repository.save(member); }
    public Member update(Long id, Member member) {
        member.setId(id);
        return repository.save(member);
    }
    public void delete(Long id) { repository.deleteById(id); }
}
