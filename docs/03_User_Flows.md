# Complete User Flows Specification: Your WhatsApp Health Companion

**Document Version:** 2.0.0 (Constitution Aligned)  
**Author:** Chief Software Architect & UX Lead  
**Status:** Approved v2.0 Specification  

---

## Overview

This document specifies all 19 core user flows for **Your WhatsApp Health Companion**. Every flow defines the end-to-end user journey across the Next.js Web Portal and WhatsApp Messaging interface, eliminating unnecessary password friction in favor of WhatsApp OTP authentication.

---

## 1. Visitor Flow

### Goal
Allow landing page visitors to understand the accountability model, view pricing, test an interactive WhatsApp demo link, and convert to onboarding.

### Entry Point
Direct browser navigation to `https://yourhealthcompanion.com`.

### Steps
```mermaid
graph TD
    A[Visitor Lands on Homepage] --> B[Views Accountability Value Prop]
    B --> C[Explores Live WhatsApp Demo]
    C --> D[Views Free / Pro / Family Plans]
    D --> E{Action Selected}
    E -->|Click 'Start on WhatsApp'| F[Direct to WhatsApp Bot Conversation]
    E -->|Click 'Login / Signup'| G[Redirect to Passwordless WhatsApp OTP]
```

### Success State
Visitor initiates WhatsApp conversation or enters phone number for WhatsApp OTP onboarding.

---

## 2. Passwordless Signup & Login Flow (WhatsApp OTP)

### Goal
Authenticate or register a user seamlessly without requiring traditional passwords.

### Entry Point
Click `"Get Started"` or `"Login"` on web portal (`/login`).

### Steps
```mermaid
graph TD
    A[Enter Phone Number on Web] --> B[Generate 6-Digit Verification OTP]
    B --> C[Dispatch OTP via WhatsApp Message]
    C --> D[User Inputs OTP on Web Page]
    D --> E{OTP Valid?}
    E -->|Yes| F[Issue HttpOnly JWT Session & Redirect to Dashboard]
    E -->|No| G[Show Error & Retry]
```
1. User enters international phone number on `/login`.
2. Backend generates short-lived 6-digit OTP code stored in Redis (valid for 5 mins).
3. `WhatsAppModule` dispatches OTP directly to user's WhatsApp chat.
4. User enters code on web page -> Authenticated instantly.

### Success State
JWT session established; user logged in without remembering passwords.

---

## 3. Profile Setup & Timezone Flow

### Goal
Configure personal health profile settings, timezone, and baseline metric units.

### Entry Point
Post-authentication onboarding screen `/onboarding/profile`.

### Steps
```mermaid
graph TD
    A[Profile Setup Screen] --> B[Select Local Timezone]
    B --> C[Select Preferred Metric Units]
    C --> D[Save Profile Preferences]
    D --> E[Redirect to Main Dashboard]
```

### Success State
Timezone and unit preferences saved in database.

---

## 4. Daily Check-in & Habit Streak Flow (WhatsApp)

### Goal
Log vitals via WhatsApp plain text, update daily habit streak, and receive sub-second confirmation.

### Entry Point
User sends message in WhatsApp (e.g., *"BP 120/80"*).

### Steps
```mermaid
graph TD
    A[User Sends WhatsApp Message: 'BP 120/80'] --> B[Meta Webhook Receives Request]
    B --> C[Enqueue Job in BullMQ]
    C --> D[RuleBasedParserPipe Extracts Metric & Values]
    D --> E[Insert Record into health_logs]
    E --> F[Update HabitStreak Counter]
    F --> G[Send WhatsApp Confirmation with Current Streak Badge]
```
1. User types *"BP 120/80"*.
2. Webhook triggers BullMQ queue worker.
3. `RuleBasedParserPipe` extracts metric `BLOOD_PRESSURE`, Systolic `120`, Diastolic `80`.
4. System updates `habit_streaks` table (`current_streak` +1).
5. Bot replies: *"✅ Logged: BP 120/80 mmHg. 🔥 5-Day Streak Active!"*.

### Success State
Metric saved (no raw message stored); habit streak incremented.

---

## 5. Morning & Evening Reminder Flow (Interactive WhatsApp)

### Goal
Prompt user to take scheduled medications and capture compliance status.

### Entry Point
Automated BullMQ Scheduled Job based on user local timezone (e.g., 08:00 AM / 08:00 PM).

### Steps
```mermaid
graph TD
    A[BullMQ Scheduled Cron Trigger] --> B[Send Interactive WhatsApp Message with Buttons]
    B --> C{User Action}
    C -->|Tap 'Taken'| D[Log TAKEN & Increment Streak]
    C -->|Tap 'Snooze 15m'| E[Re-queue Reminder Job in 15 mins]
    C -->|No Response in 2 Hours| F[Mark MISSED & Trigger Caregiver Alert]
```

### Success State
Medication logged as `TAKEN` or caregiver alerted if missed.

---

## 6. Caregiver Escalation Flow

### Goal
Alert designated caregiver when a critical medication reminder is missed.

### Entry Point
2-hour timeout on unacknowledged medication reminder.

### Steps
```mermaid
graph TD
    A[Reminder Timeout Exceeded] --> B[Mark Status MISSED in DB]
    B --> C{User Has Caregiver Configured?}
    C -->|Yes| D[Dispatch WhatsApp Alert to Caregiver Phone Number]
    C -->|No| E[Log Missed Event Only]
```

### Success State
Caregiver receives WhatsApp message: *"⚠️ Alert: Arthur missed their 08:00 AM Metformin dose."*

---

## 7. Weekly Summary & AI Digest Flow

### Goal
Deliver an automated weekly accountability summary digest every Sunday.

### Entry Point
Sunday 09:00 AM user local time cron job.

### Steps
```mermaid
graph TD
    A[Sunday Cron Trigger] --> B[Aggregate 7-Day Vitals & Adherence Rate]
    B --> C[Invoke OpenAI for Motivational Summary]
    C --> D[Append Mandatory Non-Medical Disclaimer]
    D --> E[Send Summary Message & PDF Dashboard Link via WhatsApp]
```

### Success State
Weekly digest delivered with disclaimer.

---

## 8. Family Plan Management & Invitation Flow

### Goal
Allow primary subscription owner to invite and manage family members.

### Entry Point
Dashboard page `/dashboard/family`.

### Steps
```mermaid
graph TD
    A[Owner Invites Family Member Phone Number] --> B[Send WhatsApp Invite Link to Member]
    B --> C[Member Accepts Invite via WhatsApp Button]
    C --> D[Link Account to Family Group]
```

### Success State
Family member account linked to subscription.

---

## 9. Subscription Purchase & Renewal Flow

### Goal
Manage Stripe/Razorpay checkout, recurring billing, and plan upgrades.

### Entry Point
`/dashboard/billing`.

### Steps
```mermaid
graph TD
    A[Select Plan Tier] --> B[Redirect to Secure Stripe Checkout]
    B --> C[Payment Processed]
    C --> D[Stripe Webhook Extends Subscription Period in DB]
```

### Success State
Subscription status updated to `ACTIVE`.

---

## 10. Logout & Session Termination Flow

### Goal
Terminate active web portal JWT session.

### Entry Point
Click `"Log Out"` on web portal.

### Steps
```mermaid
graph TD
    A[Click Logout] --> B[Clear HttpOnly JWT Cookie]
    B --> C[Redirect to Login Screen]
```

### Success State
Session cookie invalidated.
