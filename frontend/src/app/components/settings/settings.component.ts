import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-user-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule],
  template: `
    <h2 mat-dialog-title>Create User</h2>
    <mat-dialog-content style="min-width:360px">
      <form [formGroup]="form" style="display:flex;flex-direction:column;gap:12px;padding:8px 0">
        <mat-form-field appearance="outline"><mat-label>Username</mat-label><input matInput formControlName="username"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Full Name</mat-label><input matInput formControlName="fullName"></mat-form-field>
        <mat-form-field appearance="outline"><mat-label>Password</mat-label><input matInput type="password" formControlName="password"></mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Role</mat-label>
          <mat-select formControlName="role">
            <mat-option value="USER">User</mat-option>
            <mat-option value="ADMIN">Admin</mat-option>
          </mat-select>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="save()" [disabled]="form.invalid">Create</button>
    </mat-dialog-actions>
  `
})
export class UserDialogComponent {
  form: FormGroup;
  constructor(private fb: FormBuilder, public dialogRef: MatDialogRef<UserDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: any) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      fullName: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(4)]],
      role: ['USER']
    });
  }
  save() { this.dialogRef.close(this.form.value); }
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatFormFieldModule,
    MatInputModule, MatSelectModule, MatIconModule, MatDialogModule, MatTableModule, MatSnackBarModule],
  template: `
    <h2>Settings</h2>

    <!-- Change Password -->
    <mat-card style="margin-bottom:24px">
      <mat-card-header><mat-card-title>Change Password</mat-card-title></mat-card-header>
      <mat-card-content>
        <form [formGroup]="pwForm" (ngSubmit)="changePassword()" style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap;padding:16px 0">
          <mat-form-field appearance="outline">
            <mat-label>Current Password</mat-label>
            <input matInput type="password" formControlName="currentPassword">
          </mat-form-field>
          <mat-form-field appearance="outline">
            <mat-label>New Password</mat-label>
            <input matInput type="password" formControlName="newPassword">
          </mat-form-field>
          <button mat-raised-button color="primary" type="submit" [disabled]="pwForm.invalid" style="margin-top:4px">
            <mat-icon>lock_reset</mat-icon> Change Password
          </button>
        </form>
        @if (pwMessage) { <p [style.color]="pwError ? 'red' : 'green'">{{pwMessage}}</p> }
      </mat-card-content>
    </mat-card>

    <!-- User Management (admin only) -->
    @if (auth.isAdmin) {
      <mat-card>
        <mat-card-header>
          <mat-card-title>User Management</mat-card-title>
          <div style="flex:1"></div>
          <button mat-raised-button color="primary" (click)="openUserDialog()"><mat-icon>add</mat-icon> Add User</button>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="users" style="width:100%">
            <ng-container matColumnDef="username"><th mat-header-cell *matHeaderCellDef>Username</th><td mat-cell *matCellDef="let r">{{r.username}}</td></ng-container>
            <ng-container matColumnDef="fullName"><th mat-header-cell *matHeaderCellDef>Full Name</th><td mat-cell *matCellDef="let r">{{r.fullName}}</td></ng-container>
            <ng-container matColumnDef="role"><th mat-header-cell *matHeaderCellDef>Role</th><td mat-cell *matCellDef="let r">{{r.role}}</td></ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let r">
                <button mat-icon-button color="warn" (click)="deleteUser(r.id)" [disabled]="r.username === auth.currentUser?.username">
                  <mat-icon>delete</mat-icon>
                </button>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="userCols"></tr>
            <tr mat-row *matRowDef="let row; columns: userCols;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    }
  `
})
export class SettingsComponent implements OnInit {
  pwForm: FormGroup;
  pwMessage = ''; pwError = false;
  users: any[] = [];
  userCols = ['username', 'fullName', 'role', 'actions'];

  constructor(public auth: AuthService, private fb: FormBuilder, private dialog: MatDialog, private snack: MatSnackBar) {
    this.pwForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  ngOnInit() { if (this.auth.isAdmin) this.loadUsers(); }

  loadUsers() { this.auth.getUsers().subscribe(data => this.users = data); }

  changePassword() {
    const { currentPassword, newPassword } = this.pwForm.value;
    this.auth.changePassword(currentPassword, newPassword).subscribe({
      next: () => { this.pwMessage = 'Password changed successfully!'; this.pwError = false; this.pwForm.reset(); },
      error: (e) => { this.pwMessage = e.error?.message || 'Failed to change password'; this.pwError = true; }
    });
  }

  openUserDialog() {
    const ref = this.dialog.open(UserDialogComponent, { data: {} });
    ref.afterClosed().subscribe(result => {
      if (result) this.auth.createUser(result).subscribe({ next: () => this.loadUsers(), error: (e) => this.snack.open(e.error?.message || 'Error', 'Close', { duration: 3000 }) });
    });
  }

  deleteUser(id: number) {
    if (confirm('Delete user?')) this.auth.deleteUser(id).subscribe(() => this.loadUsers());
  }
}
