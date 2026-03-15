import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../core/services/auth.service';

interface NavItem { label: string; icon: string; route: string; }

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive,
    MatToolbarModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule, MatMenuModule],
  template: `
    <mat-sidenav-container style="height:100vh">
      <mat-sidenav #sidenav mode="side" opened style="width:240px;padding-top:8px">
        <div style="padding:16px;background:#1976d2;color:white;margin-bottom:8px">
          <mat-icon style="vertical-align:middle;margin-right:8px">account_balance_wallet</mat-icon>
          <strong>Personal Finance</strong>
        </div>
        <mat-nav-list>
          @for (item of navItems; track item.route) {
            <a mat-list-item [routerLink]="item.route" routerLinkActive="active-link">
              <mat-icon matListItemIcon>{{item.icon}}</mat-icon>
              <span matListItemTitle>{{item.label}}</span>
            </a>
          }
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary">
          <span style="flex:1">Personal Finance Manager</span>
          <span style="margin-right:16px">{{auth.currentUser?.fullName}}</span>
          <button mat-icon-button [matMenuTriggerFor]="menu">
            <mat-icon>account_circle</mat-icon>
          </button>
          <mat-menu #menu>
            <a mat-menu-item routerLink="/settings"><mat-icon>settings</mat-icon> Settings</a>
            <button mat-menu-item (click)="auth.logout()"><mat-icon>logout</mat-icon> Logout</button>
          </mat-menu>
        </mat-toolbar>
        <div style="padding:24px">
          <router-outlet />
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`.active-link { background: rgba(25,118,210,0.1); color: #1976d2; }`]
})
export class ShellComponent {
  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Bank Accounts', icon: 'account_balance', route: '/bank-accounts' },
    { label: 'Mutual Funds', icon: 'trending_up', route: '/mutual-funds' },
    { label: 'Retirement', icon: 'savings', route: '/retirement' },
    { label: 'Gold & Bonds', icon: 'monetization_on', route: '/gold' },
    { label: 'Fixed Deposits', icon: 'lock', route: '/fixed-deposits' },
    { label: 'Insurance', icon: 'security', route: '/insurance' },
    { label: 'Transactions', icon: 'receipt_long', route: '/transactions' },
    { label: 'Charity', icon: 'volunteer_activism', route: '/charity' },
    { label: 'Members', icon: 'group', route: '/members' },
    { label: 'Reports', icon: 'bar_chart', route: '/reports' },
  ];

  constructor(public auth: AuthService) {}
}
