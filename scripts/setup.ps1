$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $PSScriptRoot
Set-Location $RootDir

Write-Host "==> Your WhatsApp Health Companion — local setup"

if (-not (Get-Command pnpm -ErrorAction SilentlyContinue)) {
  Write-Error "pnpm is required. Run: corepack enable; corepack prepare pnpm@9.15.4 --activate"
}

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
  Write-Warning "Docker not found. Infrastructure services will not start automatically."
}

if (-not (Test-Path ".env")) {
  Copy-Item ".env.example" ".env"
  Write-Host "Created .env from .env.example"
}

Write-Host "==> Installing dependencies"
pnpm install

Write-Host "==> Generating Prisma client"
pnpm db:generate

if (Get-Command docker -ErrorAction SilentlyContinue) {
  Write-Host "==> Starting PostgreSQL and Redis"
  docker compose up -d postgres redis
}

Write-Host ""
Write-Host "Setup complete."
Write-Host "  pnpm dev:api    — NestJS API (port 4000)"
Write-Host "  pnpm dev:web    — Next.js web (port 3000)"
Write-Host "  pnpm dev:worker — Reminders worker"
Write-Host "  pnpm dev        — API + web in parallel"
