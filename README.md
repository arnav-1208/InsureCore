# InsureCore
### Full-Stack Insurance Management Platform

InsureCore is a full-stack insurance management platform designed to simplify insurance operations through centralized policy administration, customer management, quotation processing, claims handling, payment tracking, and analytics.

The platform provides role-based access for administrators, agents, underwriters, claims officers, finance officers, and policyholders.

> **Project type:** Educational / Demonstration Project  
> **Repository:** https://github.com/arnav-1208/InsureCore

---

## 1. Project Overview

Insurance organizations manage multiple operational activities, including customer information, policy records, insurance quotations, claims, payments, and support requests.

InsureCore provides a centralized web-based platform for managing these activities through a modern frontend and a separate backend API.

The project follows a modular architecture with:
- Next.js frontend application.
- Node.js and Express REST API.
- Python FastAPI analytics service.
- PostgreSQL relational database.
- Redis service.
- Docker Compose-based deployment.

The application uses synthetic demonstration records and is intended for learning, demonstration, and software engineering evaluation.

## 2. Key Features

### Authentication and Access Management
- User login and registration.
- JWT-based authentication.
- Role-based authorization.
- Separate access levels for staff and policyholders.

### Customer Management
- Customer information management.
- Customer records and policy counts.
- Customer listing for authorized staff.

### Policy Management
- Policy listing.
- Policy status information.
- Premium and renewal information.

### Quotation Management
- Insurance quotation creation.
- Premium calculation based on product, sum insured, and age.
- Quotation status tracking.

### Claims Management
- Claim submission.
- Claim status tracking.
- Claim review and approval workflow.
- Claim rejection and settlement status transitions.
- Audit event recording for claim status changes.

### Payment Management
- Payment record listing.
- Payment status tracking.
- Claim settlement records.

### Analytics Dashboard
- Active policy statistics.
- Open claim statistics.
- Pending quotation statistics.
- Premium volume.
- Customer and claim totals.

### Support and Settings
- Support ticket listing.
- Account settings interface.

## 3. User Roles

| Role | Responsibilities |
|---|---|
| Admin | Administrative access and overall management |
| Agent | Customer and insurance operations |
| Underwriter | Underwriting and claim review permissions |
| Claims Officer | Claim processing and review |
| Finance Officer | Financial and payment operations |
| Policyholder | Personal policies, quotations and claims |

Access is controlled through backend authentication and authorization middleware.

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, React 18 |
| Programming Language | TypeScript, JavaScript |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Analytics Service | Python, FastAPI |
| Database | PostgreSQL 16 |
| Cache / Service | Redis 7 |
| Authentication | JWT, bcrypt |
| Validation | Zod |
| API | REST API |
| Containerization | Docker |
| Orchestration | Docker Compose |
| Version Control | Git and GitHub |

## 5. System Architecture

InsureCore uses a modular full-stack architecture.

```mermaid
flowchart TB
    U[Users and Staff] --> FE[Next.js Frontend]
    FE --> API[Node.js Express REST API]
    API --> AUTH[JWT Authentication]
    API --> DB[(PostgreSQL Database)]
    API --> REDIS[(Redis Service)]
    API --> ANALYTICS[Python FastAPI Analytics]
    ANALYTICS --> DB
```

### Architecture Components

1. **Frontend:** Provides the user interface, navigation, forms, dashboards, and management pages.
2. **Backend API:** Handles authentication, authorization, business logic, and database operations.
3. **PostgreSQL:** Stores users, policies, quotes, claims, payments, support tickets, and audit events.
4. **Redis:** Included as a supporting infrastructure service.
5. **Analytics:** Separate Python FastAPI service for analytics functionality.
6. **Docker Compose:** Coordinates the backend infrastructure services.

## 6. Data Flow Diagram (DFD)

### DFD Level 0 — Context Diagram

