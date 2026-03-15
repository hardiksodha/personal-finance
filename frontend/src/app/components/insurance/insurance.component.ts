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
import { MatTabsModule } from '@angular/material/tabs';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-insurance-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Insurance Policy</h2>
    <mat-dialog-content style="min-width:440px">
      <form [formGroup]="form" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            <mat-option value="LIFE">Life</mat-option>
            <mat-option value="HEALTH">Health</mat-option>
            <mat-option value="VEHICLE">Vehicle</mat-option>
            <mat-option value="OTHER">Other</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Policy Name</mat-label><input matInput formControlName="policyName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Insurer</mat-label><input matInput formControlName="insurer"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Policy Number</mat-label><input matInput formControlName="policyNumber"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Insured Name</mat-label><input matInput formControlName="insuredName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Sum Assured (₹)</mat-label><input matInput type="number" formControlName="sumAssured"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Premium (₹)</mat-label><input matInput type="number" formControlName="premium"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Premium Frequency</mat-label>
          <mat-select formControlName="premiumFrequency">
            <mat-option value="MONTHLY">Monthly</mat-option>
            <mat-option value="QUARTERLY">Quarterly</mat-option>
            <mat-option value="SEMI_ANNUAL">Semi-Annual</mat-option>
            <mat-option value="ANNUAL">Annual</mat-option>
            <mat-option value="SINGLE">Single</mat-option>
          </mat-select>
        </mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Start Date</mat-label><input matInput type="date" formControlName="startDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>End Date</mat-label><input matInput type="date" formControlName="endDate"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Next Due Date</mat-label><input matInput type="date" formControlName="nextDueDate"></mat-form-field>
        <mat-form-field appearance="outline" style="grid-column:span 2"><mat-label>Notes</mat-label><textarea matInput formControlName="notes" rows="2"></textarea></mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Save</button>
    </mat-dialog-actions>
  `
})
export class InsuranceDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<InsuranceDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      type: [data?.type || 'LIFE', Validators.required],
      policyName: [data?.policyName || '', Validators.required],
      insurer: [data?.insurer || ''],
      policyNumber: [data?.policyNumber || ''],
      insuredName: [data?.insuredName || ''],
      sumAssured: [data?.sumAssured || 0],
      premium: [data?.premium || 0],
      premiumFrequency: [data?.premiumFrequency || 'ANNUAL'],
      startDate: [data?.startDate || null],
      endDate: [data?.endDate || null],
      nextDueDate: [data?.nextDueDate || null],
      notes: [data?.notes || ''],
      active: [data?.active !== false]
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-insurance',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, MatTableModule, MatButtonModule, MatIconModule,
    MatDialogModule, MatCardModule, MatTabsModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Insurance Policies</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add Policy</button>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:16px">
      @for (cat of categories; track cat.label) {
        <mat-card><mat-card-content style="padding:16px">
          <div style="font-size:1.1rem;font-weight:bold">{{cat.label}}</div>
          <div style="color:#666">{{getByType(cat.type).length}} policies</div>
          <div style="font-size:1rem;color:#1976d2">Cover: {{getCoverage(cat.type) | currency:'INR':'symbol-narrow':'1.0-0'}}</div>
        </mat-card-content></mat-card>
      }
    </div>
    <mat-card>
      <table mat-table [dataSource]="policies" style="width:100%">
        <ng-container matColumnDef="type"><th mat-header-cell *matHeaderCellDef>Type</th><td mat-cell *matCellDef="let r">{{r.type}}</td></ng-container>
        <ng-container matColumnDef="policyName"><th mat-header-cell *matHeaderCellDef>Policy</th><td mat-cell *matCellDef="let r">{{r.policyName}}</td></ng-container>
        <ng-container matColumnDef="insurer"><th mat-header-cell *matHeaderCellDef>Insurer</th><td mat-cell *matCellDef="let r">{{r.insurer}}</td></ng-container>
        <ng-container matColumnDef="insuredName"><th mat-header-cell *matHeaderCellDef>Insured</th><td mat-cell *matCellDef="let r">{{r.insuredName}}</td></ng-container>
        <ng-container matColumnDef="sumAssured"><th mat-header-cell *matHeaderCellDef>Sum Assured</th><td mat-cell *matCellDef="let r">{{r.sumAssured | currency:'INR':'symbol-narrow':'1.0-0'}}</td></ng-container>
        <ng-container matColumnDef="premium"><th mat-header-cell *matHeaderCellDef>Premium</th><td mat-cell *matCellDef="let r">{{r.premium | currency:'INR':'symbol-narrow':'1.0-0'}} / {{r.premiumFrequency}}</td></ng-container>
        <ng-container matColumnDef="nextDueDate"><th mat-header-cell *matHeaderCellDef>Next Due</th><td mat-cell *matCellDef="let r">{{r.nextDueDate | date:'mediumDate'}}</td></ng-container>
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
export class InsuranceComponent implements OnInit {
  policies: any[] = [];
  cols = ['type', 'policyName', 'insurer', 'insuredName', 'sumAssured', 'premium', 'nextDueDate', 'actions'];
  categories = [
    { label: 'Life Insurance', type: 'LIFE' },
    { label: 'Health Insurance', type: 'HEALTH' },
    { label: 'Vehicle Insurance', type: 'VEHICLE' }
  ];
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() { this.api.getAll<any>('insurance').subscribe(data => this.policies = data); }
  getByType(type: string) { return this.policies.filter(p => p.type === type); }
  getCoverage(type: string) { return this.getByType(type).reduce((s: number, p: any) => s + (p.sumAssured || 0), 0); }
  openDialog(item?: any) {
    const ref = this.dialog.open(InsuranceDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('insurance', item.id, result) : this.api.create('insurance', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('insurance', id).subscribe(() => this.load()); }
}
