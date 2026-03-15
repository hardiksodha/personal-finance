import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-mf-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule, MatCheckboxModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Mutual Fund</h2>
    <mat-dialog-content style="min-width:440px;max-height:80vh">
      <form [formGroup]="form" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline" style="grid-column:span 2"><mat-label>Fund Name</mat-label><input matInput formControlName="fundName"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Category</mat-label>
          <mat-select formControlName="category">
            @for (c of categories; track c) { <mat-option [value]="c">{{c}}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Platform</mat-label><input matInput formControlName="platform"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Holder Name</mat-label><input matInput formControlName="holderName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Folio No.</mat-label><input matInput formControlName="folio"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Invested Amount (₹)</mat-label><input matInput type="number" formControlName="investedAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Current Value (₹)</mat-label><input matInput type="number" formControlName="currentValue"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>SIP Amount (₹/month)</mat-label><input matInput type="number" formControlName="sipAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Expense Ratio (%)</mat-label><input matInput type="number" formControlName="expenseRatio"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>5Y CAGR (%)</mat-label><input matInput type="number" formControlName="cagr5Y"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>XIRR (%)</mat-label><input matInput type="number" formControlName="xirr"></mat-form-field>
        <mat-form-field appearance="outline" style="grid-column:span 2"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class MutualFundDialogComponent {
  categories = ['Index', 'Debt', 'Flexi Cap', 'Mid Cap', 'Momentum', 'Small Cap', 'Value', 'Arbitrage', 'Large Cap', 'Other'];
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<MutualFundDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      fundName: [data?.fundName || '', Validators.required],
      category: [data?.category || ''],
      platform: [data?.platform || ''],
      holderName: [data?.holderName || ''],
      folio: [data?.folio || ''],
      investedAmount: [data?.investedAmount || 0],
      currentValue: [data?.currentValue || 0],
      sipAmount: [data?.sipAmount || 0],
      expenseRatio: [data?.expenseRatio || null],
      cagr5Y: [data?.cagr5Y || null],
      xirr: [data?.xirr || null],
      notes: [data?.notes || ''],
      active: [data?.active !== false]
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-mutual-funds',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DecimalPipe, MatTableModule, MatButtonModule, MatIconModule,
    MatDialogModule, MatCardModule, MatChipsModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Mutual Funds</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add Fund</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px">
      <mat-card><mat-card-content style="padding:16px">
        <div style="font-size:1.4rem;font-weight:bold;color:#1976d2">{{totalValue | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
        <div style="color:#666">Current Value</div>
      </mat-card-content></mat-card>
      <mat-card><mat-card-content style="padding:16px">
        <div style="font-size:1.4rem;font-weight:bold">{{totalInvested | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
        <div style="color:#666">Invested</div>
      </mat-card-content></mat-card>
      <mat-card><mat-card-content style="padding:16px">
        <div style="font-size:1.4rem;font-weight:bold;color:green">{{totalSip | currency:'INR':'symbol-narrow':'1.0-0'}}/mo</div>
        <div style="color:#666">Monthly SIP</div>
      </mat-card-content></mat-card>
    </div>
    <mat-card>
      <table mat-table [dataSource]="funds" style="width:100%">
        <ng-container matColumnDef="fundName"><th mat-header-cell *matHeaderCellDef>Fund</th><td mat-cell *matCellDef="let r">{{r.fundName}}</td></ng-container>
        <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>Category</th><td mat-cell *matCellDef="let r"><mat-chip>{{r.category}}</mat-chip></td></ng-container>
        <ng-container matColumnDef="holderName"><th mat-header-cell *matHeaderCellDef>Holder</th><td mat-cell *matCellDef="let r">{{r.holderName}}</td></ng-container>
        <ng-container matColumnDef="investedAmount"><th mat-header-cell *matHeaderCellDef>Invested</th><td mat-cell *matCellDef="let r">{{r.investedAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="currentValue"><th mat-header-cell *matHeaderCellDef>Current</th><td mat-cell *matCellDef="let r">{{r.currentValue | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="gain">
          <th mat-header-cell *matHeaderCellDef>Gain</th>
          <td mat-cell *matCellDef="let r" [style.color]="(r.currentValue - r.investedAmount) >= 0 ? 'green' : 'red'">
            {{(r.currentValue - r.investedAmount) | currency:'INR':'symbol-narrow':'1.0-0'}}
          </td>
        </ng-container>
        <ng-container matColumnDef="xirr"><th mat-header-cell *matHeaderCellDef>XIRR</th><td mat-cell *matCellDef="let r">{{r.xirr != null ? (r.xirr | number:'1.1-1') + '%' : '-'}}</td></ng-container>
        <ng-container matColumnDef="sipAmount"><th mat-header-cell *matHeaderCellDef>SIP</th><td mat-cell *matCellDef="let r">{{r.sipAmount ? (r.sipAmount | currency:'INR':'symbol-narrow':'1.0-0') : '-'}}</td></ng-container>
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
export class MutualFundsComponent implements OnInit {
  funds: any[] = [];
  cols = ['fundName', 'category', 'holderName', 'investedAmount', 'currentValue', 'gain', 'xirr', 'sipAmount', 'actions'];
  totalValue = 0; totalInvested = 0; totalSip = 0;

  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }

  load() {
    this.api.getAll<any>('mutual-funds').subscribe(data => {
      this.funds = data;
      this.totalValue = data.reduce((s: number, f: any) => s + (f.currentValue || 0), 0);
      this.totalInvested = data.reduce((s: number, f: any) => s + (f.investedAmount || 0), 0);
      this.totalSip = data.filter((f: any) => f.active).reduce((s: number, f: any) => s + (f.sipAmount || 0), 0);
    });
  }

  openDialog(item?: any) {
    const ref = this.dialog.open(MutualFundDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('mutual-funds', item.id, result) : this.api.create('mutual-funds', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('mutual-funds', id).subscribe(() => this.load()); }
}