```mermaid
flowchart LR
    A[Administrator] -->|Management Requests| S((InsureCore))
    G[Agent] -->|Customer and Policy Operations| S
    P[Policyholder] -->|Quotes and Claims| S
    C[Claims Officer] -->|Claim Decisions| S
    F[Finance Officer] -->|Payment Operations| S
    S -->|Reports and Records| A
    S -->|Policy Information| G
    S -->|Personal Records| P
    S -->|Claim Information| C
    S -->|Payment Information| F
```

### DFD Level 1 — Internal Processes

```mermaid
flowchart TB
    U[Users] --> P1((1. Authentication))
    P1 --> D1[(Users Database)]
    U --> P2((2. Policy Management))
    U --> P3((3. Quotation Management))
    U --> P4((4. Claims Processing))
    U --> P5((5. Payment Management))
    P2 --> D2[(Policies)]
    P3 --> D3[(Quotes)]
    P4 --> D4[(Claims)]
    P5 --> D5[(Payments)]
    P4 --> D6[(Audit Events)]
    D1 --> P6((6. Analytics))
    D2 --> P6
    D3 --> P6
    D4 --> P6
    D5 --> P6
    P6 --> R[Dashboard and Reports]
```

## 7. Database Design and ER Diagram

The PostgreSQL database contains the following main tables:

- users
- policies
- quotes
- claims
- payments
- support_tickets
- audit_events

### ER Diagram

```mermaid
erDiagram
    USERS ||--o{ POLICIES : owns
    USERS ||--o{ QUOTES : requests
    USERS ||--o{ CLAIMS : submits
    USERS ||--o{ PAYMENTS : makes
    USERS ||--o{ SUPPORT_TICKETS : creates
    USERS ||--o{ AUDIT_EVENTS : performs

    USERS {
        int id PK
        string name
        string email
        string password_hash
        string phone
        string role
        datetime created_at
    }

    POLICIES {
        int id PK
        int user_id FK
        string policy_number
        string product_name
        decimal annual_premium
        string status
    }

    QUOTES {
        int id PK
        int user_id FK
        string quote_number
        string product_name
        decimal sum_insured
        decimal premium
        string status
    }

    CLAIMS {
        int id PK
        int user_id FK
        string claim_number
        string policy_number
        string claim_type
        decimal claimed_amount
        string status
    }

    PAYMENTS {
        int id PK
        int user_id FK
        string reference
        string type
        decimal amount
        string status
    }

    SUPPORT_TICKETS {
        int id PK
        int user_id FK
        string ticket_number
        string subject
        string priority
        string status
    }

    AUDIT_EVENTS {
        int id PK
        int actor_user_id FK
        string entity_type
        string action
        json details
    }
```

*Note: This is a high-level logical ER representation. Refer to `backend/backend/database/schema.sql` for the actual database definitions.*

## 8. Project Directory Structure

```text
InsureCore/
│
├── frontend/
│   └── frontend/
│       ├── src/
│       │   ├── app/
│       │   │   ├── analytics/
│       │   │   ├── claims/
│       │   │   ├── customers/
│       │   │   ├── dashboard/
│       │   │   ├── login/
│       │   │   ├── payments/
│       │   │   ├── policies/
│       │   │   ├── quotes/
│       │   │   ├── settings/
│       │   │   └── support/
│       │   ├── components/
│       │   └── lib/
│       ├── package.json
│       └── .env.example
│
├── backend/
│   └── backend/
│       ├── api/
│       │   ├── src/
│       │   ├── test/
│       │   └── Dockerfile
│       ├── analytics/
│       │   ├── app/
│       │   └── Dockerfile
│       ├── database/
│       │   └── schema.sql
│       ├── .github/
│       │   └── workflows/
│       ├── docker-compose.yml
│       └── README.md
│
├── .gitignore
└── QUICK-START.txt
```

## 9. Installation and Setup

### Prerequisites

Install the following software:

- Node.js and npm
- Docker Desktop
- Git
- PowerShell

### Step 1 — Clone Repository

```bash
git clone https://github.com/arnav-1208/InsureCore.git
cd InsureCore
```

### Step 2 — Start Backend Services

