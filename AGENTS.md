# Repository Guidelines

## Project Structure & Module Organization
This repository has two apps:

- `backend/`: Express + TypeScript API, Prisma schema, and seed data.
- `mobile/`: Expo React Native app styled with NativeWind.

Backend source lives in `backend/src`, organized by `controllers/`, `routes/`, and `services/`. Prisma files are in `backend/prisma/`. Mobile source lives in `mobile/src`, with `screens/`, `components/`, `navigation/`, `api/`, and shared `types/`. Keep new files inside the existing feature folders and follow the current suffix pattern such as `clientController.ts`, `rewardRoutes.ts`, and `DashboardScreen.tsx`.

## Build, Test, and Development Commands
Run commands from the relevant app directory.

- `cd backend && npm run dev`: start the API with `tsx watch`.
- `cd backend && npm run build`: compile backend TypeScript to `backend/dist`.
- `cd backend && npm run prisma:migrate`: apply local Prisma migrations.
- `cd backend && npm run seed`: load demo data.
- `cd mobile && npm run start`: start Expo.
- `cd mobile && npm run android` / `npm run ios` / `npm run web`: launch a target platform.
- `cd mobile && npm run typecheck`: run mobile TypeScript checks.

## Coding Style & Naming Conventions
TypeScript is strict in both apps; keep changes type-safe and small. Use 2-space indentation, camelCase for variables/functions, PascalCase for React components and screen files, and descriptive singular names for controllers and services. Match the existing module style: backend files are lowercase with role suffixes, while React component files use PascalCase. There is no lint script yet, so rely on TypeScript, consistent formatting, and focused diffs.

## Testing Guidelines
There is no automated test suite in the repository today. At minimum, run `backend npm run build` and `mobile npm run typecheck` before opening a PR. For backend changes, exercise the affected REST endpoints against the seeded database. For mobile changes, verify the impacted screen flow in Expo against a running backend.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so no local commit convention can be inferred. Use short, imperative commit messages such as `Add inactive client alert endpoint` or `Fix reward redemption refresh`. PRs should include a clear summary, affected areas (`backend`, `mobile`, or both), setup or migration notes, and screenshots or recordings for UI changes.

## Configuration Tips
Backend config lives in `backend/.env` and starts from `backend/.env.example`. Mobile expects `EXPO_PUBLIC_API_URL` in `mobile/.env`; use `http://localhost:4000` locally, `http://10.0.2.2:4000` for Android Emulator, or your LAN IP on a physical device.
