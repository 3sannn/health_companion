# Master Software Development Plan: Your WhatsApp Health Companion

**Document Version:** 1.0.0 (Constitution Aligned)  
**Author:** Chief Software Architect & CTO  
**Target Execution Model:** Solo Founder / Single Engineer  
**Development Philosophy:** One Module, One Feature, One Review, One Commit  
**Status:** Approved Master Roadmap  

---

## 1. Executive Strategy & Development Philosophy

This plan outlines the end-to-end execution roadmap for building **Your WhatsApp Health Companion (MVP Scope)**. The plan is strictly engineered for a **solo founder** to minimize operational fatigue, eliminate context switching, and guarantee production readiness within 8 to 10 weeks of focused development.

### Core Directives (Per Project Constitution)
- **Feature Isolation:** Work proceeds strictly **one module at a time**.
- **Rule-Based First:** 100% of daily vitals logging is processed deterministically via regex/rules. AI is used strictly for weekly summaries.
- **Zero Bloat Infrastructure:** Single Docker Compose setup on Ubuntu VPS running NestJS, Next.js, Postgres 16, Redis 7, and Nginx.

---

## 2. Master Phase Overview Matrix

| Phase | Core Focus | Modules Involved | Est. Time | Priority | Difficulty |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **Phase 1** | Foundation & Docker Environment | Core Workspace, Prisma, Redis | 3 - 5 Days | High | Low |
| **Phase 2** | Passwordless WhatsApp OTP Auth | `AuthModule` | 4 - 5 Days | High | Medium |
| **Phase 3** | Deterministic WhatsApp Ingestion | `WhatsAppModule` | 5 - 7 Days | Critical | Medium |
| **Phase 4** | Normalized Health Vitals Tracking | `HealthTrackerModule` | 4 - 6 Days | Critical | Medium |
| **Phase 5** | Habit Streaks & Accountability | `AccountabilityModule` | 4 - 5 Days | High | Medium |
| **Phase 6** | Dynamic Scheduler & Caregiver Alarms| `SchedulerModule`, `NotificationModule`| 6 - 8 Days | High | High |
| **Phase 7** | Async AI Weekly Digest Engine | `AIEngineModule` | 3 - 4 Days | Medium | Medium |
| **Phase 8** | Next.js Dashboard & PDF Exporter | `AnalyticsModule`, Next.js Web | 7 - 9 Days | High | High |
| **Phase 9** | Subscription Billing & Tiers | `BillingModule` (Stripe/Razorpay) | 5 - 7 Days | High | Medium |
| **Phase 10**| Production Deployment & VPS Go-Live | DevOps, Nginx, Docker, SSL | 3 - 5 Days | Critical | Medium |

---

## 3. Phase Specifications

### Phase 1: Core Foundation & Docker Environment Bootstrap

#### Objectives
Initialize repository structure, configure TypeScript environment, configure PostgreSQL schema via Prisma ORM, and instantiate Redis + BullMQ within Docker Compose.

#### Modules
- Core Workspace Bootstrap
- Database Schema Setup (`PrismaModule`)
- Cache & Queue Config (`RedisModule`, `BullMQModule`)

#### Dependencies
- Node.js 20+, Docker Desktop, PostgreSQL 16.

#### Deliverables
- Working `docker-compose.yml` local environment.
- Configured NestJS backend & Next.js 14 frontend repositories.
- Applied initial Prisma database migration (`schema.prisma`).

#### Testing
- Execute `docker compose up` and verify PostgreSQL & Redis connection health checks.

#### Acceptance Criteria
- Database migrations execute cleanly; NestJS backend successfully connects to PostgreSQL and Redis.

#### Risk
- Connection pooling issues or Docker container networking mismatches.

#### Timeline & Metrics
- **Estimated Time:** 3 – 5 Days
- **Difficulty:** Low
- **Priority:** High

---

### Phase 2: Passwordless WhatsApp OTP Authentication (`AuthModule`)

#### Objectives
Implement passwordless registration and authentication using 6-digit OTP codes dispatched directly to the user's WhatsApp number, issuing secure HttpOnly JWT cookies.

#### Modules
- `AuthModule`

#### Dependencies
- Phase 1 completion, Meta Cloud API credentials / WhatsApp Sandbox.

#### Deliverables
- `/api/v1/auth/request-otp` REST endpoint.
- `/api/v1/auth/verify-otp` REST endpoint.
- Redis OTP storage (5-minute expiration window).
- `JwtAuthGuard` middleware for protected endpoints.

#### Testing
- Unit testing OTP generation logic; Integration test for WhatsApp message dispatch and token issuance.

#### Acceptance Criteria
- User can input phone number, receive OTP in WhatsApp within 5 seconds, and log in to obtain a valid JWT session token.

