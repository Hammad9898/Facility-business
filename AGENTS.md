# Codex Project Guide

## Project Overview

This repository contains the EPZA Enterprise Portal frontend. It is a React 18
application built with Vite and includes Investment Promotion, Engineering,
Facilities Management, HRMS, and other role-based workflows.

## Technology

- React 18 with JavaScript and JSX
- Vite 4
- Material UI and MUI Data Grid
- Redux Toolkit with persisted authentication state
- TanStack React Query for server state
- React Hook Form and Yup
- Axios
- React Router

## Important Directories

- `src/api/` - feature-specific API functions
- `src/components/` - shared UI and business modules
- `src/Layout/` - authenticated and guest layouts
- `src/Pages/` - route-level screens
- `src/redux/` - Redux store and slices
- `src/router/` - routes and access protection
- `src/services/` - shared service clients
- `src/helper/` and `src/helpers/` - authentication and utility helpers
- `src/utils/` - shared formatting, access, and Data Grid utilities
- `docs/` - backend contracts and project documentation

## Development Commands

```bash
npm install
npm run start:development
npm run lint
npm run build:development
git diff --check
```

The local development server normally runs on port `5175`. There is currently
no automated test script in `package.json`.

## Environment and Secrets

- Use `.env.development`, `.env.staging`, and `.env.production` for their
  corresponding modes.
- Never commit real credentials, access tokens, refresh tokens, or production
  secrets.
- Do not overwrite a developer's local environment values unless the task
  explicitly requires it.

## Implementation Conventions

- Follow the existing component and CSS patterns in the feature being changed.
- Use `src/services/axiosInstance.js` for authenticated API requests.
- Keep API calls in the appropriate file under `src/api/` when practical.
- Preserve permission-aware behavior and existing role/department checks.
- Treat API page numbers as one-based and MUI Data Grid page indexes as
  zero-based.
- Reset pagination when search, sorting, filters, or page size changes.
- Use the backend `totalCount` for server-side pagination and stable backend IDs
  for row keys.
- Do not invent placeholder records when an API returns no data.
- Keep original application uploads separate from later workflow or
  shortcoming-response documents.
- Resolve relative media paths against the configured media host, not the API
  endpoint.
- Show useful 401/403 feedback when a user remains on the current screen.

## Change Safety

- The working tree may contain unrelated developer changes. Preserve them and
  edit only files required by the current task.
- Avoid broad formatting or mechanical rewrites unless requested.
- Do not rename existing files or routes solely to normalize capitalization or
  spelling; imports may rely on the current paths.
- Check the relevant backend contract in `docs/` before changing workflow API
  payloads or response handling.

## Verification

For normal source changes, run:

```bash
npm run lint
npm run build:development
git diff --check
```

If the full lint command reports pre-existing failures, lint the changed files
and clearly distinguish existing issues from issues introduced by the change.
For UI work, also verify loading, empty, error, permission-denied, and responsive
states where applicable.

## Documentation

Update `README.md` or the relevant file in `docs/` when a change affects setup,
environment variables, routes, API contracts, or major user workflows.
