# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY workers/reminders/package.json ./workers/reminders/
COPY packages/database/package.json ./packages/database/
COPY packages/shared/package.json ./packages/shared/
RUN pnpm install --frozen-lockfile --filter @health-companion/worker-reminders...

FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/workers/reminders/node_modules ./workers/reminders/node_modules
COPY --from=deps /app/packages ./packages
COPY . .
RUN pnpm --filter @health-companion/database run generate
RUN pnpm --filter @health-companion/shared run build
RUN pnpm --filter @health-companion/database run build
RUN pnpm --filter @health-companion/worker-reminders run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 worker
USER worker
COPY --from=builder --chown=worker:nodejs /app/workers/reminders/dist ./dist
COPY --from=builder --chown=worker:nodejs /app/workers/reminders/package.json ./package.json
COPY --from=builder --chown=worker:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=worker:nodejs /app/packages/database/dist ./packages/database/dist
COPY --from=builder --chown=worker:nodejs /app/packages/database/package.json ./packages/database/package.json
COPY --from=builder --chown=worker:nodejs /app/packages/database/node_modules ./packages/database/node_modules
COPY --from=builder --chown=worker:nodejs /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder --chown=worker:nodejs /app/packages/shared/package.json ./packages/shared/package.json
CMD ["node", "dist/index.js"]
