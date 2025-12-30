# TextFlow SaaS - Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSERS                            │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              React 19 Frontend (Vite)                    │   │
│  │                                                          │   │
│  │  • Dashboard (live data)                               │   │
│  │  • Conversations (messaging)                           │   │
│  │  • Settings (Twilio credentials)                       │   │
│  │  • Buy Numbers (real Twilio numbers)                   │   │
│  │  • Wallet (real Twilio balance)                        │   │
│  │  • Team Management                                     │   │
│  │  • Active Numbers                                      │   │
│  │                                                          │   │
│  └──────────────────┬───────────────────────────────────────┘   │
│                     │ HTTPS / Secure Headers                     │
└─────────────────────┼──────────────────────────────────────────┘
                      │
        ┌─────────────▼──────────────────┐
        │     Netlify Hosting             │
        │     (CDN + Build Cache)         │
        └──────────────┬──────────────────┘
                       │
        ┌──────────────▼────────────────────────────┐
        │   Netlify Functions (Serverless)          │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /auth                             │   │
        │  │ • Login, Signup                   │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /contacts                         │   │
        │  │ • Get, Create, Update, Delete     │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /messages                         │   │
        │  │ • Get, Send                       │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /numbers                          │   │
        │  │ • Get, Assign, Balance            │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /team                             │   │
        │  │ • Get, Create, Delete Members     │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /wallet                           │   │
        │  │ • Get Balance, Transactions       │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        │  ┌───────────────────────────────────┐   │
        │  │ /twilio ✨ NEW                    │   │
        │  │ • Save Credentials                │   │
        │  │ • Get Account Info                │   │
        │  │ • Get Available Numbers           │   │
        │  │ • Purchase Number                 │   │
        │  │ • Get Usage/Transactions          │   │
        │  └───────────────────────────────────┘   │
        │                                           │
        └────┬─────────────┬─────────────┬──────────┘
             │             │             │
   ┌─────────▼─┐   ┌──────▼────────┐   │
   │  MongoDB  │   │ Twilio API   │   │
   │  (Atlas)  │   │              │   │
   │           │   │ • Numbers    │   │
   │ • Users   │   │ • Balance    │   │
   │ • Contacts│   │ • Usage      │   │
   │ • Messages│   │ • Purchase   │   │
   │ • Numbers │   │              │   │
   │ • Team    │   └──────────────┘   │
   │ • Txn     │                       │
   └───────────┘                       │
                            ┌──────────▼──┐
                            │   Twilio    │
                            │  (SMS/Voice)│
                            │             │
                            │ • Numbers   │
                            │ • Balance   │
                            │ • Usage API │
                            │             │
                            └─────────────┘
```

## Data Flow Diagram

### Scenario: User Buys a Phone Number

```
1. User clicks "Buy Numbers"
   ↓
2. Frontend requests: GET /twilio?available-numbers=true&country=US
   ↓
3. API function /twilio:
   - Get user ID from header
   - Check Twilio credentials in MongoDB
   - Call Twilio API: client.availablePhoneNumbers.list('US')
   - Return list to frontend
   ↓
4. User sees real available numbers from Twilio
   ↓
5. User clicks "Buy Now" on a number
   ↓
6. Frontend requests: POST /twilio
   Body: { action: "purchase-number", phoneNumber: "+12025550101" }
   ↓
7. API function /twilio:
   - Validate phone number
   - Get Twilio credentials from MongoDB
   - Call Twilio API: client.incomingPhoneNumbers.create(...)
   - Save to MongoDB
   - Return success
   ↓
8. Frontend shows success message
   ↓
9. Number now appears in "Active Numbers" page
   ↓
10. User can assign to team member or use immediately
```

### Scenario: User Checks Wallet

```
1. User clicks "Wallet"
   ↓
2. Frontend requests: GET /twilio?account=true
   ↓
3. API function /twilio:
   - Get user ID
   - Get Twilio credentials from MongoDB
   - Call Twilio API: client.api.accounts(sid).balance.fetch()
   - Call Twilio API: client.usage.records.list()
   ↓
4. Frontend receives:
   - Real account balance from Twilio
   - Real usage records from Twilio
   ↓
5. Frontend displays:
   - Account balance: $23.50
   - Usage categories and costs
   - Real transactions
```

## Database Schema

### MongoDB Collections

#### users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "ADMIN" | "MEMBER",
  adminId: ObjectId | null,
  avatar: String (URL),
  walletBalance: Number,
  
  // NEW: Twilio integration
  twilioAccountSid: String,
  twilioAuthToken: String,
  twilioConnectedAt: Date
}
```

#### contacts
```javascript
{
  _id: ObjectId,
  adminId: ObjectId,
  phoneNumber: String,
  name: String,
  isPinned: Boolean,
  folder: "general" | "sales",
  lastMessageTime: Number,
  lastMessagePreview: String,
  unreadCount: Number,
  createdAt: Date
}
```

#### messages
```javascript
{
  _id: ObjectId,
  contactId: ObjectId,
  direction: "inbound" | "outbound",
  body: String,
  timestamp: Number,
  status: "sent" | "delivered" | "read" | "failed",
  senderMemberId: ObjectId,
  createdAt: Date
}
```

