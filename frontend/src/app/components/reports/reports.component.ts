import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, MatCardModule, MatButtonModule, MatFormFieldModule,
    MatSelectModule, MatTabsModule, MatIconModule, ReactiveFormsModule, FormsModule, NgChartsModule],
  template: `
    <h2>Reports & Analytics</h2>
    <mat-tab-group>
      <!-- Net Worth Over Time -->
      <mat-tab label="Asset Allocation">
        <div style="padding:24px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
            <mat-card>
              <mat-card-header><mat-card-title>Portfolio Allocation</mat-card-title></mat-card-header>
              <mat-card-content style="height:350px;display:flex;align-items:center;justify-content:center">
                <canvas baseChart [data]="assetChartData" [options]="pieOptions" type="doughnut"></canvas>
              </mat-card-content>
            </mat-card>
            <mat-card>
              <mat-card-header><mat-card-title>Allocation Summary</mat-card-title></mat-card-header>
              <mat-card-content>
                @for (item of assetSummary; track item.label) {
                  <div style="display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #f0f0f0">
                    <div>
                      <div style="font-weight:bold">{{item.label}}</div>
                      <div style="color:#666;font-size:0.85rem">{{item.pct.toFixed(1)}}% of portfolio</div>
                    </div>
                    <div style="font-weight:bold;color:#1976d2">{{item.value | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
                  </div>
                }
                <div style="display:flex;justify-content:space-between;padding:16px 0;font-weight:bold;font-size:1.1rem">
                  <span>Total Net Worth</span>
                  <span style="color:#1976d2">{{totalNetWorth | currency:'INR':'symbol-narrow':'1.0-0'}}</span>
                </div>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </mat-tab>

      <!-- Expense Report -->
      <mat-tab label="Expense Analysis">
        <div style="padding:24px">
          <div style="display:flex;gap:16px;margin-bottom:16px;align-items:center">
            <mat-form-field appearance="outline" style="width:100px">
              <mat-label>Year</mat-label>
              <mat-select [(ngModel)]="expenseYear" (ngModelChange)="loadExpenses()">
                @for (y of years; track y) { <mat-option [value]="y">{{y}}</mat-option> }
              </mat-select>
            </mat-form-field>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
            <mat-card>
              <mat-card-header><mat-card-title>Expense by Category ({{expenseYear}})</mat-card-title></mat-card-header>
              <mat-card-content style="height:350px;display:flex;align-items:center;justify-content:center">
                <canvas baseChart [data]="expensePieData" [options]="pieOptions" type="pie"></canvas>
              </mat-card-content>
            </mat-card>
            <mat-card>
              <mat-card-header><mat-card-title>Monthly Expense Trend ({{expenseYear}})</mat-card-title></mat-card-header>
              <mat-card-content style="height:350px">
                <canvas baseChart [data]="expenseBarData" [options]="barOptions" type="bar"></canvas>
              </mat-card-content>
            </mat-card>
          </div>
        </div>
      </mat-tab>

      <!-- Income Report -->
      <mat-tab label="Income vs Expense">
        <div style="padding:24px">
          <div style="display:flex;gap:16px;margin-bottom:16px">
            <mat-form-field appearance="outline" style="width:100px">
              <mat-label>Year</mat-label>
              <mat-select [(ngModel)]="incomeYear" (ngModelChange)="loadIncomeExpense()">
                @for (y of years; track y) { <mat-option [value]="y">{{y}}</mat-option> }
              </mat-select>
            </mat-form-field>
          </div>
          <mat-card>
            <mat-card-header><mat-card-title>Monthly Income vs Expense ({{incomeYear}})</mat-card-title></mat-card-header>
            <mat-card-content style="height:400px">
              <canvas baseChart [data]="incomeExpenseData" [options]="barOptions" type="bar"></canvas>
            </mat-card-content>
          </mat-card>
        </div>
      </mat-tab>

      <!-- FD Maturity -->
      <mat-tab label="FD Maturity">
        <div style="padding:24px">
          <mat-card>
            <mat-card-header><mat-card-title>Upcoming FD Maturities (Next 12 months)</mat-card-title></mat-card-header>
            <mat-card-content>
              @for (fd of maturingFds; track fd.id) {
                <div style="display:flex;justify-content:space-between;padding:12px;border-bottom:1px solid #f0f0f0">
                  <div>
                    <div style="font-weight:bold">{{fd.title}} — {{fd.institution}}</div>
                    <div style="color:#666">{{fd.holderName}} | ROI: {{fd.roi}}%</div>
                  </div>
                  <div style="text-align:right">
                    <div style="font-weight:bold;color:#8e24aa">{{fd.maturityAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
                    <div style="color:#666;font-size:0.85rem">{{fd.maturityDate}} ({{getDaysLeft(fd.maturityDate)}} days)</div>
                  </div>
                </div>
              }
              @if (maturingFds.length === 0) { <p style="color:#999;padding:16px">No FDs maturing in next 12 months</p> }
            </mat-card-content>
          </mat-card>
        </div>
      </mat-tab>
    </mat-tab-group>
  `
})
export class ReportsComponent implements OnInit {
  assetSummary: {label: string; value: number; pct: number}[] = [];
  totalNetWorth = 0;
  expenseYear = new Date().getFullYear();
  incomeYear = new Date().getFullYear();
  years = Array.from({length: 5}, (_, i) => new Date().getFullYear() - i);
  maturingFds: any[] = [];

