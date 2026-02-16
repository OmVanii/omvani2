# 📚 OmVani API Documentation

Complete reference for all API endpoints in OmVani.

---

## Table of Contents

1. [Authentication](#authentication)
2. [Chat API](#chat-api)
3. [Subscription APIs](#subscription-apis)
4. [Error Handling](#error-handling)

---

## Authentication

All API routes require authentication via Supabase Auth.

**Headers**:
```
Authorization: Bearer <supabase_jwt_token>
```

The JWT token is automatically handled by Supabase client in the browser.

---

## Chat API

### POST /api/chat

Sends a message to the AI Guru and receives scripture-based response.

**Request**:
```json
{
  "message": "What is the meaning of dharma?",
  "language": "english"  // or "hindi"
}
```

**Response** (Success):
```json
{
  "success": true,
  "data": {
    "answer": "Dharma means righteousness, duty, and cosmic order...",
    "scripture_references": [
      {
        "text": "स्वधर्मे निधनं श्रेयः परधर्मो भयावहः",
        "translation": "It is better to die in one's own dharma; another's dharma brings danger.",
        "source": "Bhagavad Gita 3.35"
      }
    ],
    "disclaimer": "This is AI guidance based on scriptures..."
  }
}
```

**Response** (Error):
```json
{
  "success": false,
  "error": "Your trial has expired. Please subscribe to continue."
}
```

**Status Codes**:
- `200`: Success
- `400`: Bad request (missing message)
- `401`: Unauthorized (not logged in)
- `403`: Forbidden (trial expired)
- `500`: Server error

**Rate Limits**: None (consider adding for production)

**Integration**:

Frontend usage:
```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ 
    message: userMessage,
    language: 'english' 
  })
})

const data = await response.json()
if (data.success) {
  console.log(data.data.answer)
}
```

**Backend Logic**:
1. Validates user authentication
2. Checks subscription status
3. Calls xAI Grok API with system prompt
4. Parses response for scripture references
5. Saves chat to database
6. Returns formatted response

---

## Subscription APIs

### POST /api/create-subscription

Creates a Razorpay order for subscription purchase.

**Request**:
```json
{
  "planId": "pro",  // or "premium"
  "amount": 199     // in INR
}
```

**Response** (Success):
```json
{
  "success": true,
  "orderId": "order_xxxxxxxxxxxxx",
  "razorpayKey": "rzp_test_xxxxx",
  "amount": 19900,  // in paise
  "currency": "INR"
}
```

**Response** (Error):
```json
{
  "success": false,
  "error": "Razorpay credentials not configured"
}
```

**Status Codes**:
- `200`: Success
- `400`: Bad request
- `401`: Unauthorized
- `500`: Server error

**Usage Flow**:
1. User clicks "Subscribe"
2. Frontend calls this endpoint
3. Gets order details
4. Opens Razorpay checkout
5. User completes payment
6. Razorpay calls verify-payment endpoint

---

### POST /api/verify-payment

Verifies Razorpay payment signature and activates subscription.

**Request**:
```json
{
  "razorpay_payment_id": "pay_xxxxxxxxxxxxx",
  "razorpay_order_id": "order_xxxxxxxxxxxxx",
  "razorpay_signature": "xxxxxxxxxxxxx",
  "planId": "pro"
}
```

**Response** (Success):
```json
{
  "success": true,
  "message": "Subscription activated successfully",
  "subscription": {
    "tier": "pro",
    "startDate": "2024-01-15T10:30:00Z",
    "endDate": "2024-02-15T10:30:00Z"
  }
}
```

**Response** (Error):
```json
{
  "success": false,
  "error": "Invalid payment signature"
}
```

**Status Codes**:
- `200`: Success
- `400`: Bad request / Invalid signature
- `401`: Unauthorized
- `500`: Server error

**Security**:
- Verifies payment using HMAC SHA256
- Server-side signature validation only
- Updates database only after verification

**Backend Logic**:
1. Receives payment details from Razorpay
2. Generates signature using secret key
3. Compares with received signature
4. If valid, updates user subscription in database
5. Sets subscription_end_date to +1 month
6. Returns success response

---

## Error Handling

All API endpoints return consistent error format:

```json
{
  "success": false,
  "error": "Human-readable error message"
}
```

### Common Errors

**Authentication Errors**:
```json
{
  "success": false,
  "error": "Unauthorized"
}
```
→ User not logged in. Redirect to login page.

**Subscription Errors**:
```json
{
  "success": false,
  "error": "Your trial has expired. Please subscribe to continue."
}
```
→ Redirect to subscription page.

**Validation Errors**:
```json
{
  "success": false,
  "error": "Message is required"
}
```
→ Show error message to user.

**Server Errors**:
```json
{
  "success": false,
  "error": "Internal server error"
}
```
→ Show generic error, log to monitoring service.

---

## Environment Variables Reference

All API routes use these environment variables:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY

# xAI Grok
XAI_API_KEY

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
```

---

## Testing APIs

### Using curl

**Chat API**:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"message": "What is dharma?", "language": "english"}'
```

**Create Subscription**:
```bash
curl -X POST http://localhost:3000/api/create-subscription \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"planId": "pro", "amount": 199}'
```

### Using Postman

1. Import collection from `postman_collection.json` (if created)
2. Set environment variables
3. Get JWT token from browser DevTools → Application → Cookies
4. Add to Authorization header
5. Send requests

---

## Rate Limiting (Future Enhancement)

Currently no rate limiting. For production, consider:

**Per User Limits**:
- Chat: 100 requests per hour
- Subscription: 5 requests per hour

**Implementation** (using Upstash Redis):
```typescript
import { Ratelimit } from "@upstash/ratelimit"

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(100, "1 h"),
})

// In API route:
const { success } = await ratelimit.limit(user.id)
if (!success) {
  return NextResponse.json(
    { error: "Rate limit exceeded" },
    { status: 429 }
  )
}
```

---

## Webhook Endpoints (Future)

### POST /api/webhooks/razorpay

Handles Razorpay webhooks for subscription renewals.

**Headers**:
```
X-Razorpay-Signature: xxxxx
```

**Event Types**:
- `payment.captured` - Payment successful
- `payment.failed` - Payment failed
- `subscription.charged` - Subscription renewed

---

## Monitoring & Logging

**Recommended Tools**:
- **Sentry**: Error tracking
- **LogRocket**: Session replay
- **Vercel Analytics**: Performance monitoring

**Key Metrics to Track**:
- API response times
- Error rates
- xAI token usage
- Razorpay success/failure rates
- User subscription conversions

---

## Security Best Practices

✅ **Implemented**:
- Environment variables for secrets
- JWT authentication
- Payment signature verification
- Row Level Security in database
- HTTPS in production

⚠️ **Consider Adding**:
- Rate limiting
- Request validation middleware
- CORS configuration
- API key rotation
- Webhook signature verification

---

**Need help?** Check the code - every endpoint is thoroughly documented with comments!
