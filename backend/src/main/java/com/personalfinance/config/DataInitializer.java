package com.personalfinance.config;

import com.personalfinance.entity.User;
import com.personalfinance.enums.Role;
import com.personalfinance.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByUsername("admin")) {
                User admin = new User("admin", passwordEncoder.encode("admin"), "Administrator", Role.ADMIN);
                userRepository.save(admin);
            }
        };
    }
}
