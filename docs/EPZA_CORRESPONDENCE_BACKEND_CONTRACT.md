# EPZA Business Correspondence Backend Contract

Version: 1.0  
Scope: **Call for Additional Document**, **Short Coming Correspondence**, and **General Correspondence only**

## 1. Base conventions

- Base path: `/api/v1/EPZA/InvestmentPromotion/Correspondence`
- Authentication: existing EPZA bearer token.
- Every endpoint is organization/branch scoped from the authenticated user.
- `_MenuId` is used on GET requests and `menuId` in command bodies.
- The backend must validate that the authenticated user has permission for the supplied menu. A client-supplied menu ID is never authorization by itself.
- Dates are ISO-8601. `dueDate` is `YYYY-MM-DD`; timestamps are UTC.
- List endpoints use one-based `PageNo` and return `totalCount`.

Success envelope:

```json
{
  "success": true,
  "message": "Operation completed.",
  "data": {}
}
```

Validation/error envelope:

```json
{
  "success": false,
  "code": "VALIDATION_ERROR",
  "message": "The request is invalid.",
  "errors": {
    "fieldName": ["Error detail"]
  }
}
```

## 2. Mandatory application eligibility rule

An application is eligible only after it has **successfully exited Application Info at least once**.

This is a historical rule, not a current-stage rule. An eligible application remains available while it is in Initial Scrutiny, Recommendation, Payment, Approval, or any other later accordion.

Recommended server predicate:

```text
EXISTS a successful workflow transition/allocation event
from APPLICATION_INFO to a later workflow stage
for the same ApplicationHeaderId
```

For the current investment workflow, the successful `allocate-initial-scrutiny` transaction/event can be used as the exit marker. Do not determine eligibility from the current accordion name alone.

The backend must apply this predicate to:

1. All three module application-list endpoints.
2. The application LOV endpoint.
3. All three create endpoints again, inside the write transaction, to prevent a forged request.

Applications still in Application Info must never be returned or accepted. Certificate issuance is **not** an EPZA eligibility requirement.

## 3. Module values

| Menu | URL module segment |
|---|---|
| Call for Additional Document | `AdditionalDocuments` |
| Short Coming Correspondence | `ShortComing` |
| General Correspondence | `GeneralCorrespondence` |

## 4. Common read endpoints

### 4.1 Eligible application LOV

`GET /EPZA/InvestmentPromotion/Correspondence/ApplicationLOV`

Query:

| Name | Type | Required |
|---|---:|---:|
| `PageNo` | integer | yes |
| `PageSize` | integer, max 100 | yes |
| `_Search` | string | no |
| `_MenuId` | integer | yes |

Search matches application number, applicant/company name and application type. Only eligible applications are returned.

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "applicationHeaderId": 123,
        "applicationNo": "EPZA-2026-00123",
        "applicantName": "Example Industries",
        "applicationTypeId": 4,
        "applicationTypeName": "New Investment",
        "currentStage": "Initial Scrutiny"
      }
    ],
    "totalCount": 1,
    "pageNo": 1,
    "pageSize": 20
  }
}
```

### 4.2 Document types for an application type

Used only by Call for Additional Document.

`GET /EPZA/InvestmentPromotion/Correspondence/DocumentTypes`

Query: `ApplicationTypeId` (required), `_Search` (optional), `_MenuId` (required).

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "documentTypeId": 18,
        "documentTypeName": "Bank Statement"
      }
    ]
  }
}
```

The list must contain active document types applicable to the selected application type.

## 5. Module application lists

`GET /EPZA/InvestmentPromotion/Correspondence/{module}/Applications`

Query: `PageNo`, `PageSize`, `_Search`, `_MenuId`.

```json
{
  "success": true,
  "data": {
    "items": [
      {
        "applicationHeaderId": 123,
        "applicationNo": "EPZA-2026-00123",
        "applicantName": "Example Industries",
        "applicationTypeId": 4,
        "applicationTypeName": "New Investment",
        "currentStage": "Recommendation",
        "latestActivityId": 9001,
        "latestActivityStatus": "ResponseSubmitted",
        "latestActivityAt": "2026-11-06T08:30:00Z"
      }
    ],
    "totalCount": 1,
    "pageNo": 1,
    "pageSize": 10
  }
}
```

Return every eligible application, including those with no activity for this module. Use `null` for latest-activity fields in that case.

## 6. Official letter preview

