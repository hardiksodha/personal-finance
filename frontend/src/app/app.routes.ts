import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./components/login/login.component').then(m => m.LoginComponent) },
  {
    path: '',
    loadComponent: () => import('./components/shell/shell.component').then(m => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'bank-accounts', loadComponent: () => import('./components/bank-accounts/bank-accounts.component').then(m => m.BankAccountsComponent) },
      { path: 'retirement', loadComponent: () => import('./components/retirement/retirement.component').then(m => m.RetirementComponent) },
      { path: 'mutual-funds', loadComponent: () => import('./components/mutual-funds/mutual-funds.component').then(m => m.MutualFundsComponent) },
      { path: 'gold', loadComponent: () => import('./components/gold/gold.component').then(m => m.GoldComponent) },
      { path: 'fixed-deposits', loadComponent: () => import('./components/fixed-deposits/fixed-deposits.component').then(m => m.FixedDepositsComponent) },
      { path: 'insurance', loadComponent: () => import('./components/insurance/insurance.component').then(m => m.InsuranceComponent) },
      { path: 'transactions', loadComponent: () => import('./components/transactions/transactions.component').then(m => m.TransactionsComponent) },
      { path: 'charity', loadComponent: () => import('./components/charity/charity.component').then(m => m.CharityComponent) },
      { path: 'members', loadComponent: () => import('./components/members/members.component').then(m => m.MembersComponent) },
      { path: 'reports', loadComponent: () => import('./components/reports/reports.component').then(m => m.ReportsComponent) },
      { path: 'settings', loadComponent: () => import('./components/settings/settings.component').then(m => m.SettingsComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
];
