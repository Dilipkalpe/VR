# REST API Documentation

Base URL: `http://localhost:5000/api`

Authentication: Bearer token in `Authorization` header for protected routes.

---

## Auth

### POST /auth/register
Register a new user.

**Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `{ user, token }`

### POST /auth/login
**Body:** `{ email, password }`
**Response:** `{ user, token }`

### GET /auth/profile
🔒 Requires auth.
**Response:** `{ user }`

---

## Properties

### GET /properties
List properties with optional filters.

**Query params:** `search`, `type`, `status`, `minPrice`, `maxPrice`, `bedrooms`, `city`, `featured`, `page`, `limit`

**Response:** `{ properties[], total, page, pages }`

### GET /properties/:id
**Response:** `{ property }`

### GET /properties/:id/recommendations
**Response:** `{ recommendations[] }`

### POST /properties
🔒 Admin only.
**Body:** Property object (see DATABASE.md)

### PUT /properties/:id
🔒 Admin only.

### DELETE /properties/:id
🔒 Admin only.

---

## Virtual Tours

### GET /tours/:propertyId
Get or auto-create virtual tour for a property.
**Response:** `{ tour }`

### PUT /tours/:propertyId
🔒 Admin only. Update tour configuration.

### POST /tours/:propertyId/staging
🔒 Requires auth. Save staging furniture state.

**Body:**
```json
{
  "roomId": "living-room",
  "furniture": [{ "id", "catalogId", "name", "category", "position", "rotation", "scale", "color", "finish" }]
}
```

---

## Bookings

### POST /bookings
🔒 Requires auth.

**Body:**
```json
{
  "property": "propertyId",
  "type": "viewing | reservation | purchase-inquiry",
  "scheduledDate": "2026-07-01T10:00:00Z",
  "notes": "Optional notes",
  "contactPhone": "+1234567890"
}
```

### GET /bookings/my
🔒 User's own bookings.

### GET /bookings
🔒 Admin only. All bookings.

### PATCH /bookings/:id/status
🔒 Admin only. **Body:** `{ status }`

---

## Inquiries

### POST /inquiries
Public. Submit property inquiry.

**Body:** `{ property, name, email, phone?, message }`

### GET /inquiries
🔒 Admin only.

### PATCH /inquiries/:id/status
🔒 Admin only.

---

## Favorites

### GET /favorites
🔒 Requires auth. **Response:** `{ favorites[] }`

### POST /favorites/:propertyId
🔒 Toggle favorite. **Response:** `{ favorites[], isFavorite }`

---

## AI

### POST /ai/chat
Property inquiry chatbot.

**Body:**
```json
{
  "messages": [{ "role": "user", "content": "What is the price?" }],
  "propertyId": "optional-property-id"
}
```

**Response:** `{ message }`

### POST /ai/furniture-recommendations
AI-powered furniture suggestions.

**Body:**
```json
{
  "roomType": "living-room",
  "style": "modern",
  "budget": 5000,
  "existingCategories": ["sofa"]
}
```

**Response:** `{ recommendations[] }`

### GET /ai/furniture-catalog
**Response:** `{ catalog[] }`

### GET /ai/furniture-catalog/:category
**Response:** `{ items[] }`

---

## Uploads

### POST /upload
🔒 Admin only. Single file upload (multipart/form-data, field: `file`).

**Response:** `{ url, filename, mimetype }`

### POST /upload/multiple
🔒 Admin only. Multiple files (field: `files`).

**Response:** `{ files: [{ url, filename }] }`

---

## Health

### GET /api/health
**Response:** `{ status: "ok", timestamp }`

---

## Error Responses

```json
{
  "message": "Error description"
}
```

Status codes: `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `500` Server Error
