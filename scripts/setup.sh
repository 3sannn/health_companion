#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> Your WhatsApp Health Companion — local setup"

if ! command -v pnpm >/dev/null 2>&1; then
  echo "pnpm is required. Install: corepack enable && corepack prepare pnpm@9.15.4 --activate"
  exit 1
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "Warning: Docker not found. Infrastructure services will not start automatically."
fi

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

echo "==> Installing dependencies"
pnpm install

echo "==> Generating Prisma client"
pnpm db:generate

if command -v docker >/dev/null 2>&1; then
  echo "==> Starting PostgreSQL and Redis"
  docker compose up -d postgres redis
fi

echo ""
echo "Setup complete."
echo "  pnpm dev:api   — NestJS API (port 4000)"
echo "  pnpm dev:web   — Next.js web (port 3000)"
echo "  pnpm dev:worker — Reminders worker"
echo "  pnpm dev       — API + web in parallel"
