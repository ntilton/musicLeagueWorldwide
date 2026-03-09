# Copilot Instructions

## Project overview
- Monorepo for a React frontend and Django REST API backend.
- Frontend lives in `frontend/`.
- Backend lives in `backend/`.

## Coding preferences
- Keep changes minimal, focused, and production-minded.
- Prefer clear, explicit naming over short names.
- Follow existing project patterns before introducing new abstractions.

## Backend conventions
- Use Django + DRF for API endpoints.
- Keep view logic small; move reusable logic into modules when it grows.
- Prefer function-based views until complexity requires class-based views.

## Frontend conventions
- Use React functional components and hooks.
- Keep components small and colocate simple styles.
- Prefer straightforward state management before introducing libraries.

## Workflow
- When adding endpoints, include URL wiring and a basic health/use-case check.
- Update docs in `docs/` when architectural decisions are made.