`POST /EPZA/InvestmentPromotion/Correspondence/{module}/LetterPreview`

Additional Documents request:

```json
{
  "menuId": 101,
  "applicationHeaderId": 123,
  "documents": [
    {
      "documentTypeId": 18,
      "documentName": "Provide statements for the last six months."
    }
  ]
}
```

Short Coming request uses an empty `documents` array. General Correspondence also uses an empty `documents` array and includes its current `subject` so the subject appears in the rendered preview.

Response:

```json
{
  "success": true,
  "data": {
    "referenceNumber": "EPZA/IP/2026/0042",
    "date": "2026-11-06",
    "body": "<p>Editable body HTML...</p>",
    "renderedHtml": "<html><body>Complete preview with letterhead...</body></html>"
  }
}
```

The backend owns letterhead, EPZA logo, organization details, reference-number format and default template. The frontend may edit only `body` and submits the final HTML.

All stored and returned letter HTML must be sanitized server-side with an allowlist before persistence/rendering.

Preview must not reserve a final reference number permanently. The final create transaction generates/reserves the authoritative number.

## 7. Create activities

### 7.1 Call for Additional Document

`POST /EPZA/InvestmentPromotion/Correspondence/AdditionalDocuments`

```json
{
  "menuId": 101,
  "applicationHeaderId": 123,
  "dueDate": "2026-11-20",
  "letterBody": "<p>Final approved letter body...</p>",
  "documents": [
    {
      "documentTypeId": 18,
      "documentName": "Provide statements for the last six months."
    }
  ]
}
```

Rules:

- `applicationHeaderId`, `menuId`, non-empty `letterBody`, and at least one document are required.
- Every document requires a valid `documentTypeId` and non-empty clarification in `documentName`.
- Reject duplicate document type + clarification pairs in one request.
- Validate application eligibility and permissions inside the transaction.

### 7.2 Short Coming Correspondence

`POST /EPZA/InvestmentPromotion/Correspondence/ShortComing`

```json
{
  "menuId": 102,
  "applicationHeaderId": 123,
  "dueDate": "2026-11-20",
  "noticeText": "<p>Final approved shortcoming letter body...</p>"
}
```

Rules: `applicationHeaderId`, `menuId`, and meaningful `noticeText` are required. Strip HTML when checking whether the notice is empty.

### 7.3 General Correspondence

`POST /EPZA/InvestmentPromotion/Correspondence/GeneralCorrespondence`

```json
{
  "menuId": 103,
  "applicationHeaderId": 123,
  "dueDate": "2026-11-20",
  "subject": "Submission of revised project schedule",
  "body": "<p>Final approved general correspondence letter body...</p>"
}
```

Rules: `applicationHeaderId`, `menuId`, non-empty `subject`, and meaningful HTML `body` are required. The backend letter template, reference-number generation, immutable issued-letter snapshot, authorization, eligibility, history and notification rules are exactly the same as Short Coming Correspondence. Its activity remains isolated under the `GeneralCorrespondence` module.

Create response for all three modules:

```json
{
  "success": true,
  "message": "Activity created.",
  "data": {
    "activityId": 9001,
    "status": "Open",
    "version": 1,
    "referenceNumber": "EPZA/IP/2026/0042",
    "createdAt": "2026-11-06T08:30:00Z"
  }
}
```

Creation must atomically save the activity, requested-document rows, immutable issued-letter snapshot, history row and notification/outbox event.

## 8. Activity list and details

### 8.1 Activities for an application

`GET /EPZA/InvestmentPromotion/Correspondence/{module}/Applications/{applicationHeaderId}/Activities`

Query: `PageNo`, `PageSize`, `_MenuId`.

Each item: `activityId`, `status`, `referenceNumber`, `dueDate`, `createdAt`, `updatedAt`, `version`.

### 8.2 Activity details

`GET /EPZA/InvestmentPromotion/Correspondence/{module}/{activityId}?_MenuId={menuId}`

The response must include:

