# Master GitHub Backlog: Your WhatsApp Health Companion (MVP Scope)

**Document Version:** 1.0.0 (Constitution Aligned)  
**Author:** Chief Software Architect & CTO  
**Target Execution Model:** Solo Founder / GitHub Issues Tracker  
**Total Issue Count:** 225 Granular Tasks Across 10 Development Phases  
**Status:** Approved Product Backlog  

---

## Backlog Navigation Matrix

- [Phase 1: Core Foundation & Docker Environment (#1 - #20)](#phase-1-core-foundation--docker-environment-issues-1---20)
- [Phase 2: Passwordless WhatsApp OTP Auth (#21 - #40)](#phase-2-passwordless-whatsapp-otp-auth-issues-21---40)
- [Phase 3: Deterministic WhatsApp Ingestion (#41 - #65)](#phase-3-deterministic-whatsapp-ingestion-issues-41---65)
- [Phase 4: Normalized Health Metrics Tracker (#66 - #85)](#phase-4-normalized-health-metrics-tracker-issues-66---85)
- [Phase 5: Habit Streaks & Accountability Engine (#86 - #105)](#phase-5-habit-streaks--accountability-engine-issues-86---105)
- [Phase 6: Dynamic Scheduler & Caregiver Alarms (#106 - #130)](#phase-6-dynamic-scheduler--caregiver-alarms-issues-106---130)
- [Phase 7: Async AI Weekly Digest Engine (#131 - #150)](#phase-7-async-ai-weekly-digest-engine-issues-131---150)
- [Phase 8: Next.js Web Dashboard & PDF Exporter (#151 - #180)](#phase-8-nextjs-web-dashboard--pdf-exporter-issues-151---180)
- [Phase 9: Subscription Billing & Tiers (#181 - #205)](#phase-9-subscription-billing--tiers-issues-181---205)
- [Phase 10: Production VPS Deployment & Go-Live (#206 - #225)](#phase-10-production-vps-deployment--go-live-issues-206---225)

---

## Phase 1: Core Foundation & Docker Environment (Issues #1 - #20)

### Issue #1: Root Monorepo Structure & Package Configuration
- **Title:** `[Phase-1] Initialize Root Repository & Workspace Package Manifests`
- **Description:** Set up root workspace directory structure, root `package.json`, `.gitignore`, and Prettier/ESLint configuration files.
- **Acceptance Criteria:** Monorepo root configured cleanly; root npm scripts defined (`npm run build`, `npm run lint`).
- **Dependencies:** None
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Verify `npm install` runs cleanly; [ ] Verify `.gitignore` excludes `node_modules` and `.env`.
- **Definition of Done:** Root repository committed and pushed to git.

### Issue #2: Docker Compose Environment Orchestration
- **Title:** `[Phase-1] Configure Development Docker Compose Stack`
- **Description:** Create `docker-compose.yml` defining services for PostgreSQL 16, Redis 7, and Nginx reverse proxy.
- **Acceptance Criteria:** `docker compose up` spins up Postgres (port 5432) and Redis (port 6379) with persistent volume mounts.
- **Dependencies:** Issue #1
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Execute `docker compose up -d`; [ ] Verify container health check status.
- **Definition of Done:** Postgres & Redis containers reachable locally with persistent data volumes.

### Issue #3: NestJS Backend Monolith Initialization
- **Title:** `[Phase-1] Bootstrap NestJS Backend Application Engine`
- **Description:** Initialize NestJS project in `backend/` directory with TypeScript configuration, SWC compiler, and standard folder setup.
- **Acceptance Criteria:** NestJS server boots on port 3001 with global prefix `/api/v1`.
- **Dependencies:** Issue #1
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] GET `http://localhost:3001/api/v1/health` returns 200 OK.
- **Definition of Done:** NestJS application running and responding to GET request.

### Issue #4: Next.js Frontend App Router Bootstrap
- **Title:** `[Phase-1] Bootstrap Next.js 14 Web Application`
- **Description:** Initialize Next.js App Router project in `frontend/` directory with Tailwind CSS and Lucide React icons.
- **Acceptance Criteria:** Next.js dev server runs on port 3000 with default index page.
- **Dependencies:** Issue #1
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Access `http://localhost:3000`; [ ] Verify Tailwind CSS styles render correctly.
- **Definition of Done:** Next.js landing page renders without console warnings.

### Issue #5: Environment Configuration Module Setup
- **Title:** `[Phase-1] Implement NestJS ConfigModule with Class-Validator`
- **Description:** Setup `@nestjs/config` with strict validation schema ensuring mandatory env variables (`DATABASE_URL`, `REDIS_HOST`, `JWT_SECRET`) exist on startup.
- **Acceptance Criteria:** Backend throws explicit error on launch if required environment variables are missing.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test boot without `.env` (should crash); [ ] Test boot with valid `.env` (should start).
- **Definition of Done:** Strongly-typed ConfigService injected across NestJS modules.

### Issue #6: Prisma ORM Integration & Database Service
- **Title:** `[Phase-1] Instantiate Prisma ORM Client & PrismaModule`
- **Description:** Install Prisma CLI, create `prisma/schema.prisma` file, and implement `PrismaService` handling database lifecycle hooks.
- **Acceptance Criteria:** Prisma client generated; `PrismaService` connects to Postgres on app start and disconnects on shutdown.
- **Dependencies:** Issue #2, Issue #3
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] `npx prisma db push` succeeds; [ ] Prisma connection verified via NestJS startup log.
- **Definition of Done:** `PrismaModule` exported globally for domain service injection.

### Issue #7: PostgreSQL User Table Prisma Schema
- **Title:** `[Phase-1] Define User Model Schema in Prisma`
- **Description:** Write `User` entity definition in `schema.prisma` with fields: `id`, `phoneNumber`, `fullName`, `timeZone`, `isActive`, `createdAt`, `updatedAt`.
- **Acceptance Criteria:** Unique constraint on `phoneNumber`; default `timeZone` set to `'UTC'`.
- **Dependencies:** Issue #6
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run `npx prisma migrate dev --name init_user`; [ ] Inspect Postgres table schema.
- **Definition of Done:** `users` table created in PostgreSQL database.

### Issue #8: Redis Module & Connection Client
- **Title:** `[Phase-1] Configure Redis Cache Connection Module`
- **Description:** Implement `RedisModule` using `ioredis` client to provide caching capabilities for OTPs and rate limiters.
- **Acceptance Criteria:** Redis client connects to local Docker container; handles ping/pong command.
- **Dependencies:** Issue #2, Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Verify Redis ping response in `onModuleInit`.
- **Definition of Done:** `RedisModule` exported globally.

### Issue #9: BullMQ Module Setup
- **Title:** `[Phase-1] Configure BullMQ Queue Module Infrastructure`
- **Description:** Install `@nestjs/bullmq` and `bullmq` packages; establish default queue connection options.
- **Acceptance Criteria:** BullMQ successfully binds to Redis container; readiness verified.
- **Dependencies:** Issue #8
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Register test queue; verify job enqueueing and dequeuing.
- **Definition of Done:** BullMQ queue engine operational.

### Issue #10: Global Exception Filter Implementation
- **Title:** `[Phase-1] Build Global Http Exception Filter`
- **Description:** Implement `AllExceptionsFilter` in NestJS to catch all unhandled errors and format standardized JSON responses.
- **Acceptance Criteria:** All non-2xx responses return uniform format: `{ statusCode, timestamp, path, error, message }`.
- **Dependencies:** Issue #3
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger 404, 400, and 500 exceptions; verify JSON structure.
- **Definition of Done:** Filter bound globally in `main.ts`.

### Issue #11: Global Validation Pipe Configuration
- **Title:** `[Phase-1] Enable NestJS Class-Validator Pipe Globally`
- **Description:** Bind global `ValidationPipe` with `whitelist: true`, `forbidNonWhitelisted: true`, and `transform: true`.
- **Acceptance Criteria:** Extra fields stripped from incoming payloads; validation DTO errors formatted as JSON array.
- **Dependencies:** Issue #3
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send unexpected JSON property in request body; verify 400 Bad Request rejection.
- **Definition of Done:** Global pipe registered in `main.ts`.

### Issue #12: Logging & Telemetry Middleware
- **Title:** `[Phase-1] Implement Request/Response Logging Middleware`
- **Description:** Create HTTP logger middleware logging method, URL, status code, response time (ms), and IP address.
- **Acceptance Criteria:** Clean structured log entries printed for every REST request.
- **Dependencies:** Issue #3
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send HTTP request; check terminal output for response duration.
- **Definition of Done:** Logger active on all `/api/v1/*` routes.

### Issue #13: CORS Security Policy Setup
- **Title:** `[Phase-1] Configure NestJS CORS Restrictions`
- **Description:** Restrict cross-origin requests to configured frontend origin (`FRONTEND_URL`) with explicit allowed headers and HTTP methods.
- **Acceptance Criteria:** Unauthorized origins blocked with CORS error; frontend allowed origin succeeds.
- **Dependencies:** Issue #3
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Test request from unauthorized origin via cURL.
- **Definition of Done:** CORS middleware active.

### Issue #14: Swagger API Documentation Setup
- **Title:** `[Phase-1] Configure NestJS Swagger OpenAPI Generator`
- **Description:** Add `@nestjs/swagger` and expose OpenAPI UI at `/api/v1/docs` (disabled in production environment).
- **Acceptance Criteria:** Interactive API documentation accessible in dev mode.
- **Dependencies:** Issue #3
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Load `http://localhost:3001/api/v1/docs`.
- **Definition of Done:** Swagger docs rendering cleanly.

### Issue #15: Docker Compose Health Checks
- **Title:** `[Phase-1] Add Health Check Definitions to Docker Services`
- **Description:** Add `healthcheck` commands for Postgres (`pg_isready`) and Redis (`redis-cli ping`) in `docker-compose.yml`.
- **Acceptance Criteria:** Services state changes to `healthy` before dependent containers launch.
- **Dependencies:** Issue #2
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Run `docker compose ps` and verify `healthy` flags.
- **Definition of Done:** Container dependencies guarded by health checks.

### Issue #16: Shared TypeScript Interfaces & DTO Package
- **Title:** `[Phase-1] Create Shared Common DTO Library`
- **Description:** Set up `common/` directory in backend for reusable DTOs, interfaces, and metric enums (`BLOOD_PRESSURE`, `BLOOD_SUGAR`, etc.).
- **Acceptance Criteria:** Shared metric enums imported seamlessly across modules.
- **Dependencies:** Issue #3
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Import enum in `HealthTrackerModule` without typescript errors.
- **Definition of Done:** `common/` folder cleanly organized.

### Issue #17: Base Repository Pattern Abstraction
- **Title:** `[Phase-1] Implement Generic Base Abstract Repository`
- **Description:** Create abstract `BaseRepository<T>` pattern wrapping standard Prisma CRUD operations for domain services.
- **Acceptance Criteria:** Provides standard type-safe `findUnique`, `findMany`, `create`, `update`, `softDelete` methods.
- **Dependencies:** Issue #6
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test generic find method with User model.
- **Definition of Done:** Abstract repository available for domain models.

### Issue #18: Local Script Setup for Resetting Databases
- **Title:** `[Phase-1] Add DB Seed & Reset NPM Scripts`
- **Description:** Add `npm run db:reset` and `npm run db:seed` commands to clear and populate mock test data.
- **Acceptance Criteria:** Command wipes database tables and seeds test user records.
- **Dependencies:** Issue #7
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Execute `npm run db:reset`; verify database tables re-initialized.
- **Definition of Done:** Database seed script operational.

### Issue #19: Git Pre-Commit Hooks Setup (Husky + Lint-Staged)
- **Title:** `[Phase-1] Configure Husky Pre-commit Lint Hooks`
- **Description:** Setup `husky` and `lint-staged` to enforce code formatting and ESLint checks before any git commit.
- **Acceptance Criteria:** Failing lint checks block git commit execution.
- **Dependencies:** Issue #1
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Attempt commit with failing syntax error; verify abort.
- **Definition of Done:** Pre-commit hooks operational.

### Issue #20: Phase 1 Architectural Readiness Audit
- **Title:** `[Phase-1] Phase 1 Completion Review & Verification`
- **Description:** Run full suite of checks for Docker, NestJS backend, Next.js frontend, Postgres, and Redis integrations.
- **Acceptance Criteria:** All Phase 1 components operational and verified.
- **Dependencies:** Issues #1 through #19
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Execute root build script; verify zero warnings.
- **Definition of Done:** Phase 1 sign-off complete.

---

## Phase 2: Passwordless WhatsApp OTP Auth (Issues #21 - #40)

### Issue #21: AuthModule NestJS Scaffold
- **Title:** `[Phase-2] Scaffold AuthModule Controller and Service`
- **Description:** Generate NestJS `AuthModule`, `AuthController`, and `AuthService` inside `backend/src/modules/auth/`.
- **Acceptance Criteria:** Module registered in `app.module.ts`.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Verify `/api/v1/auth` route namespace registered.
- **Definition of Done:** `AuthModule` compiled into application tree.

### Issue #22: Request OTP DTO & Validation
- **Title:** `[Phase-2] Create RequestOtpDto with Phone Number Validation`
- **Description:** Create `RequestOtpDto` with `phoneNumber` validated against E.164 international format regex (`/^\+[1-9]\d{1,14}$/`).
- **Acceptance Criteria:** Invalid phone formats rejected with 400 Bad Request.
- **Dependencies:** Issue #11, Issue #21
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Test `"12345"` (reject); test `"+14155552671"` (accept).
- **Definition of Done:** DTO created with class-validator decorators.

### Issue #23: 6-Digit OTP Generator Service
- **Title:** `[Phase-2] Build Secure Crypto OTP Generator Service`
- **Description:** Implement `generateNumericOtp()` using Node.js `crypto.randomInt` generating unguessable 6-digit numeric strings.
- **Acceptance Criteria:** Returns 6-digit string formatted between `100000` and `999999`.
- **Dependencies:** Issue #21
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Generate 1,000 codes; verify length and range.
- **Definition of Done:** OTP generator function unit-tested.

### Issue #24: Redis OTP Storage & Expiration Engine
- **Title:** `[Phase-2] Implement Redis OTP Storage with 5-Minute TTL`
- **Description:** Save generated OTP to Redis key `otp:{phoneNumber}` with 300-second (5 min) TTL and max 3 verification attempts.
- **Acceptance Criteria:** OTP key auto-expires after 300 seconds; attempt count decremented on wrong input.
- **Dependencies:** Issue #8, Issue #23
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Verify Redis key expiration via TTL command.
- **Definition of Done:** OTP cached with strict expiration.

### Issue #25: Mock WhatsApp Outbound Messaging Gateway
- **Title:** `[Phase-2] Implement Outbound OTP Dispatch Gateway`
- **Description:** Create service dispatching 6-digit OTP code to user's WhatsApp number via Meta Cloud API or mock console logger in DEV.
- **Acceptance Criteria:** Dispatches OTP payload formatted: `"Your WhatsApp Health Companion code is: 829104. Valid for 5 minutes."`.
- **Dependencies:** Issue #24
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Verify mock log output or WhatsApp message reception.
- **Definition of Done:** OTP dispatch integration verified.

### Issue #26: Verify OTP DTO & Payload Schema
- **Title:** `[Phase-2] Create VerifyOtpDto Schema`
- **Description:** Create `VerifyOtpDto` containing `phoneNumber` (E.164) and `otp` (exact 6 numeric digits).
- **Acceptance Criteria:** Rejects non-6-digit OTP strings immediately.
- **Dependencies:** Issue #11, Issue #21
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Test `"abc"` (reject); test `"829104"` (accept).
- **Definition of Done:** Verification DTO validated.

### Issue #27: Verify OTP Logic & User Registration
- **Title:** `[Phase-2] Implement OTP Verification & Upsert User Logic`
- **Description:** Validate user-entered OTP against Redis key. If valid, upsert user record in PostgreSQL (`users` table) and purge Redis key.
- **Acceptance Criteria:** Valid OTP creates user if new, or fetches user if existing; invalid OTP returns 401 Unauthorized.
- **Dependencies:** Issue #7, Issue #24, Issue #26
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Submit correct OTP -> check DB for User row; submit incorrect OTP -> 401 response.
- **Definition of Done:** User upsert on OTP verification complete.

### Issue #28: JWT Token Generation Service
- **Title:** `[Phase-2] Implement JWT Signer & Payload Builder`
- **Description:** Configure `@nestjs/jwt` module to issue signed Access Tokens (15 min exp) and Refresh Tokens (7 day exp) containing user `sub` (UUID) and `phoneNumber`.
- **Acceptance Criteria:** Returns signed JWT string using `JWT_SECRET`.
- **Dependencies:** Issue #5, Issue #27
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Decode generated JWT token payload using jwt.io parser.
- **Definition of Done:** JWT signing service functional.

### Issue #29: HttpOnly Session Cookie Interceptor
- **Title:** `[Phase-2] Configure HttpOnly Cookie Session Issuance`
- **Description:** Set access token as `HttpOnly`, `Secure`, `SameSite=Strict` cookie on verification success response.
- **Acceptance Criteria:** Token delivered via secure header cookie; inaccessible to client-side JS (`document.cookie`).
- **Dependencies:** Issue #28
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Inspect response headers for `Set-Cookie` directives.
- **Definition of Done:** HttpOnly cookie issuance active.

### Issue #30: JwtAuthGuard & Passport Strategy
- **Title:** `[Phase-2] Implement JwtStrategy and Passport AuthGuard`
- **Description:** Create `JwtStrategy` extracting JWT from request cookies or Bearer auth header and validating signature against `JWT_SECRET`.
- **Acceptance Criteria:** Valid JWT populates `req.user`; missing/invalid JWT throws 401 Unauthorized.
- **Dependencies:** Issue #28
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Attach guard to test route; request with/without valid cookie.
- **Definition of Done:** `JwtAuthGuard` exported for route protection.

### Issue #31: Custom @CurrentUser() Decorator
- **Title:** `[Phase-2] Create Custom @CurrentUser Parameter Decorator`
- **Description:** Build custom parameter decorator `@CurrentUser()` to easily extract user payload from request object in controllers.
- **Acceptance Criteria:** Controller method param `@CurrentUser() user: User` receives authenticated user entity.
- **Dependencies:** Issue #30
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Pass decorator to test endpoint; verify property injection.
- **Definition of Done:** `@CurrentUser()` decorator ready for application controllers.

### Issue #32: Auth Rate Limiter Guard (Redis-based)
- **Title:** `[Phase-2] Implement Auth Rate Limiting Guard`
- **Description:** Create Redis-backed rate limiter limiting phone numbers to max 3 OTP requests per 15 minutes.
- **Acceptance Criteria:** Exceeding 3 requests returns 429 Too Many Requests response.
- **Dependencies:** Issue #8, Issue #22
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger 4 consecutive OTP requests; verify 4th request blocked.
- **Definition of Done:** OTP endpoints guarded against spam.

### Issue #33: User Logout Endpoint
- **Title:** `[Phase-2] Implement POST /api/v1/auth/logout Endpoint`
- **Description:** Create logout route clearing session cookie and invalidating refresh token.
- **Acceptance Criteria:** `Set-Cookie` header clears session cookie with maxAge=0.
- **Dependencies:** Issue #29
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] POST `/auth/logout`; check response headers for cookie clearing.
- **Definition of Done:** Logout route operational.

### Issue #34: Refresh Token Endpoint
- **Title:** `[Phase-2] Implement POST /api/v1/auth/refresh Token Renewal`
- **Description:** Endpoint accepting valid refresh token and re-issuing fresh access token cookie.
- **Acceptance Criteria:** Re-issues valid 15-minute access token.
- **Dependencies:** Issue #28, Issue #29
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send valid refresh token; verify new access cookie.
- **Definition of Done:** Token refresh mechanism complete.

### Issue #35: Passwordless Login WhatsApp Integration Test
- **Title:** `[Phase-2] Integration Test for Full WhatsApp OTP Flow`
- **Description:** Write end-to-end integration test simulating OTP request -> Redis storage -> OTP validation -> JWT cookie set.
- **Acceptance Criteria:** Test passes cleanly in CI/CD pipeline.
- **Dependencies:** Issues #21 through #34
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Execute `npm run test:e2e` for auth module.
- **Definition of Done:** End-to-end auth test passing.

### Issue #36: Account Activation Toggle Logic
- **Title:** `[Phase-2] Implement User Account Status Check Middleware`
- **Description:** Guard checking if `user.isActive` is `true`. Block access if account is disabled.
- **Acceptance Criteria:** Deactivated accounts receive 403 Forbidden response.
- **Dependencies:** Issue #7, Issue #30
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Set `isActive=false` on test user; attempt request.
- **Definition of Done:** Account status check active.

### Issue #37: Auth Error Logging & Audit Trail
- **Title:** `[Phase-2] Implement Auth Audit Logger`
- **Description:** Log successful and failed login attempts with IP address and timestamp for security compliance.
- **Acceptance Criteria:** Audit log entries written to application log stream.
- **Dependencies:** Issue #12, Issue #27
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Attempt login; verify audit log text output.
- **Definition of Done:** Auth audit logging operational.

### Issue #38: Next.js Auth Store Context
- **Title:** `[Phase-2] Build Next.js Auth Context & State Provider`
- **Description:** Create React `AuthContext` in frontend managing current user state, login modals, and session checks.
- **Acceptance Criteria:** Frontend components can query `useAuth()` hook for user state.
- **Dependencies:** Issue #4, Issue #29
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Render `useAuth()` state in test header component.
- **Definition of Done:** Auth state management wired into frontend.

### Issue #39: Next.js Protected Route Middleware
- **Title:** `[Phase-2] Implement Next.js App Router Auth Middleware`
- **Description:** Create `middleware.ts` in Next.js redirecting unauthenticated users away from `/dashboard/*` to `/login`.
- **Acceptance Criteria:** Unauthenticated visits to `/dashboard` redirected instantly.
- **Dependencies:** Issue #38
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Visit `/dashboard` without cookie; check redirect location.
- **Definition of Done:** Web dashboard routes guarded.

### Issue #40: Phase 2 Completion Review
- **Title:** `[Phase-2] Phase 2 Auth Sign-off & Audit`
- **Description:** Review `AuthModule` implementation against Project Constitution security and simplicity rules.
- **Acceptance Criteria:** All Phase 2 acceptance criteria met; code committed.
- **Dependencies:** Issues #21 through #39
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run auth unit and e2e test suite.
- **Definition of Done:** Phase 2 sign-off complete.

---

## Phase 3: Deterministic WhatsApp Ingestion (#41 - #65)

### Issue #41: WhatsAppModule NestJS Scaffold
- **Title:** `[Phase-3] Scaffold WhatsAppModule Directory Tree`
- **Description:** Create `WhatsAppModule`, `WhatsAppController`, and `WhatsAppService` inside `backend/src/modules/whatsapp/`.
- **Acceptance Criteria:** Module registered in application tree.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Module loads cleanly on startup.
- **Definition of Done:** `WhatsAppModule` scaffolded.

### Issue #42: Meta Webhook Verification Endpoint (GET)
- **Title:** `[Phase-3] Implement Webhook Verification GET Handler`
- **Description:** Implement `GET /api/v1/whatsapp/webhook` handling Meta subscription challenge verification (`hub.verify_token`, `hub.challenge`).
- **Acceptance Criteria:** Returns `hub.challenge` string with 200 OK when `hub.verify_token` matches environment secret.
- **Dependencies:** Issue #41
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send GET request simulating Meta challenge; verify plain-text response.
- **Definition of Done:** Webhook verification GET handler operational.

### Issue #43: Meta Signature Guard (X-Hub-Signature-256)
- **Title:** `[Phase-3] Implement SHA-256 Webhook HMAC Verification Guard`
- **Description:** Create `MetaSignatureGuard` computing SHA-256 HMAC of raw request body using `WHATSAPP_APP_SECRET` and validating against `X-Hub-Signature-256` header.
- **Acceptance Criteria:** Spoofed webhook payloads lacking valid signature rejected with 401 Unauthorized.
- **Dependencies:** Issue #41
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Send request with invalid signature header (reject); send with valid HMAC (pass).
- **Definition of Done:** Webhook POST endpoint secured with HMAC guard.

### Issue #44: Meta Webhook Payload DTOs
- **Title:** `[Phase-3] Define Meta Cloud API Webhook Request Payload DTOs`
- **Description:** Create TypeScript interfaces and DTOs mapping Meta inbound payload structure (`object`, `entry[]`, `changes[]`, `value`, `messages[]`).
- **Acceptance Criteria:** Deep payload structure accurately typed for sub-object extraction.
- **Dependencies:** Issue #41
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Parse sample JSON payload into typed object.
- **Definition of Done:** Webhook payload DTOs defined.

### Issue #45: Webhook Rapid Response Producer (HTTP 200)
- **Title:** `[Phase-3] Implement Webhook Async Queue Dispatcher`
- **Description:** Webhook POST controller pushes payload to BullMQ `whatsapp-incoming-queue` and returns `{ status: "ACKNOWLEDGED" }` in <300ms.
- **Acceptance Criteria:** Controller responds HTTP 200 in <300ms without waiting for message processing.
- **Dependencies:** Issue #9, Issue #43, Issue #44
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Measure HTTP response duration using cURL timing flags.
- **Definition of Done:** Webhook POST handler offloads work to BullMQ.

### Issue #46: BullMQ Inbound Message Worker
- **Title:** `[Phase-3] Implement WhatsApp Incoming Message Worker`
- **Description:** Create `WhatsAppIncomingProcessor` consumer class processing jobs from `whatsapp-incoming-queue`.
- **Acceptance Criteria:** Dequeues webhook job and extracts sender `wa_id`, message ID, timestamp, and text content.
- **Dependencies:** Issue #9, Issue #45
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Push mock job to queue; verify worker processes payload.
- **Definition of Done:** Background worker pulling jobs from queue.

### Issue #47: Rule-Based Parser Pipe (Blood Pressure Regex)
- **Title:** `[Phase-3] Build Blood Pressure Rule-Based Regex Matcher`
- **Description:** Write deterministic regex pattern detecting Blood Pressure values (e.g., `"BP 120/80"`, `"118 / 78 mmHg"`).
- **Acceptance Criteria:** Extracts Systolic `120`, Diastolic `80`, Unit `'mmHg'`.
- **Dependencies:** Issue #46
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test with 20 text variations of Blood Pressure readings.
- **Definition of Done:** Blood Pressure parser unit-tested.

### Issue #48: Rule-Based Parser Pipe (Blood Glucose Regex)
- **Title:** `[Phase-3] Build Blood Glucose Rule-Based Regex Matcher`
- **Description:** Write regex pattern detecting Blood Sugar readings (e.g., `"Sugar 110"`, `"Glucose 5.5 mmol/L"`, `"fasting sugar 95 mg/dL"`).
- **Acceptance Criteria:** Extracts numeric value `110`, unit (`'mg/dL'` or `'mmol/L'`), fasting flag.
- **Dependencies:** Issue #46
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test with 20 text variations of Glucose readings.
- **Definition of Done:** Blood Sugar parser unit-tested.

### Issue #49: Rule-Based Parser Pipe (Weight Regex)
- **Title:** `[Phase-3] Build Weight Tracking Rule-Based Regex Matcher`
- **Description:** Write regex pattern detecting weight logs (e.g., `"Weight 74.5 kg"`, `"75kg"`, `"165 lbs"`).
- **Acceptance Criteria:** Extracts numeric weight value `74.5`, unit (`'kg'` or `'lbs'`).
- **Dependencies:** Issue #46
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test weight string inputs.
- **Definition of Done:** Weight parser unit-tested.

### Issue #50: Rule-Based Parser Pipe (Hydration Regex)
- **Title:** `[Phase-3] Build Hydration Tracking Rule-Based Regex Matcher`
- **Description:** Write regex pattern detecting water intake (e.g., `"Water 500ml"`, `"Drank 2 glasses of water"`, `"1L water"`).
- **Acceptance Criteria:** Normalizes volume to milliliters (`500ml`, `1000ml`).
- **Dependencies:** Issue #46
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test hydration string inputs.
- **Definition of Done:** Hydration parser unit-tested.

### Issue #51: Master RuleBasedParserPipe Orchestrator
- **Title:** `[Phase-3] Assemble Master RuleBasedParserPipe Class`
- **Description:** Combine individual metric matchers into `RuleBasedParserPipe` returning typed `ParsedMetricResult` object or `UNPARSED` status.
- **Acceptance Criteria:** Executes deterministic matchers sequentially; resolves match in <5ms without external API calls.
- **Dependencies:** Issues #47 through #50
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Benchmark parsing execution time (<5ms); test unknown input string fallback.
- **Definition of Done:** Master rule parser pipe operational.

### Issue #52: Meta Outbound Cloud API Client Service
- **Title:** `[Phase-3] Implement Meta Cloud API Outbound Messaging Client`
- **Description:** Create `MetaApiService` handling outbound HTTPS POST calls to Meta Graph API (`https://graph.facebook.com/v18.0/{phone_number_id}/messages`).
- **Acceptance Criteria:** Dispatches plain text and interactive template messages using `WHATSAPP_SYSTEM_USER_TOKEN`.
- **Dependencies:** Issue #5, Issue #41
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Mock outbound HTTP POST request; verify JSON payload structure.
- **Definition of Done:** Outbound API client integrated.

### Issue #53: BullMQ Outbound Message Queue
- **Title:** `[Phase-3] Implement Outbound Message Queue Worker`
- **Description:** Create BullMQ `whatsapp-outbound-queue` and worker class to manage outbound message rate limits (max 80 msgs/sec).
- **Acceptance Criteria:** Outbound dispatches queued and executed asynchronously with automatic retry backoff.
- **Dependencies:** Issue #9, Issue #52
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Enqueue 10 outbound dispatches; verify sequential queue processing.
- **Definition of Done:** Outbound queue operational.

### Issue #54: Text Logging Confirmation Message Renderer
- **Title:** `[Phase-3] Implement Contextual WhatsApp Response Generator`
- **Description:** Render friendly confirmation response upon metric logging (e.g., `"✅ Logged: Blood Pressure 120/80 mmHg at 08:30 AM."`).
- **Acceptance Criteria:** Returns clear, empathetic confirmation message text.
- **Dependencies:** Issue #51, Issue #52
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Pass parsed metric result; verify rendered text output.
- **Definition of Done:** Response message renderer complete.

### Issue #55: Fallback Interactive Button Response Renderer
- **Title:** `[Phase-3] Implement Unparsed Message Interactive Fallback`
- **Description:** Render interactive WhatsApp button message when text cannot be parsed (Buttons: `[ Log BP ]`, `[ Log Sugar ]`, `[ Help ]`).
- **Acceptance Criteria:** Dispatches interactive button payload to user when `RuleBasedParserPipe` returns `UNPARSED`.
- **Dependencies:** Issue #51, Issue #52
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Send unparseable text `"hello testing"`; verify interactive fallback response.
- **Definition of Done:** Fallback interactive menu active.

### Issue #56: WhatsApp Interactive Button Click Handler
- **Title:** `[Phase-3] Handle Incoming Interactive Button Webhooks`
- **Description:** Webhook consumer logic handling `type: "interactive"` button click responses (`button_reply.id`).
- **Acceptance Criteria:** Processes button payload ID and triggers appropriate metric prompt flow.
- **Dependencies:** Issue #46, Issue #55
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Simulate button reply JSON payload; verify action trigger.
- **Definition of Done:** Interactive button clicks handled.

### Issue #57: Message Idempotency Engine (Redis Key Lock)
- **Title:** `[Phase-3] Implement Redis Message Idempotency Guard`
- **Description:** Deduplicate incoming webhook messages using `wamid` key in Redis (`wamid:{message_id}`) with 60-second TTL.
- **Acceptance Criteria:** Duplicate webhook retries from Meta dropped silently without re-processing.
- **Dependencies:** Issue #8, Issue #46
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send identical webhook payload twice; verify 2nd payload ignored.
- **Definition of Done:** Idempotency guard active.

### Issue #58: User Lookup & Onboarding Check via Phone Number
- **Title:** `[Phase-3] Resolve User Record from Incoming WhatsApp Number`
- **Description:** Worker logic matching incoming `wa_id` to database `users` table row. Automatically creates pending user if not found.
- **Acceptance Criteria:** Binds incoming WhatsApp message to valid `user_id`.
- **Dependencies:** Issue #7, Issue #46
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send message from new phone number; verify DB User creation.
- **Definition of Done:** User resolution logic active.

### Issue #59: WhatsApp Webhook Rate Limiter (Per Phone Number)
- **Title:** `[Phase-3] Implement WhatsApp Rate Limiter (30 msgs/min)`
- **Description:** Limit incoming messages per phone number to 30 requests per minute using Redis token bucket.
- **Acceptance Criteria:** Exceeding limit drops message and dispatches warning: `"Rate limit exceeded. Please wait a minute."`.
- **Dependencies:** Issue #8, Issue #46
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send 31 messages in 30 seconds; verify throttle response.
- **Definition of Done:** Per-phone rate limiter active.

### Issue #60: System Welcome & Command Help Menu
- **Title:** `[Phase-3] Build System Help Command Handler`
- **Description:** Respond to `"help"`, `"menu"`, or `"options"` with a structured guide on how to log vitals and set schedules.
- **Acceptance Criteria:** Returns formatted help guide in WhatsApp.
- **Dependencies:** Issue #52
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send `"help"`; check response text.
- **Definition of Done:** Help command handler operational.

### Issue #61: Media Payload Rejection Handler
- **Title:** `[Phase-3] Implement Non-Text Media Rejection Handler`
- **Description:** Safely handle incoming image, video, document, or audio payloads (excluding voice notes in later phases) with polite guidance.
- **Acceptance Criteria:** Replies: *"Currently I accept text logs (e.g. 'BP 120/80'). Voice logging coming soon!"*.
- **Dependencies:** Issue #46, Issue #52
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send mock image webhook; check response text.
- **Definition of Done:** Media rejection handler active.

### Issue #62: Webhook Security Verification Unit Tests
- **Title:** `[Phase-3] Unit & Integration Tests for Webhook Security`
- **Description:** Write comprehensive unit tests verifying HMAC verification, token challenges, and payload validation.
- **Acceptance Criteria:** 100% test coverage on `MetaSignatureGuard`.
- **Dependencies:** Issue #43
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run `npm run test` for WhatsApp security components.
- **Definition of Done:** Security unit tests passing.

### Issue #63: Webhook Latency Benchmark Test
- **Title:** `[Phase-3] Performance Benchmark for Webhook Processing`
- **Description:** Load test webhook endpoint with 100 requests/second to ensure HTTP 200 response time stays <300ms.
- **Acceptance Criteria:** 99th percentile response latency under 300ms.
- **Dependencies:** Issue #45
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run autocannon / k6 load script on webhook route.
- **Definition of Done:** Latency benchmark met.

### Issue #64: Outbound Message Retry & Error Queue
- **Title:** `[Phase-3] Implement Dead Letter Queue for Failed Outbound Msgs`
- **Description:** Route permanently failed outbound dispatches to a dead-letter queue for operator inspection.
- **Acceptance Criteria:** Outbound jobs failing 3 retries moved to `whatsapp-dlq`.
- **Dependencies:** Issue #53
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Simulate 3 consecutive 500 HTTP errors from Meta; check DLQ.
- **Definition of Done:** DLQ processing active.

### Issue #65: Phase 3 Ingestion Engine Audit
- **Title:** `[Phase-3] Phase 3 Completion Sign-off`
- **Description:** Review deterministic ingestion engine against Constitution rules (No LLM usage for daily logging).
- **Acceptance Criteria:** Zero LLM calls detected in daily parsing loop; all tests green.
- **Dependencies:** Issues #41 through #64
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 3 sign-off complete.

---

## Phase 4: Normalized Health Metrics Tracker (#66 - #85)

### Issue #66: HealthTrackerModule NestJS Scaffold
- **Title:** `[Phase-4] Scaffold HealthTrackerModule Structure`
- **Description:** Create `HealthTrackerModule`, `HealthTrackerController`, and `HealthTrackerService` in `backend/src/modules/health-tracker/`.
- **Acceptance Criteria:** Module registered in backend application root.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Module loads cleanly.
- **Definition of Done:** `HealthTrackerModule` scaffolded.

### Issue #67: HealthLog Prisma Entity Schema
- **Title:** `[Phase-4] Define HealthLog Model in Prisma Schema`
- **Description:** Add `HealthLog` model to `schema.prisma` with fields: `id`, `userId`, `metricType`, `numericVal`, `secondaryVal`, `unit`, `notes`, `recordedAt`.
- **Acceptance Criteria:** **No `rawMessage` text field included** (per Constitution DB Rules).
- **Dependencies:** Issue #6, Issue #7
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run Prisma migration; verify table schema in PostgreSQL.
- **Definition of Done:** `health_logs` table created.

### Issue #68: Time-Series Database Indexes
- **Title:** `[Phase-4] Add Compound Time-Series Indexes to HealthLog`
- **Description:** Add compound indexes `@@index([userId, recordedAt(sort: Desc)])` and `@@index([userId, metricType, recordedAt(sort: Desc)])` in `schema.prisma`.
- **Acceptance Criteria:** Indexes created in PostgreSQL schema.
- **Dependencies:** Issue #67
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Inspect Postgres index definitions via `\d health_logs`.
- **Definition of Done:** Time-series compound indexes active.

### Issue #69: Create HealthLog Persistence Service
- **Title:** `[Phase-4] Implement Log Persistence Method in HealthTrackerService`
- **Description:** Service method accepting parsed vital DTO and saving normalized row into `health_logs` table via Prisma.
- **Acceptance Criteria:** Persists record; returns created `HealthLog` entity.
- **Dependencies:** Issue #67
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Call service method; check database table entry.
- **Definition of Done:** Log creation method functional.

### Issue #70: Wire Ingestion Engine to HealthTrackerService
- **Title:** `[Phase-4] Connect WhatsApp Worker to HealthTrackerService`
- **Description:** Connect `WhatsAppIncomingProcessor` worker to call `HealthTrackerService.createLog()` upon successful rule parsing.
- **Acceptance Criteria:** Incoming WhatsApp text `"BP 120/80"` automatically creates row in `health_logs`.
- **Dependencies:** Issue #51, Issue #69
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send mock webhook payload; verify row created in `health_logs`.
- **Definition of Done:** Ingestion engine connected to database storage.

### Issue #71: REST API: Fetch Recent Health Logs
- **Title:** `[Phase-4] Implement GET /api/v1/health-logs Endpoint`
- **Description:** REST endpoint returning paginated list of health logs for authenticated user with optional `metricType` filter.
- **Acceptance Criteria:** Requires valid JWT cookie; returns sorted array of logs (newest first).
- **Dependencies:** Issue #30, Issue #69
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Query GET `/api/v1/health-logs?metricType=BLOOD_PRESSURE`; verify JSON array.
- **Definition of Done:** Health logs retrieval endpoint active.

### Issue #72: REST API: Update Health Log Entry
- **Title:** `[Phase-4] Implement PATCH /api/v1/health-logs/:id Endpoint`
- **Description:** Endpoint allowing user to edit numeric values or notes of a specific log entry.
- **Acceptance Criteria:** Validates log ownership (`userId === req.user.id`); updates record.
- **Dependencies:** Issue #30, Issue #69
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Attempt editing another user's log (403 Forbidden); edit own log (200 OK).
- **Definition of Done:** Update health log endpoint functional.

### Issue #73: REST API: Delete Health Log Entry
- **Title:** `[Phase-4] Implement DELETE /api/v1/health-logs/:id Endpoint`
- **Description:** Endpoint allowing user to delete a mistaken health log entry.
- **Acceptance Criteria:** Ensures log belongs to authenticated user; deletes row from database.
- **Dependencies:** Issue #30, Issue #69
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] DELETE `/api/v1/health-logs/:id`; verify row removal.
- **Definition of Done:** Delete health log endpoint active.

### Issue #74: Metric Specific Aggregation Engine (BP Averages)
- **Title:** `[Phase-4] Implement Blood Pressure Aggregation Summary Service`
- **Description:** Method calculating 7-day and 30-day average Systolic and Diastolic BP readings for a user.
- **Acceptance Criteria:** Returns average values, total reading counts, and min/max bounds.
- **Dependencies:** Issue #69
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test with 10 sample BP logs; verify average math.
- **Definition of Done:** BP aggregation service complete.

### Issue #75: Metric Specific Aggregation Engine (Glucose Trends)
- **Title:** `[Phase-4] Implement Blood Glucose Aggregation Summary Service`
- **Description:** Method calculating 7-day and 30-day average fasting and post-meal glucose values.
- **Acceptance Criteria:** Grouped by measurement context (Fasting vs Post-prandial).
- **Dependencies:** Issue #69
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test with glucose logs; verify category breakdown.
- **Definition of Done:** Glucose aggregation service complete.

### Issue #76: Metric Specific Aggregation Engine (Weight & Hydration)
- **Title:** `[Phase-4] Implement Weight and Hydration Summary Service`
- **Description:** Method tracking total weekly water intake volume and weight delta over 30 days.
- **Acceptance Criteria:** Computes total daily water ml and weight change percentage.
- **Dependencies:** Issue #69
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test weight change calculations.
- **Definition of Done:** Weight/Hydration summary complete.

### Issue #77: Database Unit of Measurement Normalizer
- **Title:** `[Phase-4] Implement Metric Unit Conversion Service`
- **Description:** Automatically convert units to standardized storage bases (e.g., `lbs` to `kg`, `mmol/L` to `mg/dL`).
- **Acceptance Criteria:** Stores standardized values with unit flag for clean chart rendering.
- **Dependencies:** Issue #69
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Input `165 lbs` -> verify stored as `74.84 kg`.
- **Definition of Done:** Unit conversion service unit-tested.

### Issue #78: Duplicate Log Prevention Window
- **Title:** `[Phase-4] Implement 60-Second Identical Log Guard`
- **Description:** Block duplicate metric entries sent within 60 seconds with identical values.
- **Acceptance Criteria:** Rejects duplicate entry and informs user: *"Log already recorded 20 seconds ago."*.
- **Dependencies:** Issue #69
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send identical BP reading twice in 10s; check prevention.
- **Definition of Done:** Duplicate log guard active.

### Issue #79: Health Log Owner Isolation Guard
- **Title:** `[Phase-4] Audit Database Row Level Ownership Guard`
- **Description:** Middleware ensuring all database queries strictly append `WHERE userId = :currentUserId`.
- **Acceptance Criteria:** Zero possibility of cross-tenant data leakage.
- **Dependencies:** Issue #71
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Security audit query generator code.
- **Definition of Done:** Row level isolation verified.

### Issue #80: Historical Data Range Expiration Job (Free Tier 60-Day Limit)
- **Title:** `[Phase-4] Implement 60-Day Log Archival Cron Job`
- **Description:** Cron job purging or archiving health logs older than 60 days for non-subscribed Free tier users.
- **Acceptance Criteria:** Deletes/archives logs >60 days old for Free users; retains all logs for Pro/Family users.
- **Dependencies:** Issue #69
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Seed log 61 days old for Free user; run cron; verify purge.
- **Definition of Done:** 60-day archival job functional.

### Issue #81: CSV Log Export Endpoint
- **Title:** `[Phase-4] Implement GET /api/v1/health-logs/export/csv`
- **Description:** REST route streaming user's historical health logs formatted as downloadable CSV file.
- **Acceptance Criteria:** Streams valid CSV file with columns: Date, Metric, Value, Unit, Notes.
- **Dependencies:** Issue #71
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Request CSV download; inspect file contents in Excel/Google Sheets.
- **Definition of Done:** CSV export endpoint active.

### Issue #82: HealthTracker Unit & Integration Tests
- **Title:** `[Phase-4] Write Test Suite for HealthTrackerModule`
- **Description:** Unit and integration tests covering metric insertion, aggregations, conversions, and API routes.
- **Acceptance Criteria:** >85% test coverage on `HealthTrackerModule`.
- **Dependencies:** Issues #66 through #81
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Execute `npm run test` for health-tracker module.
- **Definition of Done:** Test suite passing.

### Issue #83: Database Query Sub-10ms Performance Benchmark
- **Title:** `[Phase-4] Query Execution Benchmark Test`
- **Description:** Benchmark time-series dashboard queries against database table populated with 100,000 mock logs.
- **Acceptance Criteria:** Dashboard queries execute in <10ms utilizing compound indexes.
- **Dependencies:** Issue #68
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run EXPLAIN ANALYZE on index queries.
- **Definition of Done:** Query benchmark verified.

### Issue #84: Next.js Mock Visualizer Component Setup
- **Title:** `[Phase-4] Build Reusable Health Metric Chart Card Component`
- **Description:** Create React component in frontend using `Recharts` to display vital trend lines over time.
- **Acceptance Criteria:** Renders responsive line chart for Blood Pressure, Sugar, and Weight logs.
- **Dependencies:** Issue #4, Issue #71
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Pass mock data array; check chart rendering.
- **Definition of Done:** Chart visualizer component ready for dashboard integration.

### Issue #85: Phase 4 Completion Review
- **Title:** `[Phase-4] Phase 4 Sign-off & Audit`
- **Description:** Audit `HealthTrackerModule` against Database Rules (Zero raw text storage verified).
- **Acceptance Criteria:** All Phase 4 requirements met; code committed.
- **Dependencies:** Issues #66 through #84
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Verify zero raw message columns exist in database schema.
- **Definition of Done:** Phase 4 sign-off complete.

---

## Phase 5: Habit Streaks & Accountability Engine (#86 - #105)

### Issue #86: AccountabilityModule NestJS Scaffold
- **Title:** `[Phase-5] Scaffold AccountabilityModule Directory`
- **Description:** Create `AccountabilityModule`, `AccountabilityController`, and `AccountabilityService` in `backend/src/modules/accountability/`.
- **Acceptance Criteria:** Module registered in main NestJS application.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Verify module initializes.
- **Definition of Done:** `AccountabilityModule` scaffolded.

### Issue #87: HabitStreak Prisma Schema Definition
- **Title:** `[Phase-5] Define HabitStreak Model in Prisma Schema`
- **Description:** Add `HabitStreak` model to `schema.prisma` with fields: `id`, `userId` (unique FK), `currentStreak`, `longestStreak`, `lastLoggedAt`, `updatedAt`.
- **Acceptance Criteria:** 1-to-1 relationship defined between `User` and `HabitStreak`.
- **Dependencies:** Issue #6, Issue #7
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Execute Prisma migration; check database table structure.
- **Definition of Done:** `habit_streaks` table created.

### Issue #88: Habit Streak Initialization Handler
- **Title:** `[Phase-5] Auto-create HabitStreak Row on User Registration`
- **Description:** Automatically instantiate `HabitStreak` row (`currentStreak: 0`, `longestStreak: 0`) whenever a new user registers.
- **Acceptance Criteria:** Every user has guaranteed 1-to-1 `HabitStreak` record.
- **Dependencies:** Issue #27, Issue #87
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Register new user; verify `habit_streaks` entry created.
- **Definition of Done:** Automatic streak initialization active.

### Issue #89: Streak Update Logic Engine
- **Title:** `[Phase-5] Implement Daily Streak Calculation Engine`
- **Description:** Service method called upon logging a vital. Increments `currentStreak` if last log was yesterday; preserves streak if logged today; resets to 1 if >1 day missed.
- **Acceptance Criteria:** Correctly calculates consecutive active day counter based on user's timezone.
- **Dependencies:** Issue #87
- **Priority:** High | **Complexity:** High | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Unit test streak logic across calendar days, timezone shifts, and multi-day gaps.
- **Definition of Done:** Streak calculation engine unit-tested.

### Issue #90: Longest Streak Milestone Tracker
- **Title:** `[Phase-5] Implement Longest Streak High-Water Mark Engine`
- **Description:** Automatically update `longestStreak = currentStreak` whenever `currentStreak` exceeds existing all-time record.
- **Acceptance Criteria:** `longestStreak` preserved even when `currentStreak` resets to 0.
- **Dependencies:** Issue #89
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Increment streak to 5 -> reset current to 0 -> verify longest remains 5.
- **Definition of Done:** High-water mark tracking functional.

### Issue #91: Connect Ingestion Engine to Streak Counter
- **Title:** `[Phase-5] Trigger Streak Update on Health Log Persistence`
- **Description:** Connect `HealthTrackerService` to invoke `AccountabilityService.processActivity()` whenever a vital is logged.
- **Acceptance Criteria:** WhatsApp text `"BP 120/80"` automatically updates user's active streak.
- **Dependencies:** Issue #70, Issue #89
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send mock WhatsApp message; verify `current_streak` increment in DB.
- **Definition of Done:** Logging events automatically update streak counter.

### Issue #92: WhatsApp Streak Badge Response Renderer
- **Title:** `[Phase-5] Render WhatsApp Streak Badge Confirmation Text`
- **Description:** Append active streak badge to outbound WhatsApp log confirmations (e.g., *"✅ Logged: BP 120/80. 🔥 5-Day Streak Active!"*).
- **Acceptance Criteria:** WhatsApp message displays fire emoji badge and current streak number.
- **Dependencies:** Issue #54, Issue #91
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Check rendered WhatsApp response text for streak badge.
- **Definition of Done:** Streak badge appended to log responses.

### Issue #93: Milestone Celebration WhatsApp Dispatcher
- **Title:** `[Phase-5] Build Milestone Celebration Alert Engine`
- **Description:** Dispatch special celebration message when user reaches 7-day, 30-day, 90-day, or 365-day consistency milestones.
- **Acceptance Criteria:** Dispatches celebratory message: *"🎉 Congratulations Arthur! You reached a 30-Day Health Streak!"*.
- **Dependencies:** Issue #52, Issue #89
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Set streak to 7; verify milestone message dispatch.
- **Definition of Done:** Milestone celebration dispatches active.

### Issue #94: Rest Day / Freeze Pass Mechanism (Pro Plan)
- **Title:** `[Phase-5] Implement Streak Saver / Freeze Pass Engine`
- **Description:** Allow Pro/Family plan users 1 monthly "Streak Freeze" preserving their streak if they miss a single day.
- **Acceptance Criteria:** Freezes streak once per month for paid users instead of resetting to 0.
- **Dependencies:** Issue #89
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Test missed day for Pro user with active freeze pass -> verify streak maintained.
- **Definition of Done:** Streak freeze logic functional.

### Issue #95: REST API: Fetch User Streak Information
- **Title:** `[Phase-5] Implement GET /api/v1/accountability/streak`
- **Description:** REST endpoint returning current streak, longest streak, last logged timestamp, and active milestone badges for dashboard.
- **Acceptance Criteria:** Requires valid JWT; returns JSON streak summary.
- **Dependencies:** Issue #30, Issue #89
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] GET `/api/v1/accountability/streak`; verify response JSON fields.
- **Definition of Done:** Streak API endpoint active.

### Issue #96: Next.js Habit Streak Widget Component
- **Title:** `[Phase-5] Build React Habit Streak Card Component`
- **Description:** Create UI card in frontend displaying current streak counter, fire animation, and progress bar to next milestone badge.
- **Acceptance Criteria:** Renders animated streak widget on web dashboard.
- **Dependencies:** Issue #4, Issue #95
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Render component with mock streak value (e.g. 14 days); check visual display.
- **Definition of Done:** Streak widget ready for web portal.

### Issue #97: Midnight Timezone Reset Scheduler Job
- **Title:** `[Phase-5] Implement Midnight Streak Check Cron Job`
- **Description:** Hourly cron job evaluating active users whose local midnight has passed without a log entry, handling resets.
- **Acceptance Criteria:** Resets `currentStreak = 0` if user missed logging during their local calendar day.
- **Dependencies:** Issue #89
- **Priority:** High | **Complexity:** High | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Simulate local midnight passage without log; check streak reset to 0.
- **Definition of Done:** Midnight streak reset job operational.

### Issue #98: Accountability Nudge Dispatcher (WhatsApp)
- **Title:** `[Phase-5] Implement Afternoon Accountability Nudge Engine`
- **Description:** Automated dispatch at 04:00 PM local time to users with active streaks (>3 days) who have not logged any vitals yet today.
- **Acceptance Criteria:** Sends gentle nudge: *"Hey Arthur, keep your 5-day streak alive! Reply with today's BP or water intake."*.
- **Dependencies:** Issue #52, Issue #97
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger nudge job for target test user; verify message delivery.
- **Definition of Done:** Accountability nudge dispatcher active.

### Issue #99: Weekly Habit Consistency Score Calculator
- **Title:** `[Phase-5] Implement Weekly Adherence Score Engine`
- **Description:** Compute weekly logging consistency percentage (e.g., 6 out of 7 days logged = 85.7% consistency score).
- **Acceptance Criteria:** Calculates score for web dashboard and weekly report.
- **Dependencies:** Issue #89
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Unit test calculation logic for 5/7 days.
- **Definition of Done:** Consistency score calculator functional.

### Issue #100: User Timezone Change Streak Handler
- **Title:** `[Phase-5] Handle Timezone Updates Without Breaking Streaks`
- **Description:** Recalculate streak boundaries when user updates their timezone setting to prevent invalid resets.
- **Acceptance Criteria:** Adjusts `lastLoggedAt` boundary offset on timezone change.
- **Dependencies:** Issue #89
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Update timezone from UTC to Asia/Kolkata; check streak integrity.
- **Definition of Done:** Timezone change streak handler verified.

### Issue #101: Accountability Module Unit Tests
- **Title:** `[Phase-5] Unit Tests for Accountability & Streak Service`
- **Description:** Comprehensive unit tests for streak increments, resets, freeze passes, and timezone calculations.
- **Acceptance Criteria:** >90% test coverage on `AccountabilityService`.
- **Dependencies:** Issues #86 through #100
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Run `npm run test` for accountability module.
- **Definition of Done:** Test suite passing.

### Issue #102: Streak Reset Protection Audit
- **Title:** `[Phase-5] Audit Edge Cases for False Streak Resets`
- **Description:** Edge-case audit ensuring server downtime or delayed queue processing never causes false streak resets.
- **Acceptance Criteria:** Outages use queue timestamp rather than processing timestamp for streak calculation.
- **Dependencies:** Issue #89
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Simulate 2-hour queue delay; verify streak evaluates original message timestamp.
- **Definition of Done:** False reset protection active.

### Issue #103: Next.js Milestone Badge Gallery View
- **Title:** `[Phase-5] Build React Milestone Badge Gallery UI`
- **Description:** Frontend component displaying locked and unlocked achievement badges (7-Day, 30-Day, 90-Day, 365-Day).
- **Acceptance Criteria:** Visual grid showing earned badges in full color and locked badges as greyed out icons.
- **Dependencies:** Issue #4, Issue #95
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Render gallery with 2 unlocked badges; verify visual states.
- **Definition of Done:** Badge gallery UI component ready.

### Issue #104: Rest API: Manual Streak Recovery Request
- **Title:** `[Phase-5] Implement POST /api/v1/accountability/streak/recover`
- **Description:** Support route allowing user to request 1-time manual streak recovery after valid support review.
- **Acceptance Criteria:** Allows administrative override to restore lost streak.
- **Dependencies:** Issue #89
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Call recovery endpoint; verify streak restored to previous value.
- **Definition of Done:** Streak recovery route functional.

### Issue #105: Phase 5 Completion Sign-off
- **Title:** `[Phase-5] Phase 5 Accountability Engine Audit`
- **Description:** Sign-off verifying that accountability and streak mechanisms meet Project Constitution mandates.
- **Acceptance Criteria:** All Phase 5 requirements verified; code committed.
- **Dependencies:** Issues #86 through #104
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 5 sign-off complete.

---

## Phase 6: Dynamic Scheduler & Caregiver Alarms (#106 - #130)

### Issue #106: SchedulerModule & NotificationModule Scaffold
- **Title:** `[Phase-6] Scaffold SchedulerModule and NotificationModule`
- **Description:** Create NestJS module scaffolds for `SchedulerModule` and `NotificationModule`.
- **Acceptance Criteria:** Modules registered in NestJS app root.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Modules load cleanly on boot.
- **Definition of Done:** Modules scaffolded.

### Issue #107: MedicationSchedule Prisma Model Definition
- **Title:** `[Phase-6] Define MedicationSchedule Entity in Prisma`
- **Description:** Add `MedicationSchedule` model to `schema.prisma` with fields: `id`, `userId`, `medicationName`, `dosage`, `cronExpression`, `isEnabled`, `createdAt`.
- **Acceptance Criteria:** Index on `(userId, isEnabled)`.
- **Dependencies:** Issue #6, Issue #7
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run Prisma migration; inspect database table.
- **Definition of Done:** `medication_schedules` table created.

### Issue #108: BullMQ Scheduler Delayed Queue Engine
- **Title:** `[Phase-6] Configure BullMQ Scheduler Queue Worker`
- **Description:** Create `scheduler-reminder-queue` worker executing dynamic medication alarm jobs.
- **Acceptance Criteria:** Worker dequeues job at target execution time and delegates to notification service.
- **Dependencies:** Issue #9, Issue #106
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Schedule test delayed job (10s delay); verify worker execution at exact target time.
- **Definition of Done:** Scheduler queue worker operational.

### Issue #109: Dynamic Cron to UTC Delayed Job Translator
- **Title:** `[Phase-6] Build Local Time to UTC Job Execution Calculator`
- **Description:** Service converting user's local cron expression (e.g., 08:00 AM in `America/New_York`) to UTC timestamp and scheduling BullMQ delayed job.
- **Acceptance Criteria:** Accurately accounts for timezone offsets and Daylight Saving Time shifts.
- **Dependencies:** Issue #108
- **Priority:** High | **Complexity:** High | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Unit test conversions across EST, PST, UTC, and IST timezones.
- **Definition of Done:** UTC job execution translator unit-tested.

### Issue #110: REST API: Create Medication Schedule
- **Title:** `[Phase-6] Implement POST /api/v1/schedules Endpoint`
- **Description:** Endpoint allowing user to add a new medication alarm (Medication name, dosage, time/cron).
- **Acceptance Criteria:** Validates input; saves DB entity; queues next BullMQ delayed reminder job.
- **Dependencies:** Issue #30, Issue #107, Issue #109
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] POST `/schedules`; verify DB row creation and BullMQ job enqueueing.
- **Definition of Done:** Create schedule endpoint operational.

### Issue #111: REST API: List & Delete Medication Schedules
- **Title:** `[Phase-6] Implement GET and DELETE /api/v1/schedules`
- **Description:** Routes to fetch user's active schedules and cancel/delete an existing schedule.
- **Acceptance Criteria:** Deleting schedule cancels corresponding active BullMQ delayed job.
- **Dependencies:** Issue #110
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] DELETE schedule; verify BullMQ job removed from queue.
- **Definition of Done:** List and Delete schedule routes active.

### Issue #112: Free Plan Schedule Limit Guard (Max 2 Schedules)
- **Title:** `[Phase-6] Enforce Free Plan Schedule Quantity Restriction`
- **Description:** Restrict Free tier users from creating more than 2 active medication schedules.
- **Acceptance Criteria:** Creating 3rd schedule on Free plan returns 403 Forbidden with upgrade prompt.
- **Dependencies:** Issue #110
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Attempt creating 3 schedules on Free account; verify rejection on 3rd attempt.
- **Definition of Done:** Schedule limit guard active.

### Issue #113: WhatsApp Interactive Medication Alarm Dispatcher
- **Title:** `[Phase-6] Dispatch WhatsApp Interactive Reminder Message`
- **Description:** Worker method building and sending WhatsApp Interactive Message template when reminder fires (`"⏰ Time for Metformin (500mg)"` with `[ Taken ]` and `[ Snooze 15m ]` buttons).
- **Acceptance Criteria:** Dispatches interactive template message to user's WhatsApp.
- **Dependencies:** Issue #52, Issue #108
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Trigger reminder job; check outbound WhatsApp message payload structure.
- **Definition of Done:** Interactive reminder dispatcher operational.

### Issue #114: Medication "Taken" Button Webhook Handler
- **Title:** `[Phase-6] Handle 'Taken' Interactive Button Selection`
- **Description:** Process `button_reply.id === 'action_taken'` webhook POST, marking dose status as `TAKEN` and incrementing habit streak.
- **Acceptance Criteria:** Updates compliance log; increments habit streak; replies: *"✅ Recorded: Metformin taken at 08:05 AM!"*.
- **Dependencies:** Issue #56, Issue #91
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Simulate 'Taken' button click webhook; verify DB status updated to `TAKEN`.
- **Definition of Done:** 'Taken' button handler functional.

### Issue #115: Medication "Snooze 15m" Button Webhook Handler
- **Title:** `[Phase-6] Handle 'Snooze 15m' Interactive Button Selection`
- **Description:** Process `button_reply.id === 'action_snooze_15'` webhook POST, re-queueing reminder job in BullMQ with 15-minute delay.
- **Acceptance Criteria:** Schedules new BullMQ delayed job for +15 minutes; replies: *"⏰ Reminder snoozed for 15 minutes."*.
- **Dependencies:** Issue #56, Issue #108
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Simulate 'Snooze' button click; verify new delayed job in queue.
- **Definition of Done:** 'Snooze' button handler functional.

### Issue #116: Unacknowledged Dose 2-Hour Timeout Monitor
- **Title:** `[Phase-6] Implement 2-Hour Unacknowledged Reminder Monitor`
- **Description:** Delayed job scheduled for +2 hours after reminder trigger. If status remains pending, flags dose as `MISSED`.
- **Acceptance Criteria:** Updates schedule log status to `MISSED` if no button click received within 120 minutes.
- **Dependencies:** Issue #108, Issue #114
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Simulate 2-hour timeout expiration; verify DB status set to `MISSED`.
- **Definition of Done:** Unacknowledged timeout monitor operational.

### Issue #117: Caregiver Phone Number Registration Schema
- **Title:** `[Phase-6] Add Caregiver Contact Fields to User Model`
- **Description:** Add `caregiverPhone` and `caregiverName` fields to `schema.prisma` `User` entity.
- **Acceptance Criteria:** Validates caregiver phone number in E.164 format.
- **Dependencies:** Issue #7
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Run Prisma migration; check table column creation.
- **Definition of Done:** Caregiver database fields added.

### Issue #118: REST API: Configure Caregiver Settings
- **Title:** `[Phase-6] Implement PUT /api/v1/user/caregiver Endpoint`
- **Description:** Endpoint allowing Pro and Family plan users to configure caregiver name and WhatsApp phone number.
- **Acceptance Criteria:** Restricts caregiver configuration to paid subscribers (Pro/Family).
- **Dependencies:** Issue #30, Issue #117
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Attempt setting caregiver on Free account (403 Forbidden); set on Pro account (200 OK).
- **Definition of Done:** Caregiver settings endpoint functional.

### Issue #119: Caregiver WhatsApp Missed Dose Alert Dispatcher
- **Title:** `[Phase-6] Build Caregiver Missed Dose Escalation Engine`
- **Description:** When dose changes to `MISSED`, check if user has active caregiver on paid plan, and dispatch urgent WhatsApp alert to caregiver.
- **Acceptance Criteria:** Sends WhatsApp alert: *"⚠️ Health Alert: Arthur missed their 08:00 AM Metformin dose."* within 120s of timeout.
- **Dependencies:** Issue #52, Issue #116, Issue #118
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Trigger `MISSED` event; verify alert dispatch to caregiver phone number.
- **Definition of Done:** Caregiver escalation dispatcher operational.

### Issue #120: Recurring Job Auto-Rescheduler Worker
- **Title:** `[Phase-6] Implement Next-Day Recurring Schedule Generator`
- **Description:** After a reminder executes, worker automatically calculates tomorrow's target UTC execution time and enqueues next BullMQ job.
- **Acceptance Criteria:** Seamless daily recurrence without manual cron re-registration.
- **Dependencies:** Issue #109
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Execute today's reminder; verify tomorrow's job queued in BullMQ.
- **Definition of Done:** Auto-rescheduler worker operational.

### Issue #121: Daytime Quiet Hours Guard
- **Title:** `[Phase-6] Implement Nighttime Quiet Hours Protection`
- **Description:** Prevent scheduling or dispatching reminders between 10:00 PM and 06:00 AM user local time unless explicitly overridden.
- **Acceptance Criteria:** Shifts nighttime notifications to morning buffer unless marked urgent.
- **Dependencies:** Issue #109
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test schedule set for 02:00 AM; check quiet hours warning.
- **Definition of Done:** Quiet hours guard active.

### Issue #122: Adherence Percentage Aggregator Service
- **Title:** `[Phase-6] Implement Medication Adherence Rate Engine`
- **Description:** Calculate user's 30-day adherence percentage (`TAKEN` doses / Total Scheduled Doses * 100).
- **Acceptance Criteria:** Returns overall adherence percentage for dashboard display.
- **Dependencies:** Issue #114, Issue #116
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Unit test math with 18 TAKEN out of 20 scheduled (90.0%).
- **Definition of Done:** Adherence aggregator service operational.

### Issue #123: Next.js Medication Schedule Manager UI Component
- **Title:** `[Phase-6] Build React Medication Schedule List & Form Component`
- **Description:** Create UI component in frontend to view active medication alarms, toggle enable/disable switches, and add new alarms.
- **Acceptance Criteria:** Interactive schedule manager rendering on web portal.
- **Dependencies:** Issue #4, Issue #110, Issue #111
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Add new schedule via form; verify UI table update.
- **Definition of Done:** Schedule manager UI ready.

### Issue #124: Next.js Caregiver Settings UI Component
- **Title:** `[Phase-6] Build React Caregiver Contact Config Component`
- **Description:** UI form component in frontend allowing Pro/Family users to manage caregiver notification preferences.
- **Acceptance Criteria:** Renders caregiver contact form with validation.
- **Dependencies:** Issue #4, Issue #118
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Submit caregiver phone; check success alert.
- **Definition of Done:** Caregiver UI component functional.

### Issue #125: Schedule Timezone Recalculation Engine
- **Title:** `[Phase-6] Handle Bulk Rescheduling on User Timezone Update`
- **Description:** When user changes timezone, purge all pending delayed BullMQ jobs for user and recalculate execution times in new timezone.
- **Acceptance Criteria:** Pending jobs re-queued cleanly with updated UTC delay offsets.
- **Dependencies:** Issue #109
- **Priority:** Medium | **Complexity:** High | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Change user timezone; inspect updated job execution delays in Redis.
- **Definition of Done:** Timezone bulk rescheduler operational.

### Issue #126: Scheduler Queue Performance Benchmark
- **Title:** `[Phase-6] Benchmark Scheduler Queue Under 10,000 Concurrent Jobs`
- **Description:** Populate Redis with 10,000 delayed reminder jobs and verify worker memory consumption and trigger precision (<1s variance).
- **Acceptance Criteria:** Reminders fire within 1 second of target execution timestamp.
- **Dependencies:** Issue #108
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Load test queue with 10,000 jobs; monitor execution timing.
- **Definition of Done:** Scheduler benchmark verified.

### Issue #127: Scheduler & Notification Unit Tests
- **Title:** `[Phase-6] Unit & Integration Tests for Scheduler & Notifications`
- **Description:** Write comprehensive unit tests for cron translations, BullMQ handlers, button webhooks, and caregiver alerts.
- **Acceptance Criteria:** >85% test coverage on `SchedulerModule` and `NotificationModule`.
- **Dependencies:** Issues #106 through #126
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Run `npm run test` for scheduler and notification modules.
- **Definition of Done:** Test suite passing.

### Issue #128: WhatsApp Interactive Button Timeout Fallback
- **Title:** `[Phase-6] Expire Stale WhatsApp Button Interactions`
- **Description:** Handle scenario where user taps an interactive button on a 3-day old reminder message.
- **Acceptance Criteria:** Rejects stale button click and replies: *"This reminder has expired. Please log your current status."*.
- **Dependencies:** Issue #114
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send button click with 72h old timestamp; verify expiration reply.
- **Definition of Done:** Stale button interaction guard active.

### Issue #129: Emergency Caregiver Escalation Audit
- **Title:** `[Phase-6] Audit Caregiver Alert Reliability`
- **Description:** End-to-end security and reliability audit of the caregiver escalation pipeline.
- **Acceptance Criteria:** Zero missed caregiver alerts during simulated outage recovery testing.
- **Dependencies:** Issue #119
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Simulate failure recovery; check delayed alert dispatches.
- **Definition of Done:** Caregiver alert audit complete.

### Issue #130: Phase 6 Completion Sign-off
- **Title:** `[Phase-6] Phase 6 Scheduler & Caregiver Engine Audit`
- **Description:** Final review of scheduler and notification modules against Project Constitution rules.
- **Acceptance Criteria:** All Phase 6 acceptance criteria met; code committed.
- **Dependencies:** Issues #106 through #129
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 6 sign-off complete.

---

## Phase 7: Async AI Weekly Digest Engine (#131 - #150)

### Issue #131: AIEngineModule NestJS Scaffold
- **Title:** `[Phase-7] Scaffold AIEngineModule Structure`
- **Description:** Create `AIEngineModule`, `AIEngineService`, and `OpenAiClientProvider` in `backend/src/modules/ai-engine/`.
- **Acceptance Criteria:** Module registered in main NestJS app.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Module loads cleanly.
- **Definition of Done:** `AIEngineModule` scaffolded.

### Issue #132: OpenAI API Client Configuration
- **Title:** `[Phase-7] Instantiate OpenAI API SDK Client`
- **Description:** Configure `openai` SDK client using `OPENAI_API_KEY` environment variable with configurable request timeouts (10s max).
- **Acceptance Criteria:** Successfully instantiates OpenAI client instance.
- **Dependencies:** Issue #5, Issue #131
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Validate key initialization in `onModuleInit`.
- **Definition of Done:** OpenAI SDK configured.

### Issue #133: BullMQ Async AI Digest Queue Setup
- **Title:** `[Phase-7] Configure BullMQ AI Insights Queue Worker`
- **Description:** Create BullMQ `ai-insights-queue` and worker class to process asynchronous Sunday weekly digest jobs (Concurrency: 2).
- **Acceptance Criteria:** Dequeues digest jobs and processes them asynchronously without blocking main thread.
- **Dependencies:** Issue #9, Issue #131
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Push mock AI job to queue; check execution.
- **Definition of Done:** AI insights queue worker operational.

### Issue #134: PII Anonymization Pre-Processor
- **Title:** `[Phase-7] Build PII Data Sanitizer for AI Prompts`
- **Description:** Pre-processor service stripping user names, phone numbers, email addresses, and addresses before constructing OpenAI API prompts.
- **Acceptance Criteria:** **Zero PII sent to OpenAI.** Prompt contains only anonymized dates, metric types, and numbers.
- **Dependencies:** Issue #131
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Pass User object with PII to sanitizer; verify output string contains zero personal identifiers.
- **Definition of Done:** PII anonymizer unit-tested.

### Issue #135: Weekly Health Data Aggregator for Prompts
- **Title:** `[Phase-7] Build 7-Day Metric Context Aggregator`
- **Description:** Service compiling user's past 7 days of health logs, adherence percentage, and streak length into structured JSON context string.
- **Acceptance Criteria:** Formats past 7 days data into compact JSON payload.
- **Dependencies:** Issue #74, Issue #99, Issue #122
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Aggregate 7 days mock logs; check JSON format.
- **Definition of Done:** 7-day metric aggregator complete.

### Issue #136: System Prompt Engineering (Weekly Summaries)
- **Title:** `[Phase-7] Engineer System Prompt for Weekly Health Summaries`
- **Description:** Construct strict system prompt instructing model `gpt-4o-mini` to generate short (3-4 sentences), encouraging, non-medical health summary digests.
- **Acceptance Criteria:** Prompt explicitly forbids diagnosing conditions or recommending prescription medication changes.
- **Dependencies:** Issue #131
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test system prompt against OpenAI playground; verify output tone and brevity.
- **Definition of Done:** System prompt finalized.

### Issue #137: Non-Medical Disclaimer Interceptor
- **Title:** `[Phase-7] Implement Mandatory Medical Disclaimer Appender`
- **Description:** Interceptor automatically appending standard medical disclaimer footer to 100% of outbound AI-generated responses.
- **Acceptance Criteria:** Appends: *"Disclaimer: This tracking summary is for informational purposes only and does not replace professional medical advice."*.
- **Dependencies:** Issue #131
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Pass raw AI string; verify footer disclaimer appended.
- **Definition of Done:** Disclaimer appender active.

### Issue #138: OpenAI Token & Cost Tracking Logger
- **Title:** `[Phase-7] Implement OpenAI API Token Usage & Cost Logger`
- **Description:** Service recording prompt tokens, completion tokens, and estimated cost ($) per weekly digest generation.
- **Acceptance Criteria:** Logs token metadata; throws alert if single execution cost exceeds $0.005.
- **Dependencies:** Issue #132
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Inspect log output after API completion for token counts.
- **Definition of Done:** Token cost tracker operational.

### Issue #139: Weekly Sunday Digest Scheduler Cron
- **Title:** `[Phase-7] Build Sunday 09:00 AM Weekly Digest Cron Trigger`
- **Description:** Cron job firing every Sunday at 09:00 AM user local time, enqueuing AI digest job into `ai-insights-queue` for all active subscribers.
- **Acceptance Criteria:** Enqueues weekly digest jobs for active Pro/Family users.
- **Dependencies:** Issue #109, Issue #133
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger Sunday cron job manually; check queue job population.
- **Definition of Done:** Weekly digest cron trigger active.

### Issue #140: WhatsApp AI Digest Message Dispatcher
- **Title:** `[Phase-7] Connect AI Digest Worker to Outbound WhatsApp Queue`
- **Description:** Worker logic taking completed AI summary text and dispatching to user's WhatsApp via `whatsapp-outbound-queue`.
- **Acceptance Criteria:** Delivers formatted weekly summary to user's WhatsApp chat.
- **Dependencies:** Issue #53, Issue #133, Issue #137
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Process test AI job; check WhatsApp message delivery.
- **Definition of Done:** AI digest outbound dispatcher functional.

### Issue #141: OpenAI API Error & Timeout Fallback
- **Title:** `[Phase-7] Implement AI Generation Error Fallback Handler`
- **Description:** If OpenAI API times out (10s) or fails, fallback to template-based deterministic summary without throwing error.
- **Acceptance Criteria:** Returns rule-based template summary if OpenAI API fails.
- **Dependencies:** Issue #132
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Pass invalid API key to trigger failure; verify fallback template output.
- **Definition of Done:** Error fallback handler operational.

### Issue #142: Free Tier Basic vs Paid Tier Advanced AI Digests
- **Title:** `[Phase-7] Implement Subscription Tier Guard for AI Insights`
- **Description:** Free users receive basic rule-based weekly stats; Pro/Family users receive advanced OpenAI trend digests.
- **Acceptance Criteria:** OpenAI API calls restricted to paid tier accounts (conserves tokens).
- **Dependencies:** Issue #133
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Process Free user -> rule template; process Pro user -> OpenAI call.
- **Definition of Done:** Tier guard active.

### Issue #143: Meal Photo Analysis Prompt Scaffold (Future Expansion)
- **Title:** `[Phase-7] Scaffold Meal Analysis Vision Prompt Structure`
- **Description:** Prepare Vision model prompt scaffold for future meal photo macro estimations per Project Constitution allowed AI scope.
- **Acceptance Criteria:** Prompt template defined and unit-tested with mock inputs.
- **Dependencies:** Issue #136
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test prompt against sample meal description.
- **Definition of Done:** Meal analysis prompt scaffold ready.

### Issue #144: User Health Question Answering Scaffold
- **Title:** `[Phase-7] Scaffold User Health Question Answering Service`
- **Description:** Service scaffold to handle direct user health questions (e.g. *"What is normal blood pressure?"*) using guarded RAG context.
- **Acceptance Criteria:** Responds with informational answer + mandatory medical disclaimer.
- **Dependencies:** Issue #136, Issue #137
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send mock health question; check answer format.
- **Definition of Done:** Question answering scaffold ready.

### Issue #145: OpenAI Rate Limiting & Queue Backpressure Engine
- **Title:** `[Phase-7] Implement OpenAI Rate Limit Backpressure Guard`
- **Description:** Throttle `ai-insights-queue` concurrency to stay comfortably within OpenAI API rate limits (TPM/RPM).
- **Acceptance Criteria:** Prevents 429 Rate Limit errors from OpenAI during batch Sunday runs.
- **Dependencies:** Issue #133
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Enqueue 50 concurrent AI jobs; check smooth rate-limited execution.
- **Definition of Done:** Queue backpressure guard active.

### Issue #146: Rest API: Trigger Manual AI Weekly Digest Re-generation
- **Title:** `[Phase-7] Implement POST /api/v1/analytics/weekly-digest/generate`
- **Description:** Endpoint allowing user to manually request a fresh weekly digest from web dashboard.
- **Acceptance Criteria:** Enqueues digest job for authenticated user (max 1 manual refresh per week).
- **Dependencies:** Issue #30, Issue #133
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] POST route; check job enqueueing in BullMQ.
- **Definition of Done:** Manual digest trigger endpoint active.

### Issue #147: AI Output Content Safety Filter
- **Title:** `[Phase-7] Implement Content Safety Post-Processor`
- **Description:** Filter checking AI completion text against forbidden medical keywords (e.g. prescribing specific drug dosages).
- **Acceptance Criteria:** Blocks completions containing restricted medical advice phrases.
- **Dependencies:** Issue #136
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Pass test completion containing forbidden phrase; verify rejection.
- **Definition of Done:** Content safety filter functional.

### Issue #148: AIEngineModule Unit & Integration Tests
- **Title:** `[Phase-7] Write Unit Tests for AIEngineModule`
- **Description:** Comprehensive unit tests for PII anonymization, system prompt generation, disclaimer appender, and error fallbacks.
- **Acceptance Criteria:** >85% test coverage on `AIEngineModule`.
- **Dependencies:** Issues #131 through #147
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Execute `npm run test` for AI module.
- **Definition of Done:** Test suite passing.

### Issue #149: Monthly AI Token Spend Audit Logger
- **Title:** `[Phase-7] Implement Monthly AI Spend Aggregator`
- **Description:** Database query calculating total monthly OpenAI token expenditure across all users.
- **Acceptance Criteria:** Returns total dollars spent on OpenAI API calls for current billing month.
- **Dependencies:** Issue #138
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Run spend query; check formatted dollar output.
- **Definition of Done:** Monthly spend aggregator active.

### Issue #150: Phase 7 Completion Sign-off
- **Title:** `[Phase-7] Phase 7 AI Rules Compliance Audit`
- **Description:** Sign-off verifying AI engine strictly follows Constitution Rules (No daily message parsing; async weekly digests only; disclaimers active).
- **Acceptance Criteria:** All Phase 7 criteria met; zero Constitution AI rule violations detected.
- **Dependencies:** Issues #131 through #149
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 7 sign-off complete.

---

## Phase 8: Next.js Web Dashboard & PDF Exporter (#151 - #180)

### Issue #151: Next.js Web Application Base Layout Setup
- **Title:** `[Phase-8] Build Web Dashboard Root Shell & Navigation Sidebar`
- **Description:** Implement responsive dashboard layout shell in Next.js App Router (`(dashboard)/layout.tsx`) with sidebar navigation, header, and user avatar dropdown.
- **Acceptance Criteria:** Responsive layout rendering on mobile, tablet, and desktop views.
- **Dependencies:** Issue #4, Issue #38
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Test layout responsiveness at 375px, 768px, 1440px viewport widths.
- **Definition of Done:** Dashboard layout shell rendering.

### Issue #152: Web Landing Page Hero & Value Prop Section
- **Title:** `[Phase-8] Build Marketing Landing Page Hero & Value Prop`
- **Description:** Create high-converting landing page (`(marketing)/page.tsx`) detailing WhatsApp accountability model, habit streaks, and CTA buttons.
- **Acceptance Criteria:** SEO-optimized page rendering cleanly with fast load speed.
- **Dependencies:** Issue #4
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Audit landing page using Lighthouse (Performance >90, SEO >90).
- **Definition of Done:** Landing page hero section complete.

### Issue #153: Web Landing Page Interactive Pricing Table
- **Title:** `[Phase-8] Build Marketing Pricing Tier Comparison Table`
- **Description:** Responsive pricing component showcasing Free, Pro ($7.99/mo), and Family ($14.99/mo) plan features with checkout buttons.
- **Acceptance Criteria:** Clear feature comparison breakdown with monthly/annual toggle.
- **Dependencies:** Issue #152
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Toggle billing interval switch; check price update.
- **Definition of Done:** Pricing table component ready.

### Issue #154: Passwordless Login Page UI (WhatsApp OTP)
- **Title:** `[Phase-8] Build Login Page with WhatsApp OTP Flow`
- **Description:** Implement `/login` page handling phone number entry, 6-digit OTP code input grid, and countdown resend timer.
- **Acceptance Criteria:** Seamless 2-step OTP login UI submitting to backend auth endpoints.
- **Dependencies:** Issue #22, Issue #26, Issue #38
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Complete full OTP flow on UI; verify redirect to `/dashboard`.
- **Definition of Done:** Login page UI operational.

### Issue #155: Dashboard Overview Page (`/dashboard`)
- **Title:** `[Phase-8] Build Primary Dashboard Overview Page`
- **Description:** Main dashboard page displaying current habit streak banner, recent vitals summary cards, and upcoming medication alarms.
- **Acceptance Criteria:** Renders user's live health status summary cards.
- **Dependencies:** Issue #71, Issue #95, Issue #151
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Verify summary card values match backend REST API responses.
- **Definition of Done:** Overview page complete.

### Issue #156: Blood Pressure Visualizer Component (Recharts)
- **Title:** `[Phase-8] Build Interactive Blood Pressure Chart Component`
- **Description:** Recharts line chart component displaying Systolic/Diastolic trends over 7d/30d/90d ranges with normal stage reference lines (120/80).
- **Acceptance Criteria:** Interactive chart with tooltips, date range toggles, and color-coded systolic/diastolic trend lines.
- **Dependencies:** Issue #74, Issue #84
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Hover chart data points; verify tooltip values.
- **Definition of Done:** BP visualizer chart component complete.

### Issue #157: Blood Glucose Visualizer Component (Recharts)
- **Title:** `[Phase-8] Build Interactive Blood Glucose Chart Component`
- **Description:** Recharts component rendering fasting vs post-meal glucose readings over time with target range indicators.
- **Acceptance Criteria:** Clear visual distinction between Fasting and Post-prandial entries.
- **Dependencies:** Issue #75, Issue #84
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Toggle Fasting/Post-meal filters; check chart update.
- **Definition of Done:** Glucose visualizer chart component complete.

### Issue #158: Weight & Hydration Trend Components
- **Title:** `[Phase-8] Build Weight & Hydration Visualizer Cards`
- **Description:** Render weight trend area chart and daily hydration bar chart visualizers.
- **Acceptance Criteria:** Renders responsive weight and water progress bars.
- **Dependencies:** Issue #76, Issue #84
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Check chart rendering on mobile view.
- **Definition of Done:** Weight & Hydration charts complete.

### Issue #159: Health Logs Management Table Component
- **Title:** `[Phase-8] Build Health Log Management Data Table`
- **Description:** Interactive data table component displaying historical health logs with search, metric type filter, edit modal, and delete button.
- **Acceptance Criteria:** Supports sorting, metric filtering, inline editing, and deletion.
- **Dependencies:** Issue #71, Issue #72, Issue #73
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Filter table by Blood Pressure; edit log entry; verify table refresh.
- **Definition of Done:** Health logs management table operational.

### Issue #160: Edit Log Modal Form Component
- **Title:** `[Phase-8] Build React Log Entry Edit Modal Form`
- **Description:** Modal dialog component allowing user to correct numeric values or notes of a historical health log.
- **Acceptance Criteria:** Form validates inputs and updates log via REST API.
- **Dependencies:** Issue #72, Issue #159
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Submit updated value; verify modal closes and table refreshes.
- **Definition of Done:** Edit log modal form complete.

### Issue #161: Medication Schedule Management Page (`/dashboard/schedules`)
- **Title:** `[Phase-8] Build Medication Schedule Management Page`
- **Description:** Full page in web portal listing active medication alarms, enable/disable switches, and modal form to add new schedules.
- **Acceptance Criteria:** Complete CRUD management of user medication schedules from web.
- **Dependencies:** Issue #110, Issue #111, Issue #123
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Create new schedule from web UI; toggle switch; delete schedule.
- **Definition of Done:** Schedule management page operational.

### Issue #162: Caregiver Settings Management Page (`/dashboard/caregiver`)
- **Title:** `[Phase-8] Build Caregiver Settings & Alert Config Page`
- **Description:** Page for Pro/Family users to configure caregiver contact details and set missed dose escalation sensitivity.
- **Acceptance Criteria:** Form saves caregiver details; prompts Free tier users to upgrade if accessed.
- **Dependencies:** Issue #118, Issue #124
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Save caregiver details; check success toast notification.
- **Definition of Done:** Caregiver management page complete.

### Issue #163: User Profile & Preferences Page (`/dashboard/settings`)
- **Title:** `[Phase-8] Build User Account Settings Page`
- **Description:** Page to update Full Name, Timezone selection dropdown, measurement unit preferences, and export data options.
- **Acceptance Criteria:** Saves user preferences to backend; updates active app timezone.
- **Dependencies:** Issue #7, Issue #30
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Change timezone from dropdown; verify success response.
- **Definition of Done:** Settings page operational.

### Issue #164: Doctor PDF Report HTML/CSS Template
- **Title:** `[Phase-8] Design Professional Printable Doctor PDF HTML Template`
- **Description:** Clean, HIPAA-styled HTML/CSS print template for generating doctor health summary reports (Header, Patient Info, Summary Stats, Charts, Log Tables, Disclaimer Footer).
- **Acceptance Criteria:** Renders cleanly on standard A4 page layout with print CSS styling.
- **Dependencies:** Issue #151
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Preview HTML template in browser print preview mode.
- **Definition of Done:** Doctor PDF template complete.

### Issue #165: Server-side PDF Generator Service (Puppeteer/PDFKit)
- **Title:** `[Phase-8] Implement Server-side PDF Rendering Service`
- **Description:** `AnalyticsModule` service using Puppeteer or PDFKit to compile user's 30-day health data into PDF stream.
- **Acceptance Criteria:** Generates downloadable PDF binary buffer in <2.5 seconds.
- **Dependencies:** Issue #74, Issue #164
- **Priority:** High | **Complexity:** High | **Est. Time:** 4 Hours
- **Testing Checklist:** [ ] Trigger PDF generation service; measure execution duration and inspect output PDF.
- **Definition of Done:** PDF generation service operational.

### Issue #166: REST API: Stream Doctor PDF Report
- **Title:** `[Phase-8] Implement GET /api/v1/reports/pdf Endpoint`
- **Description:** Endpoint streaming generated PDF report with HTTP headers `Content-Type: application/pdf` and `Content-Disposition: attachment; filename="Doctor_Report.pdf"`.
- **Acceptance Criteria:** Browser prompts user to save PDF file download.
- **Dependencies:** Issue #165
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Access route from browser; verify PDF file downloads cleanly.
- **Definition of Done:** PDF streaming endpoint active.

### Issue #167: Download Doctor PDF Button Component
- **Title:** `[Phase-8] Build Download Doctor PDF Button & Modal Component`
- **Description:** Dashboard button triggering date range selection modal (7d, 30d, 90d) and executing PDF report download.
- **Acceptance Criteria:** Button shows loading spinner during generation and triggers browser file save.
- **Dependencies:** Issue #166
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Click download button; verify loading state and file download.
- **Definition of Done:** PDF download button component ready.

### Issue #168: Family Plan Management Page (`/dashboard/family`)
- **Title:** `[Phase-8] Build Family Plan Group Management Page`
- **Description:** Page for Family Plan owners to invite up to 3 family members by WhatsApp phone number and manage sharing permissions.
- **Acceptance Criteria:** Owner can send invites, view member status, and revoke access.
- **Dependencies:** Issue #13, Issue #14 (Flows)
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Invite test family member; check table status update.
- **Definition of Done:** Family management page complete.

### Issue #169: Family Invite Accept Page (`/family/join`)
- **Title:** `[Phase-8] Build Family Invite Acceptance Page`
- **Description:** Page handling family invitation token validation when relative opens invite link from WhatsApp.
- **Acceptance Criteria:** Binds invited relative's account to parent Family Plan.
- **Dependencies:** Issue #168
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Open join link with valid token; verify success message.
- **Definition of Done:** Family invite join page complete.

### Issue #170: SEO Meta Tags & Open Graph Setup
- **Title:** `[Phase-8] Add Dynamic SEO Meta Tags & OpenGraph Images`
- **Description:** Configure Next.js Metadata API for all public pages (`title`, `description`, `og:image`, `twitter:card`).
- **Acceptance Criteria:** Public pages render structured SEO tags verified via social preview tools.
- **Dependencies:** Issue #152
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Test URL on opengraph.dev preview.
- **Definition of Done:** SEO metadata configured.

### Issue #171: Web Dashboard Dark / Light Theme Toggle
- **Title:** `[Phase-8] Implement Tailwind Dark / Light Theme Support`
- **Description:** Add theme provider supporting dark mode, light mode, and system default preference.
- **Acceptance Criteria:** Dashboard UI switches themes smoothly without layout flickering.
- **Dependencies:** Issue #151
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Toggle theme switch; check background and text colors.
- **Definition of Done:** Theme toggle operational.

### Issue #172: Mobile Touch-friendly Navigation Drawer
- **Title:** `[Phase-8] Build Mobile Touch Slide-out Drawer Navigation`
- **Description:** Responsive mobile slide-out drawer menu for screens <768px wide.
- **Acceptance Criteria:** Accessible drawer opening via hamburger icon on mobile viewports.
- **Dependencies:** Issue #151
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test drawer open/close gestures on mobile device simulator.
- **Definition of Done:** Mobile drawer navigation complete.

### Issue #173: Toast Notification System (Sonner / React Hot Toast)
- **Title:** `[Phase-8] Integrate Global UI Toast Notification Provider`
- **Description:** Add `sonner` or `react-hot-toast` for displaying feedback toasts (success, error, info alerts).
- **Acceptance Criteria:** Clean feedback toast dispatches on API actions (e.g. *"Log deleted successfully"*).
- **Dependencies:** Issue #151
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Trigger success toast; verify auto-dismiss after 3 seconds.
- **Definition of Done:** Toast notification system active.

### Issue #174: Account Deletion Confirmation Modal Component
- **Title:** `[Phase-8] Build Account Deletion Confirmation Modal`
- **Description:** Modal requiring user to type `"DELETE"` before executing permanent account purge.
- **Acceptance Criteria:** Guarded deletion dialog executing DELETE API call.
- **Dependencies:** Issue #18 (Flows)
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Type wrong text (button disabled); type "DELETE" (button enables).
- **Definition of Done:** Account deletion modal functional.

### Issue #175: Frontend Form Validation Hook Integration (React Hook Form + Zod)
- **Title:** `[Phase-8] Standardize Form Validation via React Hook Form & Zod`
- **Description:** Bind `react-hook-form` and `zod` schema validation across all web portal form inputs.
- **Acceptance Criteria:** Inline error messages displayed immediately below invalid inputs.
- **Dependencies:** Issue #154, Issue #161
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Submit empty schedule form; check Zod error messages.
- **Definition of Done:** Client-side form validation standardized.

### Issue #176: Web Portal Accessibility (WCAG 2.1 AA Compliance)
- **Title:** `[Phase-8] Accessibility Audit & ARIA Label Fixes`
- **Description:** Audit web dashboard components for keyboard navigation, focus indicators, and ARIA labels.
- **Acceptance Criteria:** Passes WAVE accessibility auditor with zero major errors.
- **Dependencies:** Issues #151 through #175
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Navigate entire dashboard using keyboard `Tab` key.
- **Definition of Done:** Accessibility audit complete.

### Issue #177: Puppeteer Memory Consumption Optimizer
- **Title:** `[Phase-8] Optimize PDF Renderer Chromium Process Allocation`
- **Description:** Configure Puppeteer browser instance reuse to prevent spawning heavy Chromium instances on every PDF request.
- **Acceptance Criteria:** PDF generator reuses singleton browser instance; memory usage stays <150MB.
- **Dependencies:** Issue #165
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Generate 10 consecutive PDFs; monitor server RAM consumption.
- **Definition of Done:** PDF generator memory optimized.

### Issue #178: Dashboard Performance Optimization (Next.js Dynamic Imports)
- **Title:** `[Phase-8] Implement Dynamic Imports for Heavy Chart Components`
- **Description:** Use `next/dynamic` to lazy-load Recharts components, reducing initial JS bundle size.
- **Acceptance Criteria:** Initial JS bundle size reduced by >30%.
- **Dependencies:** Issue #156, Issue #157
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Inspect bundle size report via `@next/bundle-analyzer`.
- **Definition of Done:** Dashboard JS bundle optimized.

### Issue #179: Frontend End-to-End Test Suite (Playwright)
- **Title:** `[Phase-8] Write E2E Browser Test Suite using Playwright`
- **Description:** Automated Playwright tests covering Login -> View Dashboard -> View Charts -> Download PDF.
- **Acceptance Criteria:** End-to-end browser test suite passing cleanly in CI.
- **Dependencies:** Issues #151 through #178
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 4 Hours
- **Testing Checklist:** [ ] Execute `npx playwright test`.
- **Definition of Done:** E2E test suite passing.

### Issue #180: Phase 8 Web Portal & PDF Sign-off
- **Title:** `[Phase-8] Phase 8 Completion Review`
- **Description:** Sign-off verifying web portal quality, responsiveness, and doctor PDF export reliability.
- **Acceptance Criteria:** All Phase 8 criteria met; code committed.
- **Dependencies:** Issues #151 through #179
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 8 sign-off complete.

---

## Phase 9: Subscription Billing & Tiers (#181 - #205)

### Issue #181: BillingModule NestJS Scaffold
- **Title:** `[Phase-9] Scaffold BillingModule Controller and Service`
- **Description:** Create `BillingModule`, `BillingController`, and `BillingService` in `backend/src/modules/billing/`.
- **Acceptance Criteria:** Module registered in backend application root.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Module loads cleanly.
- **Definition of Done:** `BillingModule` scaffolded.

### Issue #182: Subscription Prisma Schema Model Definition
- **Title:** `[Phase-9] Define Subscription Model in Prisma Schema`
- **Description:** Add `Subscription` model to `schema.prisma` with fields: `id`, `userId`, `stripeCustomerId`, `stripeSubscriptionId`, `planStatus` (`FREE`, `PRO`, `FAMILY`), `currentPeriodEnd`, `createdAt`.
- **Acceptance Criteria:** 1-to-1 relationship between `User` and `Subscription`.
- **Dependencies:** Issue #6, Issue #7
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run Prisma migration; check database table structure.
- **Definition of Done:** `subscriptions` table created.

### Issue #183: Stripe SDK Initialization & Provider
- **Title:** `[Phase-9] Configure Stripe API SDK Client Provider`
- **Description:** Instantiate `stripe` SDK client using `STRIPE_SECRET_KEY` environment variable.
- **Acceptance Criteria:** SDK client initialized and injected into `BillingService`.
- **Dependencies:** Issue #5, Issue #181
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Validate key initialization in `onModuleInit`.
- **Definition of Done:** Stripe SDK client operational.

### Issue #184: Razorpay SDK Provider (Regional Alternative)
- **Title:** `[Phase-9] Configure Razorpay API SDK Client Provider`
- **Description:** Instantiate `razorpay` SDK client for regional INR payment processing support.
- **Acceptance Criteria:** SDK client initialized for regional checkout flows.
- **Dependencies:** Issue #5, Issue #181
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Validate Razorpay key initialization.
- **Definition of Done:** Razorpay provider ready.

### Issue #185: Stripe Customer Creation Service
- **Title:** `[Phase-9] Auto-create Stripe Customer on User Registration`
- **Description:** Service method creating a Stripe Customer entity (`stripe.customers.create`) when a user signs up.
- **Acceptance Criteria:** Saves `stripeCustomerId` in database `Subscription` row.
- **Dependencies:** Issue #27, Issue #182, Issue #183
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Register test user; check Stripe dashboard for Customer entry.
- **Definition of Done:** Stripe customer creation active.

### Issue #186: REST API: Create Stripe Checkout Session
- **Title:** `[Phase-9] Implement POST /api/v1/billing/checkout Endpoint`
- **Description:** Endpoint creating Stripe Checkout session URL for target plan (`PRO` or `FAMILY`) and interval (`monthly`/`yearly`).
- **Acceptance Criteria:** Returns checkout session URL (`url`) for client redirection.
- **Dependencies:** Issue #30, Issue #185
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] POST `/billing/checkout` with `plan: "PRO"`; verify valid Stripe checkout URL returned.
- **Definition of Done:** Checkout session endpoint operational.

### Issue #187: Stripe Webhook Listener Endpoint
- **Title:** `[Phase-9] Implement POST /api/v1/billing/webhook Endpoint`
- **Description:** Endpoint receiving raw asynchronous event webhooks from Stripe with cryptographic signature validation (`stripe.webhooks.constructEvent`).
- **Acceptance Criteria:** Rejects unverified webhook signatures; returns HTTP 200 for valid events.
- **Dependencies:** Issue #183
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Trigger test event via Stripe CLI (`stripe trigger checkout.session.completed`); check signature verification.
- **Definition of Done:** Stripe webhook listener active.

### Issue #188: Webhook Handler: `checkout.session.completed`
- **Title:** `[Phase-9] Handle Successful Checkout Session Webhook`
- **Description:** Process `checkout.session.completed` event, updating user's `Subscription` status to `PRO` or `FAMILY` and setting `currentPeriodEnd`.
- **Acceptance Criteria:** Upgrades plan status instantly in database upon successful payment.
- **Dependencies:** Issue #187
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger checkout completed event; verify DB `planStatus` changes to `PRO`.
- **Definition of Done:** Checkout completion webhook handler functional.

### Issue #189: Webhook Handler: `invoice.paid` (Recurring Renewal)
- **Title:** `[Phase-9] Handle Recurring Invoice Payment Webhook`
- **Description:** Process `invoice.paid` event, extending `currentPeriodEnd` date by 1 month or 1 year.
- **Acceptance Criteria:** Automatically extends subscription expiration date upon recurring renewal.
- **Dependencies:** Issue #187
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger `invoice.paid` event; verify extended `currentPeriodEnd` timestamp in DB.
- **Definition of Done:** Recurring renewal webhook handler operational.

### Issue #190: Webhook Handler: `customer.subscription.deleted`
- **Title:** `[Phase-9] Handle Subscription Cancellation Webhook`
- **Description:** Process `customer.subscription.deleted` event, reverting user `planStatus` back to `FREE` upon billing cycle expiration.
- **Acceptance Criteria:** Reverts account to `FREE` tier when subscription expires.
- **Dependencies:** Issue #187
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger subscription deleted event; verify DB `planStatus` changes to `FREE`.
- **Definition of Done:** Subscription cancellation webhook handler functional.

### Issue #191: Webhook Handler: `invoice.payment_failed` (Grace Period)
- **Title:** `[Phase-9] Handle Payment Failure & 3-Day Grace Period`
- **Description:** Handle `invoice.payment_failed` event by flagging account in `PAST_DUE` state and dispatching warning email/WhatsApp message.
- **Acceptance Criteria:** Enters 3-day grace period before locking paid features.
- **Dependencies:** Issue #187
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Trigger payment failed event; verify status changes to `PAST_DUE`.
- **Definition of Done:** Payment failure handler functional.

### Issue #192: Stripe Customer Portal Session Endpoint
- **Title:** `[Phase-9] Implement POST /api/v1/billing/portal Endpoint`
- **Description:** Endpoint generating Stripe Customer Portal URL (`stripe.billingPortal.sessions.create`) allowing users to manage cards and cancel billing.
- **Acceptance Criteria:** Returns customer portal URL for self-service billing management.
- **Dependencies:** Issue #30, Issue #185
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] POST `/billing/portal`; verify valid portal URL returned.
- **Definition of Done:** Customer portal route active.

### Issue #193: Plan Feature Access Control Guard
- **Title:** `[Phase-9] Build NestJS @RequirePlan() Feature Guard`
- **Description:** Decorator and guard `@RequirePlan('PRO')` enforcing plan tier requirements on restricted routes (e.g. Caregiver alerts, Unlimited PDF exports).
- **Acceptance Criteria:** Blocks Free users from accessing paid features with 403 Forbidden and upgrade prompt.
- **Dependencies:** Issue #30, Issue #182
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Attach guard to test route; request with Free account (reject) vs Pro account (allow).
- **Definition of Done:** Feature access guard ready for backend routes.

### Issue #194: REST API: Fetch Current Subscription Details
- **Title:** `[Phase-9] Implement GET /api/v1/billing/subscription`
- **Description:** Endpoint returning user's active plan status, renewal date, payment method summary, and family seat count.
- **Acceptance Criteria:** Returns JSON subscription details for web portal billing page.
- **Dependencies:** Issue #30, Issue #182
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] GET `/billing/subscription`; verify response JSON structure.
- **Definition of Done:** Subscription status route operational.

### Issue #195: Next.js Billing Management Page (`/dashboard/billing`)
- **Title:** `[Phase-9] Build Web Dashboard Billing & Invoices Page`
- **Description:** Page displaying current plan badge, renewal date, upgrade buttons, and link to Stripe Customer Portal.
- **Acceptance Criteria:** Complete subscription management dashboard for users.
- **Dependencies:** Issue #186, Issue #192, Issue #194
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Click Upgrade button -> verify redirect to Stripe Checkout.
- **Definition of Done:** Billing dashboard page complete.

### Issue #196: Web Billing Success & Cancel Return Pages
- **Title:** `[Phase-9] Build Checkout Return Handler Pages`
- **Description:** Pages `/billing/success` and `/billing/cancel` handling browser return from Stripe Checkout with status feedback.
- **Acceptance Criteria:** Success page polls backend for plan activation and displays confirmation banner.
- **Dependencies:** Issue #195
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Visit `/billing/success?session_id=xxx`; verify activation polling.
- **Definition of Done:** Checkout return pages complete.

### Issue #197: Razorpay Checkout Handler Integration
- **Title:** `[Phase-9] Build Razorpay Order Creation Endpoint`
- **Description:** Create `POST /api/v1/billing/razorpay/order` generating Razorpay Order ID for INR checkout flows.
- **Acceptance Criteria:** Returns valid Razorpay Order ID for frontend SDK initialization.
- **Dependencies:** Issue #184
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] POST order creation route; verify Razorpay order ID returned.
- **Definition of Done:** Razorpay order creation active.

### Issue #198: Razorpay Webhook Verification Handler
- **Title:** `[Phase-9] Implement Razorpay Webhook HMAC Verification`
- **Description:** Webhook POST route verifying `X-Razorpay-Signature` HMAC and handling `payment.captured` events.
- **Acceptance Criteria:** Verifies signature and provisions subscription upon successful Razorpay payment.
- **Dependencies:** Issue #197
- **Priority:** Medium | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Send mock Razorpay webhook; check signature validation and DB update.
- **Definition of Done:** Razorpay webhook handler operational.

### Issue #199: Subscription Proration Calculator Logic
- **Title:** `[Phase-9] Implement Plan Proration Upgrade Engine`
- **Description:** Handle upgrades from Pro to Family plan mid-billing cycle with automatic Stripe proration.
- **Acceptance Criteria:** Applies prorated credit for unused portion of Pro plan toward Family plan.
- **Dependencies:** Issue #186
- **Priority:** Low | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Test upgrade from Pro to Family; check prorated charge amount in Stripe.
- **Definition of Done:** Plan proration engine functional.

### Issue #200: Subscription Expiration Warning WhatsApp Dispatcher
- **Title:** `[Phase-9] Send WhatsApp Reminder 3 Days Before Renewal`
- **Description:** Dispatches courtesy WhatsApp message 3 days prior to recurring subscription renewal date.
- **Acceptance Criteria:** Sends notification: *"Your WhatsApp Health Companion subscription renews in 3 days ($7.99)."*.
- **Dependencies:** Issue #52, Issue #182
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Run renewal warning job; check message delivery.
- **Definition of Done:** Renewal warning dispatcher active.

### Issue #201: Billing Module Unit & Webhook Integration Tests
- **Title:** `[Phase-9] Write Test Suite for BillingModule`
- **Description:** Unit and integration tests covering checkout creation, webhook signature checks, and plan limit guards.
- **Acceptance Criteria:** >85% test coverage on `BillingModule`.
- **Dependencies:** Issues #181 through #200
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Execute `npm run test` for billing module.
- **Definition of Done:** Test suite passing.

### Issue #202: Webhook Replay Idempotency Guard
- **Title:** `[Phase-9] Implement Stripe Event ID Deduplication`
- **Description:** Deduplicate incoming Stripe webhooks using `evt_xxx` ID in Redis to prevent double-processing.
- **Acceptance Criteria:** Duplicate webhook events dropped instantly.
- **Dependencies:** Issue #8, Issue #187
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Replay identical Stripe webhook event; check deduplication.
- **Definition of Done:** Webhook idempotency guard active.

### Issue #203: Automated Invoice Email Dispatcher
- **Title:** `[Phase-9] Send Digital Payment Receipt Email`
- **Description:** Send PDF digital receipt email to user upon successful payment completion.
- **Acceptance Criteria:** Email delivered with transaction details and PDF receipt attachment.
- **Dependencies:** Issue #188
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Complete payment; check email inbox for receipt.
- **Definition of Done:** Invoice email dispatcher functional.

### Issue #204: Monthly Recurring Revenue (MRR) Telemetry Aggregator
- **Title:** `[Phase-9] Implement Internal MRR Telemetry Query`
- **Description:** Service computing live Monthly Recurring Revenue (MRR), subscriber counts by tier, and churn rate.
- **Acceptance Criteria:** Computes MRR metrics for admin telemetry dashboard.
- **Dependencies:** Issue #182
- **Priority:** Low | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Execute MRR query; check calculated dollar total.
- **Definition of Done:** MRR telemetry query operational.

### Issue #205: Phase 9 Completion Sign-off
- **Title:** `[Phase-9] Phase 9 Billing & Subscription Audit`
- **Description:** Complete sign-off verifying billing security, webhook signature checks, and tier limits.
- **Acceptance Criteria:** All Phase 9 acceptance criteria met; code committed.
- **Dependencies:** Issues #181 through #204
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Code review sign-off.
- **Definition of Done:** Phase 9 sign-off complete.

---

## Phase 10: Production VPS Deployment & Go-Live (#206 - #225)

### Issue #206: Production Docker Compose Configuration
- **Title:** `[Phase-10] Create Production docker-compose.prod.yml`
- **Description:** Write production Docker Compose file with optimized restart policies, production environment variables, logging drivers, and container resource limits.
- **Acceptance Criteria:** Containers configured with `restart: always` and memory/CPU limits.
- **Dependencies:** Issue #2
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Validate production compose file syntax via `docker compose -f docker-compose.prod.yml config`.
- **Definition of Done:** Production Docker Compose file ready.

### Issue #207: Backend Multi-stage Production Dockerfile
- **Title:** `[Phase-10] Optimize Backend Production Dockerfile Build`
- **Description:** Multi-stage Dockerfile in `backend/` using Alpine Linux base, pruning devDependencies to minimize image size (<150MB).
- **Acceptance Criteria:** Production Docker image built with minimal footprint and zero devDependencies.
- **Dependencies:** Issue #3
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Build production image; check image size via `docker images`.
- **Definition of Done:** Backend Dockerfile optimized.

### Issue #208: Frontend Standalone Production Dockerfile
- **Title:** `[Phase-10] Optimize Next.js Standalone Dockerfile Build`
- **Description:** Multi-stage Dockerfile utilizing Next.js standalone output mode (`output: 'standalone'`) for ultra-fast, lightweight container execution.
- **Acceptance Criteria:** Standalone Next.js container boots cleanly.
- **Dependencies:** Issue #4
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Build Next.js container; test standalone execution.
- **Definition of Done:** Frontend Dockerfile optimized.

### Issue #209: Ubuntu VPS Infrastructure Provisioning
- **Title:** `[Phase-10] Provision & Secure Ubuntu 24.04 LTS VPS Server`
- **Description:** Provision 4 vCPU, 8 GB RAM Ubuntu VPS (Hetzner / DigitalOcean), configure SSH key authentication, and disable root password login.
- **Acceptance Criteria:** VPS secured with SSH keys; password login disabled.
- **Dependencies:** None
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Attempt SSH with password (denied); SSH with key (accepted).
- **Definition of Done:** VPS server provisioned and secured.

### Issue #210: UFW Firewall Security Rules Setup
- **Title:** `[Phase-10] Configure UFW Firewall Port Restrictions`
- **Description:** Configure UFW firewall on VPS allowing only incoming ports 22 (SSH), 80 (HTTP), and 443 (HTTPS). Block ports 5432 (Postgres) and 6379 (Redis) from public internet.
- **Acceptance Criteria:** DB and Cache ports inaccessible externally.
- **Dependencies:** Issue #209
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Port scan VPS IP via Nmap; verify only 22, 80, 443 open.
- **Definition of Done:** Firewall rules active.

### Issue #211: Production Nginx Reverse Proxy Configuration
- **Title:** `[Phase-10] Configure Nginx Reverse Proxy & Header Routing`
- **Description:** Nginx configuration routing `/` to Next.js (port 3000) and `/api/v1/` to NestJS backend (port 3001) with gzip compression and proxy headers (`X-Forwarded-For`, `X-Real-IP`).
- **Acceptance Criteria:** Nginx proxies requests cleanly to appropriate containers.
- **Dependencies:** Issue #206, Issue #209
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Test Nginx proxy routing locally or on staging VPS.
- **Definition of Done:** Nginx configuration complete.

### Issue #212: SSL Certificate Automation (Let's Encrypt + Certbot)
- **Title:** `[Phase-10] Configure Automatic Let's Encrypt TLS 1.3 SSL`
- **Description:** Install Certbot on VPS and configure automated SSL certificate issuance and 90-day auto-renewal cron job for domain.
- **Acceptance Criteria:** Domain HTTPS connection scores A+ rating on SSLLabs; auto-renewal test succeeds.
- **Dependencies:** Issue #211
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run `certbot renew --dry-run`; check SSL rating on SSLLabs.
- **Definition of Done:** TLS 1.3 SSL active with auto-renewal.

### Issue #213: Automated Daily PostgreSQL S3 Backup Script
- **Title:** `[Phase-10] Create Automated Daily S3 Backup Shell Script`
- **Description:** Create shell script executing `pg_dump`, compressing output (`.sql.gz`), encrypting, and uploading to AWS S3 / Cloudflare R2 bucket with 30-day retention policy.
- **Acceptance Criteria:** Nightly cron executes DB backup to off-site cloud storage.
- **Dependencies:** Issue #209
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run backup script manually; check S3 bucket for dump file.
- **Definition of Done:** Automated S3 database backup operational.

### Issue #214: Database Disaster Recovery Verification Script
- **Title:** `[Phase-10] Build Database Restore Verification Script`
- **Description:** Script testing database restoration from latest S3 dump onto isolated test container to verify backup integrity.
- **Acceptance Criteria:** DB restores cleanly with zero schema errors.
- **Dependencies:** Issue #213
- **Priority:** High | **Complexity:** Low | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run restore verification script; check restored database table counts.
- **Definition of Done:** Disaster recovery procedure verified.

### Issue #215: Fail2ban Intrusion Prevention System Setup
- **Title:** `[Phase-10] Configure Fail2ban SSH Bruteforce Protection`
- **Description:** Install and configure `fail2ban` on VPS to automatically ban IP addresses with repeated failed SSH login attempts.
- **Acceptance Criteria:** Bans offending IP addresses after 5 failed SSH attempts for 24 hours.
- **Dependencies:** Issue #209
- **Priority:** Medium | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Check Fail2ban service status (`fail2ban-client status`).
- **Definition of Done:** Fail2ban active.

### Issue #216: Production Log Rotation Setup (Logrotate)
- **Title:** `[Phase-10] Configure Container Log Rotation Policy`
- **Description:** Configure `logrotate` and Docker daemon logging options (`max-size: "10m"`, `max-file: "3"`) to prevent container logs from filling disk space.
- **Acceptance Criteria:** Log files automatically cap at 10MB each with maximum 3 rotations retained.
- **Dependencies:** Issue #206
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Inspect `/etc/docker/daemon.json` logging config.
- **Definition of Done:** Container log rotation active.

### Issue #217: Health Check Uptime Monitor Integration
- **Title:** `[Phase-10] Configure External Uptime Monitoring (BetterStack / UptimeRobot)`
- **Description:** Configure external uptime monitor pinging `/api/v1/health` every 60 seconds with SMS/email alerts on downtime.
- **Acceptance Criteria:** Uptime monitor alerts developer within 2 minutes of server downtime.
- **Dependencies:** Issue #3, Issue #211
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Temporarily stop web service; check receipt of downtime alert.
- **Definition of Done:** Uptime monitoring active.

### Issue #218: Meta Webhook Production Endpoint Configuration
- **Title:** `[Phase-10] Register Live Meta WhatsApp Webhook URL`
- **Description:** Configure live production domain webhook URL (`https://yourhealthcompanion.com/api/v1/whatsapp/webhook`) in Meta App Dashboard.
- **Acceptance Criteria:** Meta Webhook status verified and active in production.
- **Dependencies:** Issue #42, Issue #212
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Verify Meta Cloud API webhook delivery logs in production.
- **Definition of Done:** Production webhook active.

### Issue #219: Production Database Migration Deployment Pipeline
- **Title:** `[Phase-10] Build Production DB Migration Execution Script`
- **Description:** Automated deployment script running `npx prisma migrate deploy` safely before launching new backend container version.
- **Acceptance Criteria:** Migrations apply zero-downtime schema updates cleanly.
- **Dependencies:** Issue #6, Issue #206
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Execute migration script against staging Postgres DB.
- **Definition of Done:** Migration pipeline operational.

### Issue #220: Zero-Downtime Deployment Script (`deploy.sh`)
- **Title:** `[Phase-10] Implement Automated One-Click VPS Deployment Script`
- **Description:** Create `infra/scripts/deploy.sh` script pulling latest git code, building Docker images, applying DB migrations, and executing rolling container restart.
- **Acceptance Criteria:** Single command `./deploy.sh` updates live server in <60 seconds without downtime.
- **Dependencies:** Issues #206 through #219
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Run `./deploy.sh` on staging VPS; verify continuous HTTP 200 uptime during restart.
- **Definition of Done:** One-click deployment script complete.

### Issue #221: Security Header Hardening (Helmet.js + Nginx)
- **Title:** `[Phase-10] Configure Production HTTP Security Headers`
- **Description:** Add `helmet` to NestJS and Nginx security headers (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Strict-Transport-Security`).
- **Acceptance Criteria:** Scores A rating on SecurityHeaders.com scanner.
- **Dependencies:** Issue #3, Issue #211
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Audit live domain on SecurityHeaders.com.
- **Definition of Done:** Security headers hardened.

### Issue #222: Production Environmental Secret Audit
- **Title:** `[Phase-10] Audit Environmental Secrets and Access Keys`
- **Description:** Verify all production secrets (`JWT_SECRET`, `WHATSAPP_APP_SECRET`, `STRIPE_SECRET_KEY`, `OPENAI_API_KEY`) are strong 64-char random strings stored exclusively in server environment variables.
- **Acceptance Criteria:** Zero hardcoded fallback secrets in codebase.
- **Dependencies:** Issue #5
- **Priority:** High | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Search codebase for hardcoded secret strings using git grep.
- **Definition of Done:** Production secret audit complete.

### Issue #223: Production Webhook & Queue Load Stress Test
- **Title:** `[Phase-10] Load Test Production Stack Under 1,000 Webhooks/min`
- **Description:** Run load test sending 1,000 simulated WhatsApp webhooks over 1 minute to production server to verify zero container crashes or queue drops.
- **Acceptance Criteria:** 100% of webhook requests acknowledged; queue drains cleanly without memory leaks.
- **Dependencies:** Issues #206 through #220
- **Priority:** High | **Complexity:** Medium | **Est. Time:** 2 Hours
- **Testing Checklist:** [ ] Run k6 stress script against production staging server.
- **Definition of Done:** Production load stress test passed.

### Issue #224: Final Pre-Launch Security & Quality Gate Checklist
- **Title:** `[Phase-10] Execute Pre-Launch CTO Security & Quality Checklist`
- **Description:** Comprehensive 50-point pre-launch verification checklist (SSL, Backups, Rate limits, Auth cookies, Webhook security, Disclaimers).
- **Acceptance Criteria:** 100% checklist items verified and signed off.
- **Dependencies:** Issues #1 through #223
- **Priority:** High | **Complexity:** Low | **Est. Time:** 3 Hours
- **Testing Checklist:** [ ] Verify all 50 pre-launch check items.
- **Definition of Done:** Pre-launch quality gate passed.

### Issue #225: Official MVP Production Go-Live Sign-Off
- **Title:** `[Phase-10] MVP Production Go-Live Sign-off & Launch`
- **Description:** Final sign-off marking **Your WhatsApp Health Companion MVP** live and operational in production.
- **Acceptance Criteria:** MVP deployed to production VPS; Meta WhatsApp Cloud API webhooks verified live; payments processing cleanly; zero critical errors.
- **Dependencies:** Issues #1 through #224
- **Priority:** Critical | **Complexity:** Low | **Est. Time:** 1 Hour
- **Testing Checklist:** [ ] Send live WhatsApp log message from personal phone; verify log saved, streak incremented, and response received.
- **Definition of Done:** **YOUR WHATSAPP HEALTH COMPANION MVP IS LIVE IN PRODUCTION!** 🚀