#### Risk
- WhatsApp outbound message rate limits or sandbox restrictions during testing.

#### Timeline & Metrics
- **Estimated Time:** 4 – 5 Days
- **Difficulty:** Medium
- **Priority:** High

---

### Phase 3: Deterministic WhatsApp Webhook & Ingestion Engine (`WhatsAppModule`)

#### Objectives
Build Meta Webhook listener with SHA-256 signature verification and deterministic regex message parsing (`RuleBasedParserPipe`).

#### Modules
- `WhatsAppModule`

#### Dependencies
- Phase 1 & Phase 2 completion, Meta Cloud API Webhook token configuration.

#### Deliverables
- `POST /api/v1/whatsapp/webhook` endpoint with `X-Hub-Signature-256` HMAC guard.
- `RuleBasedParserPipe` regex engine (Blood Pressure, Blood Glucose, Weight, Hydration).
- BullMQ `whatsapp-incoming-queue` worker.
- Immediate Meta Webhook HTTP 200 acknowledgment (<300ms).

#### Testing
- Webhook signature verification tests; unit tests for regex parser edge cases (e.g., *"BP 120/80"*, *"Sugar 110 mg/dL"*, *"Weight 74.5kg"*).

#### Acceptance Criteria
- Meta Webhook responds HTTP 200 in <300ms; valid vitals extracted via regex without invoking OpenAI LLMs.

#### Risk
- Unhandled plain-text edge cases causing regex parser failure.

#### Timeline & Metrics
- **Estimated Time:** 5 – 7 Days
- **Difficulty:** Medium
- **Priority:** Critical

---

### Phase 4: Normalized Health Metrics Tracker (`HealthTrackerModule`)

#### Objectives
Persist parsed vitals into PostgreSQL, enforce zero raw conversation storage policy, and provide time-series retrieval queries.

#### Modules
- `HealthTrackerModule`

#### Dependencies
- Phase 3 completion (`WhatsAppModule`).

#### Deliverables
- `HealthLog` database entity service integration.
- Time-series metric aggregation queries (7-day, 30-day averages).
- Sanitized note storage (no raw message payloads stored).

#### Testing
- Integration tests ensuring database writes populate normalized columns (`numeric_val`, `secondary_val`, `unit`, `metric_type`).

#### Acceptance Criteria
- Health vitals successfully stored; raw message text explicitly discarded; queries execute in <10ms.

#### Risk
- Index missing on `(user_id, recorded_at DESC)` leading to query slowdowns.

#### Timeline & Metrics
- **Estimated Time:** 4 – 6 Days
- **Difficulty:** Medium
- **Priority:** Critical

---

### Phase 5: Habit Streaks & Accountability Engine (`AccountabilityModule`)

#### Objectives
Implement daily habit streak counters (`HabitStreak`), milestone celebrations, and WhatsApp streak badges to drive user consistency.

#### Modules
- `AccountabilityModule`

#### Dependencies
- Phase 4 completion (`HealthTrackerModule`).

#### Deliverables
- `HabitStreak` entity management (tracking `current_streak`, `longest_streak`).
- Milestone celebration logic (7-day, 30-day, 90-day badges).
- WhatsApp automated badge message dispatches (e.g., *"🔥 7-Day Streak Active!"*).

#### Testing
- Unit tests verifying streak calculations for consecutive days, same-day logging, and missed day resets.

#### Acceptance Criteria
- Daily logs accurately update active streaks; missed days reset counter cleanly; users receive milestone messages in WhatsApp.

#### Risk
- Timezone boundary mismatches causing incorrect streak resets.

#### Timeline & Metrics
- **Estimated Time:** 4 – 5 Days
- **Difficulty:** Medium
- **Priority:** High

---

### Phase 6: Dynamic Scheduler & Caregiver Reminder Engine (`SchedulerModule` & `NotificationModule`)

#### Objectives
Build timezone-aware medication reminder alarms using BullMQ delayed queues and dispatch interactive WhatsApp messages with caregiver escalation on missed doses.

#### Modules
- `SchedulerModule`
- `NotificationModule`

#### Dependencies
- Phase 3 & Phase 5 completion.

#### Deliverables
- BullMQ `scheduler-reminder-queue` delayed job engine.
- WhatsApp Interactive Template message dispatch (`[ Taken ]` / `[ Snooze 15m ]`).
- 2-Hour unacknowledged dose timeout monitor.
- Caregiver WhatsApp alert escalation dispatch.

#### Testing
- Integration tests simulating reminder job triggers, button callbacks, and 2-hour timeout caregiver escalation.

#### Acceptance Criteria
- Interactive reminders delivered at user's local time; button selection updates status to `TAKEN`; unacknowledged doses alert caregivers within 120s of timeout.

#### Risk
- Redis memory growth due to stale delayed jobs.

