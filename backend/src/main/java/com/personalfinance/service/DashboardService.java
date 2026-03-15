package com.personalfinance.service;

import com.personalfinance.dto.DashboardSummary;
import com.personalfinance.enums.TransactionType;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class DashboardService {

    private final BankAccountService bankAccountService;
    private final RetirementService retirementService;
    private final MutualFundService mutualFundService;
    private final GoldService goldService;
    private final FixedDepositService fixedDepositService;
    private final InsuranceService insuranceService;
    private final TransactionService transactionService;

    public DashboardService(BankAccountService bankAccountService, RetirementService retirementService,
                            MutualFundService mutualFundService, GoldService goldService,
                            FixedDepositService fixedDepositService, InsuranceService insuranceService,
                            TransactionService transactionService) {
        this.bankAccountService = bankAccountService;
        this.retirementService = retirementService;
        this.mutualFundService = mutualFundService;
        this.goldService = goldService;
        this.fixedDepositService = fixedDepositService;
        this.insuranceService = insuranceService;
        this.transactionService = transactionService;
    }

    public DashboardSummary getSummary() {
        DashboardSummary summary = new DashboardSummary();

        double bank = bankAccountService.getTotalBalance();
        double retirement = retirementService.getTotalValue();
        double mf = mutualFundService.getTotalValue();
        double gold = goldService.getTotalValue();
        double fd = fixedDepositService.getTotalValue();

        summary.setTotalBankBalance(bank);
        summary.setTotalRetirementValue(retirement);
        summary.setTotalMutualFundValue(mf);
        summary.setTotalGoldValue(gold);
        summary.setTotalFdValue(fd);
        summary.setTotalInsuranceCoverage(insuranceService.getTotalCoverage());
        summary.setNetWorth(bank + retirement + mf + gold + fd);

        LocalDate now = LocalDate.now();
        summary.setMonthlyExpenses(transactionService.getMonthlyTotal(TransactionType.EXPENSE, now.getMonthValue(), now.getYear()));
        summary.setMonthlyIncome(transactionService.getMonthlyTotal(TransactionType.INCOME, now.getMonthValue(), now.getYear()));

        Map<String, Double> allocation = new LinkedHashMap<>();
        allocation.put("Bank & Cash", bank);
        allocation.put("Mutual Funds", mf);
        allocation.put("Retirement", retirement);
        allocation.put("Fixed Deposits", fd);
        allocation.put("Gold & Bonds", gold);
        summary.setAssetAllocation(allocation);

        summary.setExpenseByCategory(transactionService.getCategoryTotals(TransactionType.EXPENSE, now.getYear()));

        return summary;
    }
}
