# Enterprise System Architecture Specification: Your WhatsApp Health Companion

**Document Version:** 2.0.0 (Constitution Aligned)  
**Author:** Chief Software Architect & CTO  
**Target Scale:** 0 to 100,000 Active Users  
**Target Infrastructure Budget:** $20 – $40 / month (Initial VPS), max $150 – $220 / month (100k Users)  
**Status:** Approved v2.0 Architecture Blueprint  

---

## 1. Architectural Principles (Per Project Constitution)

This system is built as a **Modular Monolith** optimized for a single developer operating a high-performance, low-cost SaaS application capable of scaling to 100,000 active users.

### Key Architectural Directives
- **Architecture Style:** **Modular Monolith** (NestJS backend engine + Next.js web portal).
- **Core Product Model:** WhatsApp-First Health Accountability Platform (Selling consistency, streaks, and accountability).
- **Message Processing:** **Rule-Based Regex & Pattern Pipe** for sub-second logging and zero LLM token waste.
- **AI Rule Enforcement:** OpenAI API is reserved strictly for asynchronous weekly digests and personal insights.
- **Zero Raw Conversation Storage:** Raw text payloads are discarded after processing; only normalized metric values and summaries are saved.
- **Infrastructure:** Docker Compose on Ubuntu VPS with Nginx reverse proxy.

---

## 2. System Topology

```
                                    ┌─────────────────────────────────────────────────────────┐
                                    │                     Clients & Gateways                  │
                                    └────────────────────────────┬────────────────────────────┘
                                                                 │
                                ┌────────────────────────────────┴────────────────────────────────┐
                                │                                                                 │
                                ▼                                                                 ▼
                   ┌─────────────────────────┐                                       ┌─────────────────────────┐
                   │    WhatsApp Platform    │                                       │   Next.js Web Portal    │
                   │    (Meta Cloud API)     │                                       │  (Dashboard & Billing)  │
                   └────────────┬────────────┘                                       └────────────┬────────────┘
                                │                                                                 │
                                │ Webhook POST                                                    │ REST API / HTTPS
                                ▼                                                                 ▼
                   ┌──────────────────────────────────────────────────────────────────────────────────────────────┐
                   │                                Nginx Reverse Proxy & SSL Layer                               │
                   └────────────────────────────────────────────┬─────────────────────────────────────────────────┘
                                                                │
                                                                ▼
                   ┌──────────────────────────────────────────────────────────────────────────────────────────────┐
                   │                                NestJS Modular Monolith Container                             │
                   │                                                                                              │
                   │  ┌────────────────────────┐   ┌────────────────────────┐   ┌──────────────────────────────┐  │
                   │  │       AuthModule       │   │     WhatsAppModule     │   │      HealthTrackerModule     │  │
                   │  └────────────────────────┘   └────────────────────────┘   └──────────────────────────────┘  │
                   │  ┌────────────────────────┐   ┌────────────────────────┐   ┌──────────────────────────────┐  │
                   │  │  AccountabilityModule  │   │    SchedulerModule     │   │        AIEngineModule        │  │
                   │  └────────────────────────┘   └────────────────────────┘   └──────────────────────────────┘  │
                   │  ┌────────────────────────┐   ┌────────────────────────┐                                     │
                   │  │     BillingModule      │   │    AnalyticsModule     │                                     │
                   │  └────────────────────────┘   └────────────────────────┘                                     │
                   └──────────────┬─────────────────────────────┬──────────────────────────────┬──────────────────┘
                                  │                             │                              │
                                  ▼                             ▼                              ▼
                         ┌─────────────────┐           ┌─────────────────┐            ┌──────────────────┐
                         │   PostgreSQL    │           │      Redis      │            │  External APIs   │
                         │  (Prisma ORM)   │           │    (BullMQ)     │            │ (Stripe/OpenAI)  │
                         └─────────────────┘           └─────────────────┘            └──────────────────┘
```

---

## 3. Core Domain Modules