#### Timeline & Metrics
- **Estimated Time:** 6 – 8 Days
- **Difficulty:** High
- **Priority:** High

---

### Phase 7: Asynchronous AI Weekly Digest Engine (`AIEngineModule`)

#### Objectives
Implement Sunday weekly health summary generation using OpenAI API (`gpt-4o-mini`) with mandatory non-medical advice disclaimers.

#### Modules
- `AIEngineModule`

#### Dependencies
- Phase 4 & Phase 5 completion.

#### Deliverables
- BullMQ `ai-insights-queue` worker.
- OpenAI API prompt orchestrator with PII anonymization.
- Automated medical disclaimer appender.
- Weekly digest delivery via WhatsApp.

#### Testing
- Unit test for PII anonymization before LLM call; end-to-end test for weekly digest delivery.

#### Acceptance Criteria
- AI digests generated asynchronously on Sundays; zero PII sent to OpenAI; medical disclaimers appended to 100% of outputs.

#### Risk
- OpenAI API latency or rate limits during batch Sunday runs.

#### Timeline & Metrics
- **Estimated Time:** 3 – 4 Days
- **Difficulty:** Medium
- **Priority:** Medium

---

### Phase 8: Next.js Web Dashboard & Doctor PDF Exporter (`AnalyticsModule` & Web Frontend)

#### Objectives
Develop responsive Next.js web portal featuring vital trend charts, habit streak displays, profile management, and printable Doctor PDF report generation.

#### Modules
- `AnalyticsModule`
- Next.js Web Portal (`frontend/`)

#### Dependencies
- Phase 2, Phase 4, & Phase 5 completion.

#### Deliverables
- Reusable React components (Recharts vital trends, Tailwind CSS styling).
- Passwordless OTP login views.
- Server-side PDF report generator (Puppeteer or PDFKit streaming engine).

#### Testing
- End-to-end browser testing for dashboard navigation; PDF generation formatting validation.

#### Acceptance Criteria
- Dashboard renders health trends seamlessly on desktop and mobile browsers; PDF exports generate in <2.5 seconds.

#### Risk
- Puppeteer memory consumption on small VPS instances.

#### Timeline & Metrics
- **Estimated Time:** 7 – 9 Days
- **Difficulty:** High
- **Priority:** High

---

### Phase 9: Subscription Billing & Tier Enforcement (`BillingModule`)

#### Objectives
Integrate Stripe / Razorpay checkout sessions, handle recurring subscription webhooks, and enforce plan feature limits (Free, Pro, Family).

#### Modules
- `BillingModule`

#### Dependencies
- Phase 8 completion.

#### Deliverables
- `POST /api/v1/billing/checkout` endpoint.
- Webhook processor for `invoice.paid` and `customer.subscription.deleted`.
- Feature limit guards (e.g., max 2 schedules on Free Plan).

#### Testing
- Webhook testing using Stripe CLI simulator; verification of plan upgrades and limit enforcement.

#### Acceptance Criteria
- Payments upgrade user tier instantly; webhook events process reliably; plan limits enforced across backend.

#### Risk
- Unhandled subscription edge cases (e.g., payment grace period, card declines).

#### Timeline & Metrics
- **Estimated Time:** 5 – 7 Days
- **Difficulty:** Medium
- **Priority:** High

---

### Phase 10: Production VPS Deployment & Go-Live

#### Objectives
Deploy Docker Compose stack to Ubuntu VPS, configure Nginx reverse proxy with TLS 1.3 Let's Encrypt SSL certificates, set up automated daily PostgreSQL S3 backups, and launch MVP.

#### Modules
- Production DevOps & Infrastructure (`infra/`)

#### Dependencies
- Completion of Phases 1 through 9.

#### Deliverables
- Production `docker-compose.prod.yml`.
- Nginx configuration with rate limiting and SSL termination.
- Daily automated S3 database backup shell script.
- Health monitoring uptime checks.

#### Testing
- Live staging testing on VPS; load testing Meta Webhook receiver up to 100 concurrent requests/sec.

#### Acceptance Criteria
- SSL A+ rating on SSLLabs; system running stably under $40/month hosting budget; Meta Webhooks verified in production.

#### Risk
- DNS propagation delays or SSL renewal failures.

#### Timeline & Metrics
- **Estimated Time:** 3 – 5 Days
- **Difficulty:** Medium
- **Priority:** Critical

---

## 4. Total Roadmap Timeline & Resource Summary

- **Total Cumulative Estimated Time:** 47 – 63 Days (~7 to 9 Weeks)
- **Target Hosting Expense:** ~$30/month (Ubuntu VPS + S3 Backup)
- **Target Developer Allocation:** 1 Solo Founder / Full-Stack Engineer
- **Next Action:** Initiate **Phase 1** workspace bootstrap & Docker environment verification.
