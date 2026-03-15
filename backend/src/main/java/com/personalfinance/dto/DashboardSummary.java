package com.personalfinance.dto;

import java.util.Map;

public class DashboardSummary {
    private double totalBankBalance;
    private double totalRetirementValue;
    private double totalMutualFundValue;
    private double totalGoldValue;
    private double totalFdValue;
    private double totalInsuranceCoverage;
    private double netWorth;
    private double monthlyExpenses;
    private double monthlyIncome;
    private Map<String, Double> assetAllocation;
    private Map<String, Double> expenseByCategory;

    public DashboardSummary() {}

    public double getTotalBankBalance() { return totalBankBalance; }
    public void setTotalBankBalance(double totalBankBalance) { this.totalBankBalance = totalBankBalance; }
    public double getTotalRetirementValue() { return totalRetirementValue; }
    public void setTotalRetirementValue(double totalRetirementValue) { this.totalRetirementValue = totalRetirementValue; }
    public double getTotalMutualFundValue() { return totalMutualFundValue; }
    public void setTotalMutualFundValue(double totalMutualFundValue) { this.totalMutualFundValue = totalMutualFundValue; }
    public double getTotalGoldValue() { return totalGoldValue; }
    public void setTotalGoldValue(double totalGoldValue) { this.totalGoldValue = totalGoldValue; }
    public double getTotalFdValue() { return totalFdValue; }
    public void setTotalFdValue(double totalFdValue) { this.totalFdValue = totalFdValue; }
    public double getTotalInsuranceCoverage() { return totalInsuranceCoverage; }
    public void setTotalInsuranceCoverage(double totalInsuranceCoverage) { this.totalInsuranceCoverage = totalInsuranceCoverage; }
    public double getNetWorth() { return netWorth; }
    public void setNetWorth(double netWorth) { this.netWorth = netWorth; }
    public double getMonthlyExpenses() { return monthlyExpenses; }
    public void setMonthlyExpenses(double monthlyExpenses) { this.monthlyExpenses = monthlyExpenses; }
    public double getMonthlyIncome() { return monthlyIncome; }
    public void setMonthlyIncome(double monthlyIncome) { this.monthlyIncome = monthlyIncome; }
    public Map<String, Double> getAssetAllocation() { return assetAllocation; }
    public void setAssetAllocation(Map<String, Double> assetAllocation) { this.assetAllocation = assetAllocation; }
    public Map<String, Double> getExpenseByCategory() { return expenseByCategory; }
    public void setExpenseByCategory(Map<String, Double> expenseByCategory) { this.expenseByCategory = expenseByCategory; }
}