```powershell
cd backend/backend
docker compose up --build -d
```

### Step 3 — Check Containers

```powershell
docker compose ps
```

### Step 4 — Seed Demonstration Data

For a fresh database only:

```powershell
docker compose exec api node src/seed.js
```

Do not run the seed script repeatedly against an existing database unless its duplicate-data behavior has been checked.

### Step 5 — Configure Frontend

Open a new terminal:

```powershell
cd frontend/frontend
Copy-Item .env.example .env.local
```

Set the API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:15000/api
```

The example host port above corresponds to the supplied local Docker configuration. If you change the API port, update this URL accordingly.

### Step 6 — Install Dependencies

```powershell
npm install
```

### Step 7 — Run Frontend

```powershell
npm run dev -- -p 3002
```

### Step 8 — Open Application

Frontend: http://localhost:3002

Backend health endpoint: http://localhost:15000/health

## 10. Demo Credentials

All demonstration accounts use synthetic data.

| Role | Email | Password |
|---|---|---|
| Admin | admin@insurecore.demo | Demo@123 |
| Agent | agent@insurecore.demo | Demo@123 |
| Underwriter | underwriter@insurecore.demo | Demo@123 |
| Claims Officer | claims_officer@insurecore.demo | Demo@123 |
| Finance Officer | finance_officer@insurecore.demo | Demo@123 |

New registrations receive the policyholder role.

**Security note:** These credentials are for local demonstration only. Never use them in production.

## 11. API Modules

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/signup` | User registration |
| GET | `/api/auth/me` | Current user profile |
| GET | `/api/policies` | Policy records |
| GET | `/api/quotes` | Quotation records |
| POST | `/api/quotes` | Create quotation |
| GET | `/api/claims` | Claim records |
| POST | `/api/claims` | Submit claim |
| PATCH | `/api/claims/:claimNumber/status` | Update claim status |
| GET | `/api/customers` | Customer records |
| GET | `/api/payments` | Payment records |
| GET | `/api/support` | Support tickets |
| GET | `/api/analytics/summary` | Dashboard summary |
| GET | `/api/audit` | Audit events |

Protected endpoints require JWT authentication. Some endpoints also require specific staff roles.

## 12. Testing

The project includes backend smoke-test and analytics test files.

Backend test commands:

```powershell
cd backend/backend/api
npm install
npm test
```

Analytics tests:

```powershell
cd backend/backend/analytics
pip install -r requirements.txt
pytest
```

Verify the backend health endpoint:

```powershell
Invoke-RestMethod http://localhost:15000/health
```

## 13. Current Demonstration Dataset

The local demonstration database was populated with synthetic records.

| Entity | Records |
|---|---:|
| Users | 505 |
| Policyholders | 500 |
| Policies | 833 |
| Claims | 500 |
| Quotes | 170 |
| Payments | 499 |

These figures describe the demonstrated local database state and may change when records are created or updated.

## 14. Security Considerations

- Passwords are stored as bcrypt hashes.
- JWT authentication is used for protected API requests.
- Role-based authorization is enforced on protected endpoints.
- Request validation uses Zod.
- Helmet security middleware is enabled.
- Authentication routes use rate limiting.
- Environment files and local secrets should not be committed to GitHub.

**Production readiness:** This is an educational demonstration project, not a production-ready insurance or payment platform. Production deployment requires additional security review, integrations, monitoring, backups, and operational controls.

## 15. Future Enhancements

- Production-grade payment gateway integration.
- Document and evidence storage.
- Email and SMS notifications.
- Policy endorsement and renewal workflows.
- Advanced claims investigation.
- Detailed reporting and export functionality.
- Automated integration and end-to-end testing.
- Production deployment and monitoring.

## 16. Author and Repository

**Project:** InsureCore — Insurance Management Platform

**GitHub:** https://github.com/arnav-1208/InsureCore

---

*Built as a full-stack software engineering demonstration project using Next.js, Node.js, Python, PostgreSQL, Redis, and Docker.*
