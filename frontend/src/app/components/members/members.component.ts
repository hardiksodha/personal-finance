import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  selector: 'app-member-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>{{data?.id ? 'Edit' : 'Add'}} Family Member</h2>
    <mat-dialog-content style="min-width:360px">
      <form [formGroup]="form" style="display:flex;flex-direction:column;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline"><mat-label>Name</mat-label><input matInput formControlName="name"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Relationship</mat-label>
          <mat-select formControlName="relationship">
            <mat-option value="Self">Self</mat-option>
            <mat-option value="Spouse">Spouse</mat-option>
            <mat-option value="Child">Child</mat-option>
            <mat-option value="Parent">Parent</mat-option>
            <mat-option value="Sibling">Sibling</mat-option>
            <mat-option value="Other">Other</mat-option>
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
export class MemberDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<MemberDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      name: [data?.name || '', Validators.required],
      relationship: [data?.relationship || 'Self'],
      notes: [data?.notes || '']
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule, MatCardModule],
  template: `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
      <h2>Family Members</h2>
      <button mat-raised-button color="primary" (click)="openDialog()"><mat-icon>add</mat-icon> Add Member</button>
    </div>
    <p style="color:#666">Members are used as holder names across all investment modules.</p>
    <mat-card>
      <table mat-table [dataSource]="members" style="width:100%">
        <ng-container matColumnDef="name"><th mat-header-cell *matHeaderCellDef>Name</th><td mat-cell *matCellDef="let r">{{r.name}}</td></ng-container>
        <ng-container matColumnDef="relationship"><th mat-header-cell *matHeaderCellDef>Relationship</th><td mat-cell *matCellDef="let r">{{r.relationship}}</td></ng-container>
        <ng-container matColumnDef="notes"><th mat-header-cell *matHeaderCellDef>Notes</th><td mat-cell *matCellDef="let r">{{r.notes}}</td></ng-container>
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
export class MembersComponent implements OnInit {
  members: any[] = [];
  cols = ['name', 'relationship', 'notes', 'actions'];
  constructor(private api: ApiService, private dialog: MatDialog) {}
  ngOnInit() { this.load(); }
  load() { this.api.getAll<any>('members').subscribe(data => this.members = data); }
  openDialog(item?: any) {
    const ref = this.dialog.open(MemberDialogComponent, { data: item });
    ref.afterClosed().subscribe(result => {
      if (result) (item ? this.api.update('members', item.id, result) : this.api.create('members', result)).subscribe(() => this.load());
    });
  }
  delete(id: number) { if (confirm('Delete?')) this.api.delete('members', id).subscribe(() => this.load()); }
}