| Module Name | Primary Responsibilities | Constitution Alignment |
| :--- | :--- | :--- |
| **`AuthModule`** | WhatsApp OTP generation, JWT session cookies, passwordless authentication. | Removes login friction. |
| **`WhatsAppModule`** | Webhook verification (`X-Hub-Signature-256`), rule-based regex parsing, outbound dispatches. | **Rule-Based First** (No LLM calls for daily logging). |
| **`HealthTrackerModule`** | Normalized vitals logging (BP, Sugar, Weight, Hydration), time-series storage. | Stores zero raw message text. |
| **`AccountabilityModule`** | Daily habit streaks (`HabitStreak`), consistency tracking, milestone badges, caregiver escalation. | Core product value driver. |
| **`SchedulerModule`** | BullMQ cron queues, dynamic reminder alarms, timezone offset processing. | Sub-second reminder triggers. |
| **`AIEngineModule`** | Async weekly trend digests, prompt sanitization, non-medical disclaimer insertion. | Used strictly for weekly insights. |
| **`BillingModule`** | Stripe & Razorpay checkout, subscription webhooks, family plan seats. | Low maintenance overhead. |
| **`AnalyticsModule`** | Dashboard chart visualizers, PDF doctor report generator (Puppeteer/PDFKit). | Value-add for doctor visits. |

---

## 4. Master Folder Structure

```
health_companion/
├── docker-compose.yml
├── docs/
│   ├── 00_PROJECT_CONSTITUTION.md
│   ├── 01_Vision.md
│   ├── 02_PRD.md
│   ├── 03_User_Flows.md
│   ├── 04_System_Architecture.md
│   ├── 05_Database.md
│   ├── 06_API.md
│   └── 07_Architecture_Review.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── prisma/
│   │   └── schema.prisma
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       └── modules/
│           ├── auth/
│           ├── whatsapp/
│           │   ├── pipes/
│           │   │   └── rule-based-parser.pipe.ts
│           │   └── whatsapp.module.ts
│           ├── health-tracker/
│           ├── accountability/
│           ├── scheduler/
│           ├── ai-engine/
│           ├── billing/
│           └── analytics/
└── frontend/
    ├── Dockerfile
    ├── package.json
    └── src/
        └── app/
```

---

## 5. Rule-Based Ingestion Architecture (Zero LLM Overhead)

```
┌─────────────────────────┐
│ Incoming WhatsApp Text  │ (e.g., "BP 120/80")
└────────────┬────────────┘
             │
             │ Meta Webhook POST Request
             ▼
┌─────────────────────────┐
│  WhatsAppController     │ Verify X-Hub-Signature-256
└────────────┬────────────┘
             │
             │ Enqueue BullMQ 'whatsapp-incoming'
             ▼
┌─────────────────────────┐
│  RuleBasedParserPipe    │ Deterministic Regex Matchers (BP, Sugar, Weight, Water)
└────────────┬────────────┘
             │
             │ Extracted Numeric Values & Metric Enum
             ▼
┌─────────────────────────┐
│  HealthTrackerService   │ Inserts into health_logs table (No raw text stored)
└────────────┬────────────┘
             │
             │ Triggers Streak Increment
             ▼
┌─────────────────────────┐
│  AccountabilityService  │ Updates habit_streaks & dispatches WhatsApp Badge Confirmation
└─────────────────────────┘
```

---

## 6. Background Queue Workers (BullMQ + Redis)

1. **`whatsapp-incoming-queue`:** Processes incoming webhooks via `RuleBasedParserPipe`. Concurrency: 10.
2. **`whatsapp-outbound-queue`:** Rate-limited outbound message dispatches. Concurrency: 5.
3. **`scheduler-reminder-queue`:** Handles dynamic medication and hydration alarms. Concurrency: 10.
4. **`ai-insights-queue`:** Executes asynchronous Sunday weekly digests. Concurrency: 2.

---

## 7. Database Layer (PostgreSQL + Prisma)

- **Zero Conversation Text Storage Policy:** `health_logs` contains only numeric values, metric types, units, and timestamps.
- **Connection Pooling:** Managed via Prisma Client connection pooling (`connection_limit=20`).
- **Time-Series Indexing:** Index on `health_logs(user_id, recorded_at DESC)`.

---

## 8. Scalability & Hosting Cost Strategy

- **Phase 1 (0 to 10k users):** Single $30/mo Ubuntu VPS (4 vCPU, 8 GB RAM) running Docker Compose (NestJS, Next.js, Postgres 16, Redis 7, Nginx).
- **Phase 2 (10k to 100k users):** Separate Managed Postgres ($80/mo) + Managed Redis ($30/mo) + 2 NestJS instances ($60/mo). Total cost: ~$170/mo.
