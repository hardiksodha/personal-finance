import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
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
  selector: 'app-charity-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Charity</h2>
    <mat-dialog-content style="min-width:400px">
      <form [formGroup]="form" style="display:flex;flex-direction:column;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline">
          <mat-label>Category</mat-label>
          <mat-select formControlName="category">
            <mat-option value="Old Age">Old Age</mat-option>
            <mat-option value="Medical">Medical</mat-option>
            <mat-option value="General">General</mat-option>
            <mat-option value="Education">Education</mat-option>
            <mat-option value="Other">Other</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Recipient Name</mat-label><input matInput formControlName="recipientName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Description</mat-label><input matInput formControlName="description"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Planned Amount (₹)</mat-label><input matInput type="number" formControlName="plannedAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Actual Amount (₹)</mat-label><input matInput type="number" formControlName="actualAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Donation Date</mat-label><input matInput type="date" formControlName="donationDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Fiscal Year</mat-label><input matInput type="number" formControlName="fiscalYear"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Payment Mode</mat-label>
          <mat-select formControlName="paymentMode">
            <mat-option value="Cash">Cash</mat-option>
            <mat-option value="UPI">UPI</mat-option>
            <mat-option value="Bank Transfer">Bank Transfer</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class CharityDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<CharityDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      category: [data?.category || 'General', Validators.required],
      recipientName: [data?.recipientName || ''],
      description: [data?.description || ''],
      plannedAmount: [data?.plannedAmount || 0],
      actualAmount: [data?.actualAmount || 0],
      donationDate: [data?.donationDate || null],
      fiscalYear: [data?.fiscalYear || new Date().getFullYear()],
      paymentMode: [data?.paymentMode || 'Cash'],
      notes: [data?.notes || '']
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-charity',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, MatTableModule, MatButtonModule, MatIconModule,
    MatDialogModule, MatCardModule, ReactiveFormsModule, MatFormFieldModule, MatSelectModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Charity & Donations</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add</button>
    </div>
    <mat-card style="margin-bottom:16px"><mat-card-content style="padding:16px;display:flex;gap:32px">
      <div><strong>Total Planned: </strong>{{totalPlanned | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
      <div><strong>Total Given: </strong>{{totalActual | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
    </mat-card-content></mat-card>
    <mat-card>
      <table mat-table [dataSource]="charities" style="width:100%">
        <ng-container matColumnDef="fiscalYear"><th mat-header-cell *matHeaderCellDef>FY</th><td mat-cell *matCellDef="let r">{{r.fiscalYear}}-{{(r.fiscalYear || 0) + 1}}</td></ng-container>
        <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>Category</th><td mat-cell *matCellDef="let r">{{r.category}}</td></ng-container>
        <ng-container matColumnDef="recipientName"><th mat-header-cell *matHeaderCellDef>Recipient</th><td mat-cell *matCellDef="let r">{{r.recipientName}}</td></ng-container>
        <ng-container matColumnDef="description"><th mat-header-cell *matHeaderCellDef>Description</th><td mat-cell *matCellDef="let r">{{r.description}}</td></ng-container>
        <ng-container matColumnDef="plannedAmount"><th mat-header-cell *matHeaderCellDef>Planned</th><td mat-cell *matCellDef="let r">{{r.plannedAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="actualAmount"><th mat-header-cell *matHeaderCellDef>Actual</th><td mat-cell *matCellDef="let r">{{r.actualAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="donationDate"><th mat-header-cell *matHeaderCellDef>Date</th><td mat-cell *matCellDef="let r">{{r.donationDate | date:'mediumDate'}}</td></ng-container>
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
export class CharityComponent implements OnInit {
  charities: any[] = [];
  cols = ['fiscalYear', 'category', 'recipientName', 'description', 'plannedAmount', 'actualAmount', 'donationDate', 'actions'];
  totalPlanned = 0; totalActual = 0;
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() {
    this.api.getAll<any>('charity').subscribe(data => {
      this.charities = data;
      this.totalPlanned = data.reduce((s: number, c: any) => s + (c.plannedAmount || 0), 0);
      this.totalActual = data.reduce((s: number, c: any) => s + (c.actualAmount || 0), 0);
    });
  }
  openDialog(item?: any) {
    const ref = this.dialog.open(CharityDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('charity', item.id, result) : this.api.create('charity', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('charity', id).subscribe(() => this.load()); }
}
