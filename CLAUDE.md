# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project: Personal Finance Management System

Full-stack personal finance tracker. Spring Boot backend + Angular 17 frontend.

## Commands

### Backend
```bash
export PATH="/c/Users/hardi/tools/apache-maven-3.9.6/bin:$PATH"
cd backend
mvn spring-boot:run          # Run dev server on port 8080
mvn clean package -DskipTests  # Build JAR
```

### Frontend
```bash
cd frontend
npx ng serve                  # Dev server on port 4200
npx ng build --configuration=development  # Dev build
```

## Architecture

### Backend (Spring Boot 3.2.3, Java 17)
- **No Lombok** — all entities use explicit getters/setters
- **H2 file-based DB** at `./data/personalfinancedb` — data persists between restarts
- **JWT auth** (jjwt 0.11.5) — default admin: `admin/admin`
- **Modules**: User, Member, BankAccount, RetirementAccount, MutualFund, GoldInvestment, FixedDeposit, InsurancePolicy, Transaction, Charity
- DataInitializer creates admin user on first start if not present

### Frontend (Angular 17 standalone components)
- Angular Material 17 for UI components
- ng2-charts 5 + Chart.js 4 for charts
- JWT stored in localStorage, attached via HttpInterceptor
- Shell component provides sidenav layout; all routes are lazy-loaded
- `ApiService` provides generic CRUD helpers; components use it directly

### Key endpoints
- `POST /api/auth/login` — returns JWT token
- `POST /api/auth/change-password` — requires auth
- `GET /api/dashboard/summary` — aggregated net worth + allocations
- `GET /api/transactions/summary/category?type=EXPENSE&year=2025`
- `GET /api/fixed-deposits/maturing/{months}`
- All modules: `/api/{bank-accounts,retirement,mutual-funds,gold,fixed-deposits,insurance,transactions,charity,members}`

## Design Decisions
- **Members** are configurable family members — no hardcoded names
- **Transactions** track both income and expenses with month/year indexing for fast monthly queries
- **Asset allocation** computed dynamically in DashboardService from all investment modules
