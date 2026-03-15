package com.personalfinance.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "mutual_funds")
public class MutualFund {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fundName;

    private String category; // Index, Debt, Flexi Cap, Mid Cap, Momentum, Small Cap, Value, Arbitrage, Large Cap
    private String platform; // Groww, Upstox, etc.
    private String holderName;
    private Double investedAmount = 0.0;
    private Double currentValue = 0.0;
    private Double sipAmount = 0.0; // monthly SIP
    private Double expenseRatio;
    private Double cagr5Y; // 5Y CAGR of the fund
    private Double xirr; // personal XIRR
    private String folio;
    private String notes;
    private boolean active = true;

    public MutualFund() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFundName() { return fundName; }
    public void setFundName(String fundName) { this.fundName = fundName; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }
    public String getHolderName() { return holderName; }
    public void setHolderName(String holderName) { this.holderName = holderName; }
    public Double getInvestedAmount() { return investedAmount; }
    public void setInvestedAmount(Double investedAmount) { this.investedAmount = investedAmount; }
    public Double getCurrentValue() { return currentValue; }
    public void setCurrentValue(Double currentValue) { this.currentValue = currentValue; }
    public Double getSipAmount() { return sipAmount; }
    public void setSipAmount(Double sipAmount) { this.sipAmount = sipAmount; }
    public Double getExpenseRatio() { return expenseRatio; }
    public void setExpenseRatio(Double expenseRatio) { this.expenseRatio = expenseRatio; }
    public Double getCagr5Y() { return cagr5Y; }
    public void setCagr5Y(Double cagr5Y) { this.cagr5Y = cagr5Y; }
    public Double getXirr() { return xirr; }
    public void setXirr(Double xirr) { this.xirr = xirr; }
    public String getFolio() { return folio; }
    public void setFolio(String folio) { this.folio = folio; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
