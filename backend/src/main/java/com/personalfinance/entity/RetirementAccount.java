package com.personalfinance.entity;

import com.personalfinance.enums.RetirementType;
import jakarta.persistence.*;

@Entity
@Table(name = "retirement_accounts")
public class RetirementAccount {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RetirementType type;

    @Column(nullable = false)
    private String holderName;

    private String institution; // bank/fund house
    private String accountNumber;
    private Double currentValue = 0.0;
    private Double investedAmount = 0.0;
    private Double employerContribution = 0.0;
    private Double annualContribution = 0.0;
    private Double xirr; // annualized return
    private String notes;

    public RetirementAccount() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public RetirementType getType() { return type; }
    public void setType(RetirementType type) { this.type = type; }
    public String getHolderName() { return holderName; }
    public void setHolderName(String holderName) { this.holderName = holderName; }
    public String getInstitution() { return institution; }
    public void setInstitution(String institution) { this.institution = institution; }
    public String getAccountNumber() { return accountNumber; }
    public void setAccountNumber(String accountNumber) { this.accountNumber = accountNumber; }
    public Double getCurrentValue() { return currentValue; }
    public void setCurrentValue(Double currentValue) { this.currentValue = currentValue; }
    public Double getInvestedAmount() { return investedAmount; }
    public void setInvestedAmount(Double investedAmount) { this.investedAmount = investedAmount; }
    public Double getEmployerContribution() { return employerContribution; }
    public void setEmployerContribution(Double employerContribution) { this.employerContribution = employerContribution; }
    public Double getAnnualContribution() { return annualContribution; }
    public void setAnnualContribution(Double annualContribution) { this.annualContribution = annualContribution; }
    public Double getXirr() { return xirr; }
    public void setXirr(Double xirr) { this.xirr = xirr; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
