# BundlPay API Documentation

## Overview

The BundlPay API is a comprehensive RESTful API for financial management, providing endpoints for managing bills, payments, vendors, users, and business insights. Built with FastAPI, it offers automatic interactive documentation, data validation, and high performance.

## Base URL

```
Production: https://your-domain.com
Development: http://localhost:8000
Live Demo: https://8000-imbfid5ptvyaqz8fpfow4-6de7b64d.manusvm.computer
```

## Interactive Documentation

- **Swagger UI**: `/docs` - Interactive API documentation with testing capabilities
- **ReDoc**: `/redoc` - Alternative documentation interface
- **OpenAPI Schema**: `/openapi.json` - Machine-readable API specification

## Authentication

The API uses JWT (JSON Web Token) based authentication with Bearer tokens.

### Authentication Flow

1. **Register** or **Login** to get access and refresh tokens
2. **Include Bearer token** in Authorization header for protected endpoints
3. **Refresh tokens** when access token expires

### Headers

```http
Authorization: Bearer <access_token>
Content-Type: application/json
```

### Token Expiration

- **Access Token**: 30 minutes
- **Refresh Token**: 7 days

## API Endpoints

### Health Check

#### GET /health

Check API health status.

**Response:**
```json
{
  "status": "healthy",
  "message": "BundlPay API is running",
  "version": "1.0.0"
}
```

### Authentication Endpoints

#### POST /auth/register

Register a new user account.

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "password": "SecurePass123",
  "confirm_password": "SecurePass123",
  "role": "User",
  "department": "Finance"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user_id": 1,
    "email": "john.doe@example.com"
  }
}
```

#### POST /auth/login

Authenticate user and get tokens.

**Request Body:**
```json
{
  "username": "john.doe@example.com",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "expires_in": 1800
}
```

#### POST /auth/refresh

Refresh access token using refresh token.

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### GET /auth/me

Get current user information.

**Response:**
```json
{
  "id": 1,
  "first_name": "John",
  "last_name": "Doe",
  "email": "john.doe@example.com",
  "role": "User",
  "department": "Finance",
  "status": "active",
  "last_login": "2025-08-27T00:00:00Z"
}
```

### Bills Management

#### GET /api/v1/bills/

Get all bills with pagination.

**Query Parameters:**
- `page` (int): Page number (default: 1)
- `page_size` (int): Items per page (default: 20, max: 100)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "vendor": "Microsoft Corporation",
      "vendor_id": 1,
      "amount": 2450.00,
      "due_date": "2024-01-15",
      "status": "pending",
      "invoice_number": "MS-2024-001",
      "category": "Software & Subscriptions",
      "description": "Office 365 Enterprise License",
      "upload_date": "2024-01-10",
      "created_at": "2024-01-10T10:00:00Z",
      "updated_at": "2024-01-10T10:00:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total_items": 100,
    "total_pages": 5,
    "has_next": true,
    "has_previous": false
  }
}
```

#### POST /api/v1/bills/

Create a new bill.

**Request Body:**
```json
{
  "vendor": "Microsoft Corporation",
  "vendor_id": 1,
  "amount": 2450.00,
  "due_date": "2024-01-15",
  "status": "pending",
  "invoice_number": "MS-2024-001",
  "category": "Software & Subscriptions",
  "description": "Office 365 Enterprise License"
}
```

#### GET /api/v1/bills/{bill_id}

Get a specific bill by ID.

#### PUT /api/v1/bills/{bill_id}

Update a bill.

#### DELETE /api/v1/bills/{bill_id}

Delete a bill.

#### GET /api/v1/bills/search/

Search bills by query string.

**Query Parameters:**
- `query` (string): Search term
- `page` (int): Page number
- `page_size` (int): Items per page

#### POST /api/v1/bills/filter/

Filter bills by criteria.

**Request Body:**
```json
{
  "status": ["pending", "approved"],
  "category": ["Software & Subscriptions"],
  "date_range": {
    "start_date": "2024-01-01",
    "end_date": "2024-12-31"
  },
  "amount_range": {
    "min_amount": 100.00,
    "max_amount": 5000.00
  },
  "overdue_only": false
}
```

#### GET /api/v1/bills/stats/

Get bill statistics.

**Response:**
```json
{
  "total_bills": 150,
  "total_amount": 125000.00,
  "average_amount": 833.33,
  "pending_bills": 45,
  "approved_bills": 60,
  "completed_bills": 40,
  "overdue_bills": 5,
  "bills_by_status": {
    "pending": 45,
    "approved": 60,
    "completed": 40,
    "rejected": 5
  },
  "bills_by_category": {
    "Software & Subscriptions": 50,
    "Infrastructure": 30,
    "Office Supplies": 20
  },
  "monthly_trend": {
    "2024-01": {"amount": 15000, "count": 20},
    "2024-02": {"amount": 18000, "count": 25}
  }
}
```

#### POST /api/v1/bills/bulk/

Bulk update multiple bills.

**Request Body:**
```json
{
  "bill_ids": [1, 2, 3, 4, 5],
  "updates": {
    "status": "approved",
    "approved_by": "john.doe@example.com"
  }
}
```

