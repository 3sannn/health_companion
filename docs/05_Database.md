# Database Architecture & Schema Specification: Your WhatsApp Health Companion

**Engine:** PostgreSQL 16  
**ORM:** Prisma ORM  
**Target Performance:** Sub-10ms query times at 100,000 users  
**Constitution Status:** 100% Compliant (No raw conversation storage, Normalized Data)

---

## 1. Database Architectural Principles (Constitution Compliant)

1. **UUID v4 Keys:** Prevents primary key enumeration in web portal URLs.
2. **Zero Conversation Text Storage:** Per Constitution DB Rules, raw text messages are NEVER stored in the database. Only extracted, normalized numbers, metrics, and timestamps are saved.
3. **Normalized Habit Streaks:** Dedicated accountability tracking to drive daily user engagement and retention.
4. **Time-Series Indexing:** Indexes on `(user_id, recorded_at DESC)` ensure lightning-fast dashboard queries even with millions of health logs.

---

## 2. Entity Relationship Blueprint

```
 ┌──────────────┐         1:N         ┌───────────────────┐
 │    Users     ├────────────────────►│   HealthLogs      │
 └──────┬───────┘                     └───────────────────┘
        │ 1:1                                   
        ├────────────────────────────►│   HabitStreaks    │
        │                             └───────────────────┘
        │ 1:N                         
        ├────────────────────────────►│ MedicationSchedules
        │                             └───────────────────┘
        │ 1:N                         
        └────────────────────────────►│ Subscriptions     │
                                      └───────────────────┘
```

---

## 3. Core Table Specifications

### A. `users` Table
| Column Name | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key, Default `gen_random_uuid()` | Unique user identifier |
| `phone_number` | `VARCHAR(20)` | Unique, Not Null | International E.164 phone number |
| `full_name` | `VARCHAR(100)` | Nullable | User display name |
| `time_zone` | `VARCHAR(50)` | Default `'UTC'` | User local time zone for scheduled alerts |
| `is_active` | `BOOLEAN` | Default `true` | Account state flag |
| `created_at` | `TIMESTAMPTZ` | Default `NOW()` | Audit timestamp |
| `updated_at` | `TIMESTAMPTZ` | Auto-update | Audit timestamp |

---

### B. `health_logs` Table (Normalized Data - No Raw Conversations)
| Column Name | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Log entry unique ID |
| `user_id` | `UUID` | FK -> `users.id`, ON DELETE CASCADE | Owner user ID |
| `metric_type` | `ENUM` | Not Null (`BP`, `GLUCOSE`, `WEIGHT`, `HYDRATION`, `SYMPTOM`) | Vital metric classification |
| `numeric_val` | `DECIMAL(10,2)`| Nullable | Primary metric value (e.g. weight in kg, Systolic BP) |
| `secondary_val`| `DECIMAL(10,2)`| Nullable | Secondary metric value (e.g. Diastolic BP) |
| `unit` | `VARCHAR(20)` | Not Null | Unit of measurement (mmHg, mg/dL, kg, ml) |
| `notes` | `VARCHAR(255)`| Nullable | Clean short note (No raw text payload) |
| `recorded_at` | `TIMESTAMPTZ` | Default `NOW()` | Timestamp when vital was measured |

---

### C. `habit_streaks` Table (Accountability Core)
| Column Name | Type | Constraints | Purpose |
| :--- | :--- | :--- | :--- |
| `id` | `UUID` | Primary Key | Streak record ID |
| `user_id` | `UUID` | FK -> `users.id`, Unique, ON DELETE CASCADE | Owner user ID |
| `current_streak` | `INTEGER` | Default `0` | Consecutive active days |
| `longest_streak` | `INTEGER` | Default `0` | All-time longest streak |
| `last_logged_at` | `TIMESTAMPTZ` | Nullable | Timestamp of last logging activity |
| `updated_at` | `TIMESTAMPTZ` | Auto-update | Audit timestamp |

---

## 4. Prisma Schema Definition (`prisma/schema.prisma`)

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum MetricType {
  BLOOD_PRESSURE
  BLOOD_SUGAR
  WEIGHT
  HYDRATION
  SYMPTOM
  GENERAL
}

model User {
  id           String   @id @default(uuid()) @db.Uuid
  phoneNumber  String   @unique @map("phone_number") @db.VarChar(20)
  fullName     String?  @map("full_name") @db.VarChar(100)
  timeZone     String   @default("UTC") @map("time_zone") @db.VarChar(50)
  isActive     Boolean  @default(true) @map("is_active")
  createdAt    DateTime @default(now()) @map("created_at") @db.Timestamptz
  updatedAt    DateTime @updatedAt @map("updated_at") @db.Timestamptz

  healthLogs           HealthLog[]
  medicationSchedules  MedicationSchedule[]
  subscriptions        Subscription[]
  habitStreak          HabitStreak?

  @@map("users")
}

model HealthLog {
  id           String     @id @default(uuid()) @db.Uuid
  userId       String     @map("user_id") @db.Uuid
  metricType   MetricType @map("metric_type")
  numericVal   Decimal?   @map("numeric_val") @db.Decimal(10, 2)
  secondaryVal Decimal?   @map("secondary_val") @db.Decimal(10, 2)
  unit         String     @db.VarChar(20)
  notes        String?    @db.VarChar(255)
  recordedAt   DateTime   @default(now()) @map("recorded_at") @db.Timestamptz

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, recordedAt(sort: Desc)])
  @@index([userId, metricType, recordedAt(sort: Desc)])
  @@map("health_logs")
}

model HabitStreak {
  id            String    @id @default(uuid()) @db.Uuid
  userId        String    @unique @map("user_id") @db.Uuid
  currentStreak Int       @default(0) @map("current_streak")
  longestStreak Int       @default(0) @map("longest_streak")
  lastLoggedAt  DateTime? @map("last_logged_at") @db.Timestamptz
  updatedAt     DateTime  @updatedAt @map("updated_at") @db.Timestamptz

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("habit_streaks")
}

model MedicationSchedule {
  id             String   @id @default(uuid()) @db.Uuid
  userId         String   @map("user_id") @db.Uuid
  medicationName String   @map("medication_name") @db.VarChar(100)
  dosage         String   @db.VarChar(50)
  cronExpression String   @map("cron_expression") @db.VarChar(50)
  isEnabled      Boolean  @default(true) @map("is_enabled")
  createdAt      DateTime @default(now()) @map("created_at") @db.Timestamptz

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@index([userId, isEnabled])
  @@map("medication_schedules")
}

model Subscription {
  id                   String   @id @default(uuid()) @db.Uuid
  userId               String   @map("user_id") @db.Uuid
  stripeCustomerId     String?  @map("stripe_customer_id") @db.VarChar(100)
  stripeSubscriptionId String?  @map("stripe_subscription_id") @db.VarChar(100)
  planStatus           String   @default("FREE") @map("plan_status") @db.VarChar(20)
  currentPeriodEnd     DateTime @map("current_period_end") @db.Timestamptz
  createdAt            DateTime @default(now()) @map("created_at") @db.Timestamptz

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("subscriptions")
}
```
