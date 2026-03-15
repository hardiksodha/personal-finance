package com.personalfinance.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "charities")
public class Charity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String category; // Old Age, Medical, General

    private String recipientName;
    private String description;
    private Double plannedAmount = 0.0;
    private Double actualAmount = 0.0;
    private LocalDate donationDate;
    private Integer fiscalYear; // e.g. 2025 for FY 2025-26
    private String paymentMode;
    private String notes;

    public Charity() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getRecipientName() { return recipientName; }
    public void setRecipientName(String recipientName) { this.recipientName = recipientName; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Double getPlannedAmount() { return plannedAmount; }
    public void setPlannedAmount(Double plannedAmount) { this.plannedAmount = plannedAmount; }
    public Double getActualAmount() { return actualAmount; }
    public void setActualAmount(Double actualAmount) { this.actualAmount = actualAmount; }
    public LocalDate getDonationDate() { return donationDate; }
    public void setDonationDate(LocalDate donationDate) { this.donationDate = donationDate; }
    public Integer getFiscalYear() { return fiscalYear; }
    public void setFiscalYear(Integer fiscalYear) { this.fiscalYear = fiscalYear; }
    public String getPaymentMode() { return paymentMode; }
    public void setPaymentMode(String paymentMode) { this.paymentMode = paymentMode; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
