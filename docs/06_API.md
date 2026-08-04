# API Design Specification: Your WhatsApp Health Companion

**Document Version:** 2.0.0 (Constitution Aligned)  
**Protocol:** HTTPS RESTful API  
**Payload Format:** JSON  
**Authentication:** Bearer JWT / WhatsApp OTP / Meta Signature Validation  

---

## 1. Webhook API (WhatsApp Integration)

### 1.1 Meta WhatsApp Webhook Ingestion

- **Endpoint:** `POST /api/v1/whatsapp/webhook`
- **Method:** `POST`
- **Authentication:** Meta `X-Hub-Signature-256` HMAC validation against `WHATSAPP_APP_SECRET`.
- **Processing Engine:** **Deterministic `RuleBasedParserPipe`** (No LLM invocation for incoming message parsing).

#### Request Headers
```http
POST /api/v1/whatsapp/webhook HTTP/1.1
Host: api.yourhealthcompanion.com
Content-Type: application/json
X-Hub-Signature-256: sha256=a5f...9b2
```

#### Success Response
- **Status:** `200 OK`
- **Body:** `{"status": "ACKNOWLEDGED"}`

---

## 2. Authentication API (Passwordless WhatsApp OTP)

### 2.1 Request WhatsApp OTP

- **Endpoint:** `POST /api/v1/auth/request-otp`
- **Method:** `POST`
- **Authentication:** Public

#### Request Body
```json
{
  "phoneNumber": "+14155552671"
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "OTP code dispatched to your WhatsApp."
}
```

---

### 2.2 Verify OTP & Issue Session

- **Endpoint:** `POST /api/v1/auth/verify-otp`
- **Method:** `POST`
- **Authentication:** Public

#### Request Body
```json
{
  "phoneNumber": "+14155552671",
  "otp": "829104"
}
```

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "c7a8b9f1-3d2e-4f5a-6b7c-8d9e0f1a2b3c",
      "phoneNumber": "+14155552671",
      "fullName": "Arthur Pendelton"
    },
    "accessToken": "eyJhbGciOiJIUzI1Ni..."
  }
}
```

---

## 3. Accountability & Streaks API

### 3.1 Fetch Current Habit Streak

- **Endpoint:** `GET /api/v1/accountability/streak`
- **Method:** `GET`
- **Authentication:** `Bearer <JWT_TOKEN>`

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "currentStreak": 14,
    "longestStreak": 28,
    "lastLoggedAt": "2026-08-03T08:30:00.000Z",
    "milestoneBadge": "14-Day Consistency Master"
  }
}
```

---

## 4. Health Analytics API (Normalized Vitals)

### 4.1 Fetch Aggregated Metrics

- **Endpoint:** `GET /api/v1/health-logs/analytics`
- **Method:** `GET`
- **Authentication:** `Bearer <JWT_TOKEN>`

#### Success Response (200 OK)
```json
{
  "success": true,
  "data": {
    "summary": {
      "totalLogs": 42,
      "averageBpSystolic": 118.4,
      "averageBpDiastolic": 78.2,
      "adherenceRate": 95.2
    },
    "logs": [
      {
        "id": "c7a8b9f1-3d2e-4f5a-6b7c-8d9e0f1a2b3c",
        "metricType": "BLOOD_PRESSURE",
        "numericVal": 120.00,
        "secondaryVal": 80.00,
        "unit": "mmHg",
        "notes": "Morning check",
        "recordedAt": "2026-08-03T08:30:00.000Z"
      }
    ]
  }
}
```