#### GET /api/v1/bills/export/

Export bills data.

**Query Parameters:**
- `format` (string): Export format (csv, xlsx, pdf)

### Payments Management

#### GET /api/v1/payments/

Get all payments with pagination.

#### POST /api/v1/payments/

Create a new payment.

**Request Body:**
```json
{
  "type": "outgoing",
  "vendor": "Microsoft Corporation",
  "vendor_id": 1,
  "amount": 2450.00,
  "date": "2024-01-15",
  "status": "completed",
  "method": "ACH",
  "reference": "PAY-2024-001",
  "category": "Software & Subscriptions",
  "description": "Payment for Office 365 License"
}
```

#### GET /api/v1/payments/{payment_id}

Get a specific payment by ID.

#### PUT /api/v1/payments/{payment_id}

Update a payment.

#### DELETE /api/v1/payments/{payment_id}

Delete a payment.

### Vendors Management

#### GET /api/v1/vendors/

Get all vendors with pagination.

#### POST /api/v1/vendors/

Create a new vendor.

**Request Body:**
```json
{
  "name": "Microsoft Corporation",
  "category": "Software & Subscriptions",
  "email": "billing@microsoft.com",
  "phone": "+1-800-642-7676",
  "address": "One Microsoft Way, Redmond, WA 98052",
  "website": "https://www.microsoft.com",
  "status": "active",
  "payment_terms": "Net 30",
  "tax_id": "91-1144442"
}
```

### Users Management

#### GET /api/v1/users/

Get all users with pagination.

### Insights & Analytics

#### GET /api/v1/insights/dashboard

Get dashboard metrics.

**Response:**
```json
{
  "success": true,
  "data": {
    "total_bills": 150,
    "total_payments": 120,
    "active_vendors": 45,
    "total_amount": 125000.00
  }
}
```

### Webhooks & Chat

#### POST /api/v1/webhooks/chat

Send message to chatbot webhook.

**Request Body:**
```json
{
  "message": "What is my total spending this month?",
  "webhook_url": "https://your-chatbot-webhook.com/chat"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "response": "Your total spending this month is $15,000",
    "timestamp": "2025-08-27T00:00:00Z"
  }
}
```

#### POST /api/v1/webhooks/test

Test webhook connectivity.

**Request Body:**
```json
{
  "url": "https://your-webhook-endpoint.com"
}
```

## Error Handling

The API uses standard HTTP status codes and returns consistent error responses.

### Error Response Format

```json
{
  "success": false,
  "message": "Error description",
  "error_code": "VALIDATION_ERROR",
  "details": {
    "field": "email",
    "issue": "Invalid email format"
  }
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

## Rate Limiting

- **Default**: 100 requests per minute per IP
- **Authenticated**: 1000 requests per minute per user

## Data Validation

All endpoints use Pydantic models for request/response validation:

- **Automatic validation** of request data
- **Type conversion** and coercion
- **Detailed error messages** for validation failures
- **Schema generation** for documentation

## Pagination

List endpoints support pagination with consistent parameters:

- `page`: Page number (starts from 1)
- `page_size`: Items per page (max 100)

Response includes pagination metadata:

```json
{
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total_items": 100,
    "total_pages": 5,
    "has_next": true,
    "has_previous": false
  }
}
```

## Filtering and Searching

### Search Parameters

Most list endpoints support searching:
- `query`: General search term
- `sort_by`: Field to sort by
- `sort_order`: "asc" or "desc"

### Advanced Filtering

POST endpoints for filtering support complex criteria:
- **Status filtering**: Multiple status values
- **Date ranges**: Start and end dates
- **Amount ranges**: Min and max amounts
- **Category filtering**: Multiple categories

## Data Synchronization

The API supports synchronization with Google Sheets:

- **Automatic sync** on data changes
- **Manual sync** endpoints
- **Conflict resolution**
- **Error handling** with fallback to CSV

## Security Features

- **JWT Authentication** with refresh tokens
- **Password hashing** with bcrypt
- **CORS configuration** for cross-origin requests
- **Input validation** and sanitization
- **Rate limiting** to prevent abuse

## Development

### Local Setup

1. Clone the repository
2. Install dependencies: `pip install -r requirements.txt`
3. Run the server: `python main.py`
4. Access documentation: `http://localhost:8000/docs`

### Environment Variables

```bash
DATABASE_URL=sqlite:///./bundlpay.db
SECRET_KEY=your-secret-key
GOOGLE_CREDENTIALS_FILE=path/to/credentials.json
REDIS_URL=redis://localhost:6379
```

### Testing

```bash
# Run tests
pytest

# Run with coverage
pytest --cov=app

# Run specific test file
pytest tests/test_bills.py
```

## Support

For API support and questions:
- **Documentation**: `/docs` endpoint
- **Issues**: GitHub repository
- **Email**: api-support@bundlpay.com

## Changelog

### Version 1.0.0
- Initial release
- Full CRUD operations for all entities
- JWT authentication
- Interactive documentation
- Google Sheets integration
- Webhook support

