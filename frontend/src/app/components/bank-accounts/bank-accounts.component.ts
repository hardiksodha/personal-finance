import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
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
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-bank-accounts-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatSelectModule, MatCheckboxModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Bank Account</h2>
    <mat-dialog-content style="min-width:400px">
      <form [formGroup]="form" style="display:flex;flex-direction:column;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline"><mat-label>Bank Name</mat-label><input matInput formControlName="bankName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Account Number</mat-label><input matInput formControlName="accountNumber"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Account Type</mat-label>
          <mat-select formControlName="accountType">
            <mat-option value="Savings">Savings</mat-option>
            <mat-option value="Current">Current</mat-option>
            <mat-option value="Cash">Cash</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Holder Name</mat-label><input matInput formControlName="holderName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Balance (₹)</mat-label><input matInput type="number" formControlName="balance"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class BankAccountDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<BankAccountDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      bankName: [data?.bankName || '', Validators.required],
      accountNumber: [data?.accountNumber || ''],
      accountType: [data?.accountType || 'Savings'],
      holderName: [data?.holderName || ''],
      balance: [data?.balance || 0],
      notes: [data?.notes || ''],
      active: [data?.active !== false]
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-bank-accounts',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, MatTableModule, MatButtonModule, MatIconModule,
    MatDialogModule, MatCardModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Bank Accounts & Cash</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add Account</button>
    </div>
    <mat-card style="margin-bottom:16px">
      <mat-card-content style="padding:16px">
        <strong>Total Balance: </strong><span style="font-size:1.3rem;color:#1976d2">{{totalBalance | currency:'INR':'symbol-narrow':'1.0-0'}}</span>
      </mat-card-content>
    </mat-card>
    <mat-card>
      <table mat-table [dataSource]="accounts" style="width:100%">
        <ng-container matColumnDef="bankName"><th mat-header-cell *matHeaderCellDef>Bank</th><td mat-cell *matCellDef="let r">{{r.bankName}}</td></ng-container>
        <ng-container matColumnDef="accountType"><th mat-header-cell *matHeaderCellDef>Type</th><td mat-cell *matCellDef="let r">{{r.accountType}}</td></ng-container>
        <ng-container matColumnDef="holderName"><th mat-header-cell *matHeaderCellDef>Holder</th><td mat-cell *matCellDef="let r">{{r.holderName}}</td></ng-container>
        <ng-container matColumnDef="accountNumber"><th mat-header-cell *matHeaderCellDef>Account No.</th><td mat-cell *matCellDef="let r">{{r.accountNumber}}</td></ng-container>
        <ng-container matColumnDef="balance"><th mat-header-cell *matHeaderCellDef>Balance</th><td mat-cell *matCellDef="let r">{{r.balance | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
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
export class BankAccountsComponent implements OnInit {
  accounts: any[] = [];
  cols = ['bankName', 'accountType', 'holderName', 'accountNumber', 'balance', 'actions'];
  totalBalance = 0;

  constructor(private api: ApiService, private dialog: MatDialog) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.getAll<any>('bank-accounts').subscribe(data => {
      this.accounts = data;
      this.totalBalance = data.reduce((s, a) => s + (a.balance || 0), 0);
    });
  }

  openDialog(item?: any) {
    const ref = this.dialog.open(BankAccountDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) {
        (item ? this.api.update('bank-accounts', item.id, result) : this.api.create('bank-accounts', result))
          .subscribe(() => this.load());
      }
    });
  }

  delete(id: number) {
    if (confirm('Delete this account?')) this.api.delete('bank-accounts', id).subscribe(() => this.load());
  }
}
