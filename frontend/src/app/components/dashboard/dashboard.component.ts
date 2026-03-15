import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, MatCardModule, MatIconModule, MatProgressSpinnerModule, NgChartsModule],
  template: `
    <h2>Dashboard</h2>
    @if (loading) {
      <mat-spinner></mat-spinner>
    } @else if (summary) {
      <!-- Net Worth Banner -->
      <mat-card style="background:linear-gradient(135deg,#1976d2,#42a5f5);color:white;margin-bottom:24px;padding:24px">
        <h1 style="margin:0;font-size:2.5rem">{{summary.netWorth | currency:'INR':'symbol-narrow':'1.0-0'}}</h1>
        <p style="margin:4px 0 0;opacity:0.85">Total Net Worth</p>
      </mat-card>

      <!-- Summary Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin-bottom:24px">
        @for (card of summaryCards; track card.label) {
          <mat-card>
            <mat-card-content style="padding:16px">
              <div style="display:flex;align-items:center;gap:12px">
                <mat-icon [style.color]="card.color" style="font-size:36px;width:36px;height:36px">{{card.icon}}</mat-icon>
                <div>
                  <div style="font-size:1.4rem;font-weight:bold">{{card.value | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
                  <div style="color:#666;font-size:0.85rem">{{card.label}}</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        }
      </div>

      <!-- Charts Row -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-bottom:24px">
        <mat-card>
          <mat-card-header><mat-card-title>Asset Allocation</mat-card-title></mat-card-header>
          <mat-card-content style="height:300px;display:flex;align-items:center;justify-content:center">
            @if (assetChartData.datasets[0].data.length > 0) {
              <canvas baseChart [data]="assetChartData" [options]="pieOptions" type="doughnut"></canvas>
            } @else {
              <p style="color:#999">No data yet</p>
            }
          </mat-card-content>
        </mat-card>
        <mat-card>
          <mat-card-header><mat-card-title>This Month's Expenses by Category</mat-card-title></mat-card-header>
          <mat-card-content style="height:300px;overflow-y:auto">
            @for (item of expenseItems; track item.category) {
              <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f0f0f0">
                <span>{{item.category}}</span>
                <strong>{{item.amount | currency:'INR':'symbol-narrow':'1.0-0'}}</strong>
              </div>
            }
            @if (expenseItems.length === 0) { <p style="color:#999">No expense data this year</p> }
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Monthly Cashflow -->
      <mat-card>
        <mat-card-header>
          <mat-card-title>This Month</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <div style="display:flex;gap:32px;padding:16px">
            <div>
              <div style="font-size:1.2rem;font-weight:bold;color:green">{{summary.monthlyIncome | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
              <div style="color:#666">Income</div>
            </div>
            <div>
              <div style="font-size:1.2rem;font-weight:bold;color:red">{{summary.monthlyExpenses | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
              <div style="color:#666">Expenses</div>
            </div>
            <div>
              <div style="font-size:1.2rem;font-weight:bold" [style.color]="(summary.monthlyIncome - summary.monthlyExpenses) >= 0 ? 'green' : 'red'">
                {{(summary.monthlyIncome - summary.monthlyExpenses) | currency:'INR':'symbol-narrow':'1.0-0'}}
              </div>
              <div style="color:#666">Savings</div>
            </div>
          </div>
        </mat-card-content>
      </mat-card>
    }
  `
})
export class DashboardComponent implements OnInit {
  loading = true;
  summary: any = null;
  summaryCards: any[] = [];
  expenseItems: {category: string; amount: number}[] = [];

  assetChartData: ChartData<'doughnut'> = { labels: [], datasets: [{ data: [], backgroundColor: [] }] };
  pieOptions: ChartOptions<'doughnut'> = { responsive: true, maintainAspectRatio: false };

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getCustom<any>('dashboard/summary').subscribe({
      next: (data) => {
        this.summary = data;
        this.buildCards();
        this.buildAssetChart();
        this.buildExpenseList();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  buildCards(): void {
    this.summaryCards = [
      { label: 'Bank & Cash', value: this.summary.totalBankBalance, icon: 'account_balance', color: '#1976d2' },
      { label: 'Mutual Funds', value: this.summary.totalMutualFundValue, icon: 'trending_up', color: '#43a047' },
      { label: 'Retirement', value: this.summary.totalRetirementValue, icon: 'savings', color: '#fb8c00' },
      { label: 'Fixed Deposits', value: this.summary.totalFdValue, icon: 'lock', color: '#8e24aa' },
      { label: 'Gold & Bonds', value: this.summary.totalGoldValue, icon: 'monetization_on', color: '#fdd835' },
      { label: 'Insurance Cover', value: this.summary.totalInsuranceCoverage, icon: 'security', color: '#e53935' },
    ];
  }

  buildAssetChart(): void {
    const allocation = this.summary.assetAllocation || {};
    const colors = ['#1976d2', '#43a047', '#fb8c00', '#8e24aa', '#fdd835'];
    this.assetChartData = {
      labels: Object.keys(allocation),
      datasets: [{ data: Object.values(allocation) as number[], backgroundColor: colors }]
    };
  }

  buildExpenseList(): void {
    const expenses = this.summary.expenseByCategory || {};
    this.expenseItems = Object.entries(expenses)
      .map(([category, amount]) => ({ category, amount: amount as number }))
      .sort((a, b) => b.amount - a.amount);
  }
}
