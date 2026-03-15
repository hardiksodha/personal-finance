import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div style="display:flex;align-items:center;justify-content:center;min-height:100vh;background:#f5f5f5">
      <mat-card style="width:380px;padding:32px">
        <div style="text-align:center;margin-bottom:24px">
          <mat-icon style="font-size:48px;width:48px;height:48px;color:#1976d2">account_balance_wallet</mat-icon>
          <h2 style="margin:8px 0">Personal Finance</h2>
          <p style="color:#666;margin:0">Sign in to manage your finances</p>
        </div>
        <form [formGroup]="form" (ngSubmit)="login()">
          <mat-form-field style="width:100%" appearance="outline">
            <mat-label>Username</mat-label>
            <input matInput formControlName="username" autocomplete="username">
            <mat-icon matPrefix>person</mat-icon>
          </mat-form-field>
          <mat-form-field style="width:100%" appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput [type]="hide ? 'password' : 'text'" formControlName="password" autocomplete="current-password">
            <mat-icon matPrefix>lock</mat-icon>
            <button mat-icon-button matSuffix type="button" (click)="hide=!hide">
              <mat-icon>{{hide ? 'visibility_off' : 'visibility'}}</mat-icon>
            </button>
          </mat-form-field>
          @if (error) {
            <p style="color:red;margin-bottom:8px">{{error}}</p>
          }
          <button mat-raised-button color="primary" style="width:100%" type="submit" [disabled]="loading || form.invalid">
            @if (loading) { <mat-spinner diameter="20" style="display:inline-block"></mat-spinner> }
            @else { Sign In }
          </button>
        </form>
      </mat-card>
    </div>
  `
})
export class LoginComponent {
  form: FormGroup;
  hide = true;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  login(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { username, password } = this.form.value;
    this.auth.login(username, password).subscribe({
      next: () => this.router.navigate(['/']),
      error: () => { this.error = 'Invalid username or password'; this.loading = false; }
    });
  }
}