```json
{
  "success": true,
  "data": {
    "activityId": 9001,
    "applicationHeaderId": 123,
    "applicationNo": "EPZA-2026-00123",
    "status": "ResponseSubmitted",
    "dueDate": "2026-11-20",
    "noticeText": null,
    "letterBody": "<p>Issued body...</p>",
    "version": 2,
    "letter": {
      "referenceNumber": "EPZA/IP/2026/0042",
      "renderedHtml": "<html><body>Issued immutable letter...</body></html>"
    },
    "requestedDocuments": [
      {
        "id": 1,
        "documentTypeId": 18,
        "documentTypeName": "Bank Statement",
        "documentName": "Provide statements for the last six months."
      }
    ],
    "responseRemarks": "Documents are attached.",
    "responseDocuments": [
      {
        "documentId": 501,
        "fileName": "bank-statement.pdf",
        "contentType": "application/pdf",
        "fileSize": 248120,
        "uploadedAt": "2026-11-08T09:15:00Z"
      }
    ],
    "history": [
      {
        "id": 1,
        "action": "Created",
        "remarks": null,
        "performedBy": "General Manager",
        "actionAt": "2026-11-06T08:30:00Z"
      }
    ]
  }
}
```

For Short Coming, `noticeText` contains the issued HTML and `requestedDocuments` may be empty.

For General Correspondence, `subject` and `body` contain the issued subject and editable letter-body HTML; `requestedDocuments` is empty.

## 9. Downloads

- Activity attachment: `GET /EPZA/InvestmentPromotion/Correspondence/{module}/{activityId}/Documents/{documentId}?_MenuId={menuId}`
- Issued letter PDF: `GET /EPZA/InvestmentPromotion/Correspondence/{module}/{activityId}/Letter?_MenuId={menuId}`

Both return a binary stream with correct `Content-Type` and `Content-Disposition`. Validate that the document belongs to the activity and the user can access that activity.

## 10. Applicant response requirement

The applicant-facing system may use its own route, but it must produce the same activity model. Recommended endpoint:

`POST /EPZA/InvestmentPromotion/Correspondence/{module}/{activityId}/Response`

Use `multipart/form-data` with `remarks`, `version`, and `files[]`. For Additional Documents, include the requested-document row ID per uploaded file. Validate extensions, MIME type, size, malware scan result and ownership.

Successful submission changes `Open` or `CorrectionRequested` to `ResponseSubmitted` and increments `version`.

## 11. Staff review

- `PUT /EPZA/InvestmentPromotion/Correspondence/AdditionalDocuments/{activityId}/Review`
- `PUT /EPZA/InvestmentPromotion/Correspondence/ShortComing/{activityId}/Review`
- `PUT /EPZA/InvestmentPromotion/Correspondence/GeneralCorrespondence/{activityId}/Review`

```json
{
  "menuId": 101,
  "version": 2,
  "decision": "Closed",
  "remarks": "Submitted response is satisfactory."
}
```

Allowed decisions: `Closed`, `CorrectionRequested`.

Review is allowed only from `ResponseSubmitted`. `version` is required for optimistic concurrency. Return `409 VERSION_CONFLICT` when stale.

## 12. Status transitions

```text
Open -> ResponseSubmitted -> Closed
                         -> CorrectionRequested -> ResponseSubmitted
```

The backend owns transitions. The frontend must not be able to set arbitrary status values.

## 13. Required HTTP errors

| HTTP | Code | Meaning |
|---:|---|---|
| 400 | `VALIDATION_ERROR` | Invalid payload |
| 401 | `UNAUTHENTICATED` | Missing/expired token |
| 403 | `MENU_FORBIDDEN` | User lacks menu/action permission |
| 404 | `APPLICATION_NOT_FOUND` / `ACTIVITY_NOT_FOUND` | Resource absent or outside tenant |
| 409 | `APPLICATION_NOT_ELIGIBLE` | Application has not exited Application Info |
| 409 | `INVALID_STATUS_TRANSITION` | Action not allowed from current status |
| 409 | `VERSION_CONFLICT` | Stale review/response |
| 413 | `FILE_TOO_LARGE` | Upload limit exceeded |
| 415 | `FILE_TYPE_NOT_ALLOWED` | Unsupported attachment |

## 14. Acceptance checks

1. Application still in Application Info is absent from list and LOV.
2. Direct create for that application returns `409 APPLICATION_NOT_ELIGIBLE`.
3. Once allocated out of Application Info, it is visible regardless of its current accordion.
4. Both menus remain permission-controlled independently.
5. Additional Document saves typed requested-document rows and the issued letter snapshot.
6. Short Coming saves the issued notice/letter snapshot.
7. General Correspondence saves its subject and issued general-letter snapshot under its own module.
8. Response documents, history and letter PDF can be viewed/downloaded only by authorized users.
9. Review accepts only `ResponseSubmitted` and enforces `version`.
