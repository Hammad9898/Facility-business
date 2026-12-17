# EPZA Enterprise Portal Frontend

React and Vite based enterprise portal for Export Processing Zones Authority
(EPZA). The application contains Investment Promotion workflows alongside
Engineering, Facilities Management, HRMS and related role-based modules.

## Technology Stack

- React 18 and Vite 4
- Material UI and MUI Data Grid
- Redux Toolkit with persisted authentication state
- TanStack React Query for server state
- React Hook Form and Yup for forms and validation
- Axios authenticated API client
- Draft.js based shortcoming-letter editor
- React Router

## Prerequisites

- Node.js 18 or later
- npm
- Access to the corresponding EPZA backend and media server

## Local Setup

Install dependencies:

```bash
npm install
```

Create or update `.env.development` with environment-specific values. Do not
commit real access tokens, credentials or production secrets.

```env
VITE_BASE_URL=/development
VITE_API_URL=https://api.example.com/api/v1/
VITE_MEDIA_URL=https://media.example.com/
VITE_API_URL_SOCKET=https://socket.example.com
VITE_PUBLIC_APP_TOKEN=APP_TOKEN_STORAGE_KEY
VITE_PUBLIC_REFRESH_TOKEN=REFRESH_TOKEN_STORAGE_KEY
VITE_SECRET_KEY=BACKEND_COORDINATED_KEY
```

`VITE_MEDIA_URL` is optional where APIs already return complete media URLs.
Relative media paths must be resolved against the media host, not against the
`/api/v1` endpoint.

Start the development environment:

```bash
npm run start:development
```

The Vite development server is configured on port `5175`. If that port is in
use, stop duplicate Vite processes before starting another instance.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run start:development` | Start Vite with `.env.development` |
| `npm run start:staging` | Start Vite with `.env.staging` |
| `npm run start:production` | Start Vite with `.env.production` |
| `npm run build:development` | Create a development build |
| `npm run build:staging` | Create a staging build |
| `npm run build:production` | Create a production build |
| `npm run lint` | Run ESLint across JavaScript and JSX files |
| `npm run preview` | Preview the generated Vite build |

## Project Structure

```text
src/
├── api/          API functions grouped by feature
├── assets/       Images, icons and other static assets
├── components/   Shared elements and business modules
├── context/      Theme and application contexts
├── helper/       Authentication, encryption and file helpers
├── hooks/        Shared React hooks
├── Layout/       Authenticated and guest layouts
├── Pages/        Route-level pages grouped by business module
├── redux/        Redux store and slices
├── router/       Routes and protected-route handling
├── services/     Axios client and service configuration
└── utils/        Data-grid and shared formatting utilities
```

## Authentication and API Requests

`src/services/axiosInstance.js` is the shared authenticated Axios client. It
reads the access token from browser storage and adds the Bearer authorization
header automatically. New authenticated endpoints should use this client.

HTTP 401 responses use the application's global authentication handling. UI
features should additionally display meaningful access messages for 401/403
responses where the user remains on the current screen.

## Investment Promotion Workflow

The dashboard menu is API-driven. Workflow menus are converted into accordion
tables and their data is fetched only when the relevant accordion is opened.
Records include the application number, applicant, application type, status
and permission-aware action button.

`canTakeAction` determines whether the dialog operates in Proceed or View mode.
View mode remains interactive for navigation and document viewing but does not
allow workflow mutations.

### Application Info

Application Info contains read-only application sections, documents, workflow
notes, timeline and Initial Scrutiny allocation. After successful allocation,
the modal closes and the Application Info list is refetched.

### Initial Scrutiny

Initial Scrutiny contains:

- Scrutiny date limited to the current date or earlier
- Required scrutiny remarks
- Backend-driven mandatory and optional checklist
- Editable and previewable shortcoming letter
- Shortcoming notice-cycle history
- Workflow status decision and timeline

A mandatory failed checklist item requires a finding. The shortcoming letter is
generated from the backend template and its body can be edited before submit.

The Workflow tab supports Approved, Clarification, On Hold and Reject.
Clarification additionally requires selection of a target user.

## Document Tables

The DOCUMENT tab intentionally contains two separate tables.

### Original Application Documents

Original documents submitted with the initial application use the legacy API:

```http
GET /api/v1/LOVServices/GetInvestorDocument
    ?_id={applicationId}
    &PageNo=1
    &PageSize=5
```

This table remains separate and must not contain additional-document or
shortcoming-response uploads.

### Additional / Shortcoming Documents

Documents submitted after the original application use:

```http
GET /api/v1/workflow/investment-proposals/{applicationId}/documents
    ?pageNo=1
    &pageSize=5
    &search=
    &sortBy=documentName
    &sortDirection=asc
    &documentScope=postSubmission
```

Filtering, search, sorting and pagination are server-side. Supported sorting
fields are `documentName` and `fileName`. The API `totalCount` controls the
paginator.

The table displays Document Name, Document Type, File Name, Reference Number
and authenticated View/Download actions.

## Shortcoming Notice History

Every issued shortcoming cycle is loaded from:

```http
GET /api/v1/workflow/investment-proposals/{applicationId}/shortcoming-history
    ?pageNo=1
    &pageSize=5
```

The history is displayed below the shortcoming-letter area. Backend ordering is
preserved and rows are never merged or deduplicated.

- **Issued** — awaiting applicant response
- **Responded** — response received and awaiting officer review
- **Closed** — reopened scrutiny task completed

Saved letter HTML is displayed inside a sandboxed viewer. Letter PDFs and
response attachments use authenticated blob requests. Responded and Closed
rows retain access to their own applicant response, including responses with
remarks but no attachments.

History and post-submission document queries refresh after scrutiny submission,
on modal remount and when the browser window regains focus.

## Data and UI Conventions

- API page numbers are one-based; MUI Data Grid pages are zero-based.
- Reset the page when search, sorting or page size changes.
- Use backend `totalCount` for server-side pagination.
- Use stable backend IDs as Data Grid row keys.
- Do not create fake rows for pending requests or missing attachments.
- Keep original uploads and later workflow-response uploads separate.

## Verification

Before handing off a change, run:

```bash
npm run lint
npm run build:development
git diff --check
```

No automated test script is currently defined in `package.json`. Backend API
tests are maintained in the corresponding backend repository.

## Deployment Notes

1. Select the correct environment file.
2. Confirm API, socket and media hosts.
3. Build with the environment-specific npm script.
4. Deploy the generated `dist/` directory.
5. Confirm the backend supports the workflow and document contracts used here.

Vite environment values are embedded at build time. Changing an API or media
URL therefore requires rebuilding the frontend.
