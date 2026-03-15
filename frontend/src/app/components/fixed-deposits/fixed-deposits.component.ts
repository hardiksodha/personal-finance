import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, DecimalPipe } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-fd-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Fixed Deposit</h2>
    <mat-dialog-content style="min-width:440px">
      <form [formGroup]="form" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline" style="grid-column:span 2"><mat-label>Title</mat-label><input matInput formControlName="title"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Institution</mat-label><input matInput formControlName="institution"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Account Number</mat-label><input matInput formControlName="accountNumber"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Holder Name</mat-label><input matInput formControlName="holderName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>FD Amount (₹)</mat-label><input matInput type="number" formControlName="fdAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Maturity Amount (₹)</mat-label><input matInput type="number" formControlName="maturityAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>ROI (%)</mat-label><input matInput type="number" formControlName="roi"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Start Date</mat-label><input matInput type="date" formControlName="startDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Maturity Date</mat-label><input matInput type="date" formControlName="maturityDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Present Value (₹)</mat-label><input matInput type="number" formControlName="presentValue"></mat-form-field>
        <mat-form-field appearance="outline" style="grid-column:span 2"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class FixedDepositDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<FixedDepositDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      title: [data?.title || '', Validators.required],
      institution: [data?.institution || ''],
      accountNumber: [data?.accountNumber || ''],
      holderName: [data?.holderName || ''],
      fdAmount: [data?.fdAmount || 0],
      maturityAmount: [data?.maturityAmount || 0],
      roi: [data?.roi || null],
      startDate: [data?.startDate || null],
      maturityDate: [data?.maturityDate || null],
      presentValue: [data?.presentValue || 0],
      notes: [data?.notes || ''],
      active: [data?.active !== false]
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-fixed-deposits',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, DecimalPipe, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatCardModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Fixed Deposits</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add FD</button>
    </div>
    <mat-card style="margin-bottom:16px"><mat-card-content style="padding:16px">
      <strong>Total Value: </strong><span style="font-size:1.3rem;color:#8e24aa">{{totalValue | currency:'INR':'symbol-narrow':'1.0-0'}}</span>
    </mat-card-content></mat-card>
    <mat-card>
      <table mat-table [dataSource]="fds" style="width:100%">
        <ng-container matColumnDef="title"><th mat-header-cell *matHeaderCellDef>Title</th><td mat-cell *matCellDef="let r">{{r.title}}</td></ng-container>
        <ng-container matColumnDef="institution"><th mat-header-cell *matHeaderCellDef>Bank/NBFC</th><td mat-cell *matCellDef="let r">{{r.institution}}</td></ng-container>
        <ng-container matColumnDef="holderName"><th mat-header-cell *matHeaderCellDef>Holder</th><td mat-cell *matCellDef="let r">{{r.holderName}}</td></ng-container>
        <ng-container matColumnDef="fdAmount"><th mat-header-cell *matHeaderCellDef>FD Amount</th><td mat-cell *matCellDef="let r">{{r.fdAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="roi"><th mat-header-cell *matHeaderCellDef>ROI</th><td mat-cell *matCellDef="let r">{{r.roi != null ? (r.roi | number:'1.2-2') + '%' : '-'}}</td></ng-container>
        <ng-container matColumnDef="maturityDate"><th mat-header-cell *matHeaderCellDef>Maturity</th><td mat-cell *matCellDef="let r">{{r.maturityDate | date:'mediumDate'}}</td></ng-container>
        <ng-container matColumnDef="maturityAmount"><th mat-header-cell *matHeaderCellDef>Maturity Amt.</th><td mat-cell *matCellDef="let r">{{r.maturityAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="daysLeft">
          <th mat-header-cell *matHeaderCellDef>Days Left</th>
          <td mat-cell *matCellDef="let r">{{getDaysLeft(r.maturityDate)}}</td>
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
export class FixedDepositsComponent implements OnInit {
  fds: any[] = [];
  cols = ['title', 'institution', 'holderName', 'fdAmount', 'roi', 'maturityDate', 'maturityAmount', 'daysLeft', 'actions'];
  totalValue = 0;
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() {
    this.api.getAll<any>('fixed-deposits').subscribe(data => {
      this.fds = data;
      this.totalValue = data.reduce((s: number, f: any) => s + (f.presentValue || f.fdAmount || 0), 0);
    });
  }
  getDaysLeft(maturityDate: string): string {
    if (!maturityDate) return '-';
    const diff = Math.ceil((new Date(maturityDate).getTime() - Date.now()) / 86400000);
    return diff > 0 ? `${diff} days` : 'Matured';
  }
  openDialog(item?: any) {
    const ref = this.dialog.open(FixedDepositDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('fixed-deposits', item.id, result) : this.api.create('fixed-deposits', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('fixed-deposits', id).subscribe(() => this.load()); }
}
