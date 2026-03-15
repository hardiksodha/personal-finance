package com.personalfinance.entity;

import com.personalfinance.enums.GoldType;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "gold_investments")
public class GoldInvestment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GoldType type;

    @Column(nullable = false)
    private String name; // e.g. SGB Sep 29, Physical Gold Bar

    private String holderName;
    private Double quantity; // units/grams
    private Double purchasePrice; // per unit/gram
    private Double currentPrice; // per unit/gram
    private Double investedAmount = 0.0;
    private Double currentValue = 0.0;
    private LocalDate purchaseDate;
    private LocalDate maturityDate;
    private Double interestRate; // for SGB, 2.5% p.a.
    private String notes;

    public GoldInvestment() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public GoldType getType() { return type; }
    public void setType(GoldType type) { this.type = type; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getHolderName() { return holderName; }
    public void setHolderName(String holderName) { this.holderName = holderName; }
    public Double getQuantity() { return quantity; }
    public void setQuantity(Double quantity) { this.quantity = quantity; }
    public Double getPurchasePrice() { return purchasePrice; }
    public void setPurchasePrice(Double purchasePrice) { this.purchasePrice = purchasePrice; }
    public Double getCurrentPrice() { return currentPrice; }
    public void setCurrentPrice(Double currentPrice) { this.currentPrice = currentPrice; }
    public Double getInvestedAmount() { return investedAmount; }
    public void setInvestedAmount(Double investedAmount) { this.investedAmount = investedAmount; }
    public Double getCurrentValue() { return currentValue; }
    public void setCurrentValue(Double currentValue) { this.currentValue = currentValue; }
    public LocalDate getPurchaseDate() { return purchaseDate; }
    public void setPurchaseDate(LocalDate purchaseDate) { this.purchaseDate = purchaseDate; }
    public LocalDate getMaturityDate() { return maturityDate; }
    public void setMaturityDate(LocalDate maturityDate) { this.maturityDate = maturityDate; }
    public Double getInterestRate() { return interestRate; }
    public void setInterestRate(Double interestRate) { this.interestRate = interestRate; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
