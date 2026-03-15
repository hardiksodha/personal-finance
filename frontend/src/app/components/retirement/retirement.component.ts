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
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-retirement-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Retirement Account</h2>
    <mat-dialog-content style="min-width:440px">
      <form [formGroup]="form" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            @for (t of types; track t) { <mat-option [value]="t">{{t}}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Holder Name</mat-label><input matInput formControlName="holderName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Institution</mat-label><input matInput formControlName="institution"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Account Number</mat-label><input matInput formControlName="accountNumber"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Current Value (₹)</mat-label><input matInput type="number" formControlName="currentValue"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Invested Amount (₹)</mat-label><input matInput type="number" formControlName="investedAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Annual Contribution (₹)</mat-label><input matInput type="number" formControlName="annualContribution"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Employer Contribution (₹)</mat-label><input matInput type="number" formControlName="employerContribution"></mat-form-field>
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
export class RetirementDialogComponent {
  types = ['NPS_TIER1', 'NPS_TIER2', 'PPF', 'EPF', 'GRATUITY', 'OTHER'];
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<RetirementDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      type: [data?.type || 'PPF', Validators.required],
      holderName: [data?.holderName || '', Validators.required],
      institution: [data?.institution || ''],
      accountNumber: [data?.accountNumber || ''],
      currentValue: [data?.currentValue || 0],
      investedAmount: [data?.investedAmount || 0],
      annualContribution: [data?.annualContribution || 0],
      employerContribution: [data?.employerContribution || 0],
      xirr: [data?.xirr || null],
      notes: [data?.notes || '']
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-retirement',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DecimalPipe, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatCardModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Retirement Accounts</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add</button>
    </div>
    <mat-card style="margin-bottom:16px"><mat-card-content style="padding:16px">
      <strong>Total Value: </strong><span style="font-size:1.3rem;color:#1976d2">{{totalValue | currency:'INR':'symbol-narrow':'1.0-0'}}</span>
    </mat-card-content></mat-card>
    <mat-card>
      <table mat-table [dataSource]="accounts" style="width:100%">
        <ng-container matColumnDef="type"><th mat-header-cell *matHeaderCellDef>Type</th><td mat-cell *matCellDef="let r">{{r.type}}</td></ng-container>
        <ng-container matColumnDef="holderName"><th mat-header-cell *matHeaderCellDef>Holder</th><td mat-cell *matCellDef="let r">{{r.holderName}}</td></ng-container>
        <ng-container matColumnDef="institution"><th mat-header-cell *matHeaderCellDef>Institution</th><td mat-cell *matCellDef="let r">{{r.institution}}</td></ng-container>
        <ng-container matColumnDef="currentValue"><th mat-header-cell *matHeaderCellDef>Current Value</th><td mat-cell *matCellDef="let r">{{r.currentValue | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="investedAmount"><th mat-header-cell *matHeaderCellDef>Invested</th><td mat-cell *matCellDef="let r">{{r.investedAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="annualContribution"><th mat-header-cell *matHeaderCellDef>Annual Contrib.</th><td mat-cell *matCellDef="let r">{{r.annualContribution | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="xirr"><th mat-header-cell *matHeaderCellDef>XIRR</th><td mat-cell *matCellDef="let r">{{r.xirr != null ? (r.xirr | number:'1.1-1') + '%' : '-'}}</td></ng-container>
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
export class RetirementComponent implements OnInit {
  accounts: any[] = [];
  cols = ['type', 'holderName', 'institution', 'currentValue', 'investedAmount', 'annualContribution', 'xirr', 'actions'];
  totalValue = 0;
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() {
    this.api.getAll<any>('retirement').subscribe(data => {
      this.accounts = data;
      this.totalValue = data.reduce((s: number, a: any) => s + (a.currentValue || 0), 0);
    });
  }
  openDialog(item?: any) {
    const ref = this.dialog.open(RetirementDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('retirement', item.id, result) : this.api.create('retirement', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('retirement', id).subscribe(() => this.load()); }
}
