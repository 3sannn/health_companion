# Product Requirements Document (PRD): Your WhatsApp Health Companion

**Document Version:** 2.0.0 (Constitution Aligned)  
**Author:** Chief Software Architect & Product Lead  
**Target Platform:** WhatsApp (Meta Cloud API) + Next.js Web Portal  
**Target Scale:** 0 to 100,000 Active Users  
**Status:** Approved v2.0 Specification  

---

## 1. Executive Summary

**Your WhatsApp Health Companion** is a WhatsApp-first Health Accountability Platform engineered to solve medication non-adherence and health tracking drop-off. By utilizing WhatsApp as the primary user interface, the system eliminates app store downloads, password friction, and complex UIs.

The MVP prioritizes rule-based vitals logging, interactive medication alarms, habit streak tracking, caregiver alerts, and printable doctor PDF exports via a lightweight Next.js web portal.

---

## 2. Core MVP Modules & Feature Specifications

### Module 1: Deterministic WhatsApp Ingestion Engine (Rule-Based)
- **Purpose:** Ingest plain-text health logs (e.g., *"BP 120/80"*, *"Sugar 110"*, *"Weight 74 kg"*) instantly via Meta Cloud API webhooks.
- **Rule-Based Processing:** 100% deterministic pattern matching (Regex & Rule Pipes). **No AI LLM calls for routine message parsing** (conserves tokens & guarantees sub-500ms latency).
- **Zero Raw Text Storage:** Extracts numeric values, units, and metric types into PostgreSQL. Raw conversation text is discarded immediately per Constitution DB Rules.

### Module 2: Habit Consistency & Streak Engine
- **Purpose:** Drive daily logging retention and motivation.
- **Functionality:** Tracks consecutive active days (`current_streak`, `longest_streak`). Sends WhatsApp milestone celebrations when users hit 7-day, 30-day, or 90-day logging streaks.

### Module 3: Interactive Medication & Hydration Scheduler
- **Purpose:** Ensure timely prescription compliance and caregiver escalation.
- **Functionality:** Dispatches WhatsApp interactive template messages with `[ Taken ]` and `[ Snooze 15m ]` buttons. Unacknowledged alarms flag status as `MISSED` after 2 hours and trigger caregiver notifications.

### Module 4: Passwordless Web Dashboard & Doctor PDF Exporter
- **Purpose:** Provide historical trend visualizers and clinical exports.
- **Authentication:** Passwordless WhatsApp OTP or Magic Link authentication.
- **PDF Generator:** Renders downloadable single/multi-page doctor reports (average BP, glucose trends, adherence rates).

### Module 5: Async AI Weekly Summaries (Constitution Compliant)
- **Purpose:** Deliver weekly personalized motivational digests.
- **AI Rule Enforcement:** OpenAI API is invoked **only asynchronously** on Sundays for weekly digest compilation. Every outbound AI message includes mandatory medical disclaimers.

---

## 3. Non-Features (Explicitly Excluded from MVP)

To maintain simplicity, speed, and low hosting costs, the following are strictly excluded:
1. Native iOS/Android app downloads.
2. Bluetooth hardware auto-syncing.
3. Telehealth video appointments or doctor scheduling.
4. E-pharmacy prescription refills.
5. AI LLM conversational message parsing (replaced by Rule-Based logic).

---

## 4. Business Rules

1. **Rule-Based Parsing Priority:** Incoming messages MUST be processed via rule-based logic first.
2. **No Raw Conversation Storage:** Raw message text is NEVER stored in database tables.
3. **Inactivity Escalation Window:** 2 hours after an unacknowledged medication reminder, the system flags the dose as `MISSED` and alerts assigned caregivers.
4. **Rate Limiting:** Maximum 30 incoming messages per minute per phone number.
5. **Medical Disclaimer Mandate:** Every AI-generated output MUST include: *"Disclaimer: This tracking summary is for informational purposes only and does not replace professional medical advice."*

---

## 5. Subscription Plans

| Feature | Free Plan ($0/mo) | Pro Plan ($7.99/mo) | Family Plan ($14.99/mo) |
| :--- | :--- | :--- | :--- |
| **Vitals Logging & Streaks** | Unlimited | Unlimited | Unlimited |
| **Medication Schedules** | Up to 2 Schedules | Unlimited | Unlimited |
| **History Retention** | 60 Days | Lifetime | Lifetime |
| **Web Dashboard & PDF Exports** | Basic (1 PDF/mo) | Unlimited PDF Exports | Unlimited PDF Exports |
| **Caregiver Missed Alerts** | ❌ None | 1 Caregiver | Up to 4 Caregivers |
| **AI Weekly Summaries** | Basic | Advanced AI Trends | Advanced AI Trends |
| **Linked Accounts** | 1 User | 1 User | Up to 4 Family Members |

---

## 6. Family Plan Rules

- **Primary Billing Owner:** 1 account owner manages subscription billing.
- **Linked Accounts:** Up to 4 distinct WhatsApp phone numbers linked under 1 subscription.
- **Privacy Policy:** Individual health logs are private by default; members can opt-in to share summary trends with the primary owner. Caregiver alerts for missed critical doses operate per user preference.

---

## 7. Success Metrics (KPIs)

- **Daily Active Logging (Accountability):** Target >65% of registered users logging at least 1 metric daily.
- **Medication Adherence Rate:** Target average adherence rate >85% among scheduled users.
- **D30 User Retention:** >40% active retention after 30 days.
- **Free-to-Paid Conversion:** >4.0% conversion rate from Free to Pro/Family plans.
- **Monthly Infrastructure Overhead:** Maintain total hosting costs under $40/month for up to 10,000 active users.

---

## 8. Acceptance Criteria

1. **WhatsApp OTP Login:** Users authenticate to the web portal via a 6-digit WhatsApp OTP in <30 seconds.
2. **Rule-Based Metric Parsing:** Plain-text vitals (e.g., *"120/80"*, *"Sugar 110"*) parse accurately via regex in <200ms.
3. **Zero Raw Text Footprint:** `health_logs` table stores only numeric values, metric types, units, and timestamps.
4. **Caregiver Alert Dispatch:** Missed doses trigger a caregiver WhatsApp notification within 120 seconds of the 2-hour timeout window.
