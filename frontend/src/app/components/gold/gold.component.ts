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
  selector: 'app-gold-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Gold / Bond Investment</h2>
    <mat-dialog-content style="min-width:440px">
      <form [formGroup]="form" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            @for (t of types; track t) { <mat-option [value]="t">{{t}}</mat-option> }
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Name</mat-label><input matInput formControlName="name"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Holder Name</mat-label><input matInput formControlName="holderName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Quantity (units/grams)</mat-label><input matInput type="number" formControlName="quantity"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Purchase Price (per unit)</mat-label><input matInput type="number" formControlName="purchasePrice"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Current Price (per unit)</mat-label><input matInput type="number" formControlName="currentPrice"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Invested Amount (₹)</mat-label><input matInput type="number" formControlName="investedAmount"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Current Value (₹)</mat-label><input matInput type="number" formControlName="currentValue"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Purchase Date</mat-label><input matInput type="date" formControlName="purchaseDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Maturity Date</mat-label><input matInput type="date" formControlName="maturityDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Interest Rate (%)</mat-label><input matInput type="number" formControlName="interestRate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class GoldDialogComponent {
  types = ['SGB', 'PHYSICAL_GOLD', 'ETF', 'RBI_BONDS', 'WINT_BONDS', 'OTHER'];
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<GoldDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      type: [data?.type || 'SGB', Validators.required],
      name: [data?.name || '', Validators.required],
      holderName: [data?.holderName || ''],
      quantity: [data?.quantity || null],
      purchasePrice: [data?.purchasePrice || null],
      currentPrice: [data?.currentPrice || null],
      investedAmount: [data?.investedAmount || 0],
      currentValue: [data?.currentValue || 0],
      purchaseDate: [data?.purchaseDate || null],
      maturityDate: [data?.maturityDate || null],
      interestRate: [data?.interestRate || null],
      notes: [data?.notes || '']
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-gold',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatCardModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Gold & Bond Investments</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add</button>
    </div>
    <mat-card style="margin-bottom:16px"><mat-card-content style="padding:16px">
      <strong>Total Value: </strong><span style="font-size:1.3rem;color:#fdd835">{{totalValue | currency:'INR':'symbol-narrow':'1.0-0'}}</span>
    </mat-card-content></mat-card>
    <mat-card>
      <table mat-table [dataSource]="investments" style="width:100%">
        <ng-container matColumnDef="type"><th mat-header-cell *matHeaderCellDef>Type</th><td mat-cell *matCellDef="let r">{{r.type}}</td></ng-container>
        <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>Name</th><td mat-cell *matCellDef="let r">{{r.name}}</td></ng-container>
        <ng-container matColumnDef="holderName"><th mat-header-cell *matHeaderCellDef>Holder</th><td mat-cell *matCellDef="let r">{{r.holderName}}</td></ng-container>
        <ng-container matColumnDef="investedAmount"><th mat-header-cell *matHeaderCellDef>Invested</th><td mat-cell *matCellDef="let r">{{r.investedAmount | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="currentValue"><th mat-header-cell *matHeaderCellDef>Current</th><td mat-cell *matCellDef="let r">{{r.currentValue | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="maturityDate"><th mat-header-cell *matHeaderCellDef>Maturity</th><td mat-cell *matCellDef="let r">{{r.maturityDate | date:'mediumDate'}}</td></ng-container>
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
export class GoldComponent implements OnInit {
  investments: any[] = [];
  cols = ['type', 'name', 'holderName', 'investedAmount', 'currentValue', 'maturityDate', 'actions'];
  totalValue = 0;
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() {
    this.api.getAll<any>('gold').subscribe(data => {
      this.investments = data;
      this.totalValue = data.reduce((s: number, g: any) => s + (g.currentValue || 0), 0);
    });
  }
  openDialog(item?: any) {
    const ref = this.dialog.open(GoldDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('gold', item.id, result) : this.api.create('gold', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('gold', id).subscribe(() => this.load()); }
}