  assetChartData: ChartData<'doughnut'> = { labels: [], datasets: [{ data: [], backgroundColor: [] }] };
  expensePieData: ChartData<'pie'> = { labels: [], datasets: [{ data: [] }] };
  expenseBarData: ChartData<'bar'> = { labels: [], datasets: [] };
  incomeExpenseData: ChartData<'bar'> = { labels: [], datasets: [] };
  pieOptions: ChartOptions = { responsive: true, maintainAspectRatio: false };
  barOptions: ChartOptions = { responsive: true, maintainAspectRatio: false };

  monthLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  colors = ['#1976d2', '#43a047', '#fb8c00', '#8e24aa', '#fdd835', '#e53935', '#00897b', '#f06292'];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadAssets();
    this.loadExpenses();
    this.loadIncomeExpense();
    this.loadMaturingFds();
  }

  loadAssets() {
    this.api.getCustom<any>('dashboard/summary').subscribe(data => {
      const alloc = data.assetAllocation || {};
      const total = Object.values(alloc).reduce((s: number, v) => s + (v as number), 0) as number;
      this.totalNetWorth = total;
      this.assetSummary = Object.entries(alloc).map(([label, value]) => ({
        label, value: value as number, pct: total > 0 ? ((value as number) / total) * 100 : 0
      }));
      this.assetChartData = {
        labels: Object.keys(alloc),
        datasets: [{ data: Object.values(alloc) as number[], backgroundColor: this.colors }]
      };
    });
  }

  loadExpenses() {
    this.api.getCustom<{[k: string]: number}>('transactions/summary/category', { type: 'EXPENSE', year: this.expenseYear }).subscribe(data => {
      const keys = Object.keys(data); const vals = Object.values(data);
      this.expensePieData = { labels: keys, datasets: [{ data: vals, backgroundColor: this.colors }] };
    });
    this.api.getCustom<{[k: number]: number}>('transactions/summary/monthly', { type: 'EXPENSE', year: this.expenseYear }).subscribe(data => {
      const monthData = this.monthLabels.map((_, i) => data[i + 1] || 0);
      this.expenseBarData = {
        labels: this.monthLabels,
        datasets: [{ data: monthData, label: 'Expenses', backgroundColor: '#e53935' }]
      };
    });
  }

  loadIncomeExpense() {
    Promise.all([
      new Promise<{[k: number]: number}>(res => this.api.getCustom<{[k: number]: number}>('transactions/summary/monthly', { type: 'INCOME', year: this.incomeYear }).subscribe(res)),
      new Promise<{[k: number]: number}>(res => this.api.getCustom<{[k: number]: number}>('transactions/summary/monthly', { type: 'EXPENSE', year: this.incomeYear }).subscribe(res))
    ]).then(([income, expense]) => {
      this.incomeExpenseData = {
        labels: this.monthLabels,
        datasets: [
          { data: this.monthLabels.map((_, i) => income[i + 1] || 0), label: 'Income', backgroundColor: '#43a047' },
          { data: this.monthLabels.map((_, i) => expense[i + 1] || 0), label: 'Expense', backgroundColor: '#e53935' }
        ]
      };
    });
  }

  loadMaturingFds() {
    this.api.getCustom<any[]>('fixed-deposits/maturing/12').subscribe(data => this.maturingFds = data || []);
  }

  getDaysLeft(maturityDate: string): number {
    return Math.ceil((new Date(maturityDate).getTime() - Date.now()) / 86400000);
  }
}