#### numbers
```javascript
{
  _id: ObjectId,
  adminId: ObjectId,
  twilioSid: String,
  phoneNumber: String,
  friendlyName: String,
  status: "active" | "inactive",
  assignedToMemberId: ObjectId | null,
  purchasedAt: Date,
  createdAt: Date
}
```

#### transactions
```javascript
{
  _id: ObjectId,
  adminId: ObjectId,
  type: "purchase" | "deposit" | "usage",
  amount: Number,
  date: Date,
  description: String,
  status: "completed" | "pending"
}
```

## API Endpoints

### Authentication
```
POST /auth
  • action: "login" | "signup"
  • Returns: User + Token
```

### Contacts
```
GET /contacts          → Get all contacts
POST /contacts         → Create contact
PUT /contacts/{id}     → Update contact
DELETE /contacts/{id}  → Delete contact
```

### Messages
```
GET /messages?contactId=X  → Get messages
POST /messages             → Send message
```

### Numbers
```
GET /numbers               → Get user's numbers
GET /numbers?available     → Get available (from Twilio)
POST /numbers              → Buy number
PUT /numbers/{id}          → Assign number
```

### Team
```
GET /team              → Get team members
POST /team             → Create member
DELETE /team/{id}      → Delete member
```

### Wallet
```
GET /wallet            → Get transactions
GET /wallet?balance    → Get balance
POST /wallet           → Deposit funds
```

### Twilio ✨ NEW
```
POST /twilio           → Save credentials
GET /twilio?account    → Get account info
GET /twilio?available-numbers → Get available
POST /twilio           → Purchase number
GET /twilio?usage      → Get usage
GET /twilio?connected  → Check connection
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│                                                          │
│  • Never stores credentials                            │
│  • Stores token in localStorage                        │
│  • Sends token in Authorization header                 │
│  • All API calls over HTTPS                            │
└────────────────┬──────────────────────────────────────┘
                 │
                 │ HTTPS + Token Auth
                 ▼
┌─────────────────────────────────────────────────────────┐
│              API Layer (Netlify Functions)              │
│                                                          │
│  • Extract x-user-id header                           │
│  • Validate user is authenticated                      │
│  • Verify credentials with Twilio before saving        │
│  • Never log or expose secrets                         │
│  • Always use SSL for external APIs                    │
└────────────────┬──────────────────────────────────────┘
                 │
                 │ Secure Connection
                 ▼
┌─────────────────────────────────────────────────────────┐
│              Database Layer (MongoDB)                    │
│                                                          │
│  • Credentials encrypted at rest                        │
│  • SSL/TLS connection                                  │
│  • Unique constraints on sensitive fields               │
│  • User can only access own data                        │
│  • Audit logging for sensitive operations               │
└─────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌──────────────┐
│   GitHub     │
│   (Source)   │
└──────┬───────┘
       │ Push
       ▼
┌──────────────────────────┐
│  Netlify Build Pipeline  │
│                          │
│  1. Install dependencies │
│  2. Run TypeScript check │
│  3. Build React app      │
│  4. Deploy to CDN        │
│  5. Deploy functions     │
└──────┬───────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│  Netlify Edge (Global CDN)             │
│                                        │
│  • Static files cached globally        │
│  • Fast download speeds                │
│  • Automatic HTTPS                     │
└──────┬───────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│  Netlify Functions (Serverless)        │
│                                        │
│  • Auto-scale based on demand          │
│  • Cold start < 1 second               │
│  • Pay only for what you use           │
└──────┬───────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│  External Services                     │
│                                        │
│  • MongoDB Atlas (Database)            │
│  • Twilio API (Communications)         │
│  • Other integrations                  │
└────────────────────────────────────────┘
```

## Performance Architecture

```
Frontend Performance
├── Vite: Hot reload < 100ms
├── Code splitting: Automatic
├── Tree shaking: Removes unused code
├── Gzip compression: ~244KB gzipped
└── Lazy loading: Charts & data

Backend Performance
├── MongoDB indexes: Fast queries
├── Connection pooling: Reuse connections
├── Caching: In-memory if needed
├── Async/await: Non-blocking
└── CDN: Serve static assets fast

Twilio API Performance
├── SDK built-in caching
├── Rate limiting: Handle gracefully
├── Retry logic: Automatic
└── Timeout handling: Proper error handling
```

## Scalability

```
Users Grow → Netlify auto-scales
                ↓
Database grows → MongoDB shards automatically
                ↓
API calls increase → Netlify increases functions
                ↓
No manual scaling needed!
```

## Monitoring & Logging

```
Frontend
├── Console errors → Developer tools
├── Network errors → DevTools network tab
└── User feedback

Backend
├── Function logs → Netlify dashboard
├── Database logs → MongoDB dashboard
├── Error tracking → Sentry (optional)
└── Metrics → Netlify Analytics

Twilio
├── Usage dashboard → console.twilio.com
├── Billing alerts → Email notifications
└── Error codes → Twilio documentation
```

---

This architecture is:
- ✅ Scalable
- ✅ Secure
- ✅ Performant
- ✅ Cost-effective
- ✅ Easy to maintain
- ✅ Enterprise-grade

Perfect for a production SaaS platform! 🚀
