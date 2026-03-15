import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { ApiService } from '../../core/services/api.service';

const EXPENSE_CATS = ['EMI', 'Electricity', 'Internet', 'Petrol', 'Gas', 'Mobile', 'OTT', 'Maintenance',
  'School Fees', 'Grocery', 'Fruits', 'Vegetables', 'Domestic Help', 'Dairy', 'Holidays',
  'Donation', 'Festivals', 'Shopping', 'Medical', 'Adhoc', 'Other'];
const INCOME_CATS = ['Salary', 'Freelance', 'Business', 'Rental', 'Interest', 'Dividend', 'Other'];

@Component({
  selector: 'app-transaction-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Transaction</h2>
    <mat-dialog-content style="min-width:400px">
      <form [formGroup]="form" style="display:flex;flex-direction:column;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type" (selectionChange)="onTypeChange()">
            <mat-option value="EXPENSE">Expense</mat-option>
            <mat-option value="INCOME">Income</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Category</mat-label>
          <mat-select formControlName="category">
            @for (c of currentCategories; track c) { <mat-option [value]="c">{{c}}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Sub-Category</mat-label><input matInput formControlName="subCategory"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Description</mat-label><input matInput formControlName="description"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Amount (₹)</mat-label><input matInput type="number" formControlName="amount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Date</mat-label><input matInput type="date" formControlName="transactionDate"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Payment Mode</mat-label>
          <mat-select formControlName="paymentMode">
            <mat-option value="Cash">Cash</mat-option>
            <mat-option value="UPI">UPI</mat-option>
            <mat-option value="Card">Card</mat-option>
            <mat-option value="Bank Transfer">Bank Transfer</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Member</mat-label><input matInput formControlName="member"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class TransactionDialogComponent {
  form: FormGroup;
  currentCategories = EXPENSE_CATS;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<TransactionDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      type: [data?.type || 'EXPENSE', Validators.required],
      category: [data?.category || '', Validators.required],
      subCategory: [data?.subCategory || ''],
      description: [data?.description || ''],
      amount: [data?.amount || 0, [Validators.required, Validators.min(0)]],
      transactionDate: [data?.transactionDate || new Date().toISOString().split('T')[0], Validators.required],
      paymentMode: [data?.paymentMode || 'UPI'],
      member: [data?.member || ''],
      notes: [data?.notes || '']
    });
    this.currentCategories = data?.type === 'INCOME' ? INCOME_CATS : EXPENSE_CATS;
  }
  onTypeChange() {
    this.currentCategories = this.form.value.type === 'INCOME' ? INCOME_CATS : EXPENSE_CATS;
    this.form.patchValue({ category: '' });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, MatTableModule, MatButtonModule, MatIconModule,
    MatDialogModule, MatCardModule, MatTabsModule, MatFormFieldModule, MatSelectModule, ReactiveFormsModule, FormsModule, MatInputModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Transactions</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add</button>
    </div>
    <!-- Filter bar -->
    <div style="display:flex;gap:16px;margin-bottom:16px;align-items:center">
      <mat-form-field appearance="outline" style="width:120px">
        <mat-label>Month</mat-label>
        <mat-select [(ngModel)]="filterMonth" (ngModelChange)="load()">
          <mat-option [value]="null">All</mat-option>
          @for (m of months; track m.value) { <mat-option [value]="m.value">{{m.label}}</mat-option> }
        </mat-select>
      </mat-form-field>
      <mat-form-field appearance="outline" style="width:100px">
        <mat-label>Year</mat-label>
        <mat-select [(ngModel)]="filterYear" (ngModelChange)="load()">
          @for (y of years; track y) { <mat-option [value]="y">{{y}}</mat-option> }
        </mat-select>
      </mat-form-field>
      <div style="flex:1"></div>
      <div style="color:green;font-weight:bold">Income: {{totalIncome | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
      <div style="color:red;font-weight:bold">Expenses: {{totalExpense | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
      <div [style.color]="(totalIncome - totalExpense) >= 0 ? 'green' : 'red'">Savings: {{(totalIncome - totalExpense) | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
    </div>
    <mat-card>
      <table mat-table [dataSource]="transactions" style="width:100%">
        <ng-container matColumnDef="transactionDate"><th mat-header-cell *matHeaderCellDef>Date</th><td mat-cell *matCellDef="let r">{{r.transactionDate | date:'dd MMM yy'}}</td></ng-container>
        <ng-container matColumnDef="type">
          <th mat-header-cell *matHeaderCellDef>Type</th>
          <td mat-cell *matCellDef="let r" [style.color]="r.type === 'INCOME' ? 'green' : 'red'">{{r.type}}</td>
        </ng-container>
        <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>Category</th><td mat-cell *matCellDef="let r">{{r.category}}</td></ng-container>
        <ng-container matColumnDef="description"><th mat-header-cell *matHeaderCellDef>Description</th><td mat-cell *matCellDef="let r">{{r.description}}</td></ng-container>
        <ng-container matColumnDef="member"><th mat-header-cell *matHeaderCellDef>Member</th><td mat-cell *matCellDef="let r">{{r.member}}</td></ng-container>
        <ng-container matColumnDef="paymentMode"><th mat-header-cell *matHeaderCellDef>Mode</th><td mat-cell *matCellDef="let r">{{r.paymentMode}}</td></ng-container>
        <ng-container matColumnDef="amount">
          <th mat-header-cell *matHeaderCellDef>Amount</th>
          <td mat-cell *matCellDef="let r" [style.color]="r.type === 'INCOME' ? 'green' : 'red'">
            {{r.type === 'INCOME' ? '+' : '-'}}{{r.amount | currency:'INR':'symbol-narrow':'1.0-0'}}
          </td>
        </ng-container>
        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let r">
            <button mat-icon-button color="primary" (click)="openDialog(r)"><mat-icon>edit</mat-icon></button>
            <button mat-icon-button color="warn" (click)="delete(r.id)"><mat-icon>delete</mat-icon></button>
          </td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="cols"></tr>
        <tr mat-row *matRowDef="let row; columns: cols;"></tr>
      </table>
    </mat-card>
  `
})
export class TransactionsComponent implements OnInit {
  transactions: any[] = [];
  cols = ['transactionDate', 'type', 'category', 'description', 'member', 'paymentMode', 'amount', 'actions'];
  filterMonth: number | null = new Date().getMonth() + 1;
  filterYear: number = new Date().getFullYear();
  totalIncome = 0; totalExpense = 0;
  months = [
    {value:1,label:'Jan'},{value:2,label:'Feb'},{value:3,label:'Mar'},{value:4,label:'Apr'},
    {value:5,label:'May'},{value:6,label:'Jun'},{value:7,label:'Jul'},{value:8,label:'Aug'},
    {value:9,label:'Sep'},{value:10,label:'Oct'},{value:11,label:'Nov'},{value:12,label:'Dec'}
  ];
  years = Array.from({length:5}, (_, i) => new Date().getFullYear() - i);

  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }

  load() {
    const params: any = { year: this.filterYear };
    if (this.filterMonth) params['month'] = this.filterMonth;
    this.api.getAll<any>('transactions', params).subscribe(data => {
      this.transactions = data.sort((a: any, b: any) => new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime());
      this.totalIncome = data.filter((t: any) => t.type === 'INCOME').reduce((s: number, t: any) => s + (t.amount || 0), 0);
      this.totalExpense = data.filter((t: any) => t.type === 'EXPENSE').reduce((s: number, t: any) => s + (t.amount || 0), 0);
    });
  }

  openDialog(item?: any) {
    const ref = this.dialog.open(TransactionDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('transactions', item.id, result) : this.api.create('transactions', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('transactions', id).subscribe(() => this.load()); }
}
