# @health-companion/api

NestJS modular monolith API for **Your WhatsApp Health Companion**.

## Development

```bash
# From repository root
pnpm dev:api
```

Requires environment variables — copy root `.env.example` to `.env` and adjust values.

## Structure

```
src/
├── config/       # Environment validation and configuration
├── modules/      # Domain modules (added per development plan)
├── app.module.ts
└── main.ts
```

Business modules and REST endpoints are added in subsequent development phases.
