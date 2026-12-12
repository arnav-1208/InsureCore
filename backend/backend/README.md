# InsureCore Backend

Node.js + Express REST API, PostgreSQL, Redis service container, and Python FastAPI premium/analytics service.

## Requirements
Docker Desktop with Compose, Node.js 20+ (for optional local development), Python 3.11+ (for optional analytics tests).

## Start backend
From this `backend` directory:
```bash
docker compose up --build -d
docker compose ps
```
Seed the synthetic demo dataset:
```bash
docker compose exec api node src/seed.js
```
Health checks:
- API: http://localhost:5000/health
- Analytics: http://localhost:8001/health
- FastAPI docs: http://localhost:8001/docs

## Demo logins
All demo accounts use `Demo@123`:
- `admin@insurecore.demo`
- `agent@insurecore.demo`
- `underwriter@insurecore.demo`
- `claims_officer@insurecore.demo`
- `finance_officer@insurecore.demo`

Seed creates 500 synthetic policyholder accounts and a large set of policies, quotes, claims, payments and support tickets. Demo customer emails are `customer0001@demo.insurecore.test` etc. These are synthetic records, not real people.

## Run frontend separately
Extract `InsureCore-Frontend.zip`, then:
```bash
cd frontend
copy .env.example .env.local
npm install
npm run dev
```
Open http://localhost:3000. (On PowerShell, `Copy-Item .env.example .env.local`.)

## Local API development
```bash
cd api
npm install
copy .env.example .env
npm run dev
```
Use a local PostgreSQL instance with the schema in `database/schema.sql` applied. The Docker Compose method is recommended.

## Important limitations / security
This is an educational demonstration platform using synthetic data. Payment, identity verification, object storage, SMS/email delivery, and real insurer integrations are not live. Claim submission checks ownership, active policy and duplicate open claims. Staff can move claims through submitted → under_review → approved/rejected → settled using PATCH /api/claims/:claimNumber/status. Settlement runs in a database transaction and creates a unique settlement reference; important decisions are recorded in audit_events and the admin-only GET /api/audit endpoint. Uploaded evidence storage and immutable audit events are planned extension points, not completed integrations. Change all local credentials and JWT secrets before any internet deployment. Do not use real customer documents or financial data.
