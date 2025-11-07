# Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         BROWSER                                 │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    app/page.tsx                           │ │
│  │                  (Main Application)                       │ │
│  │                                                           │ │
│  │  State Management:                                        │ │
│  │  • inbox: {email, tag}                                    │ │
│  │  • emails: Email[]                                        │ │
│  │  • selectedEmail: Email | null                            │ │
│  │  • isLoading: boolean                                     │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │         Header (Logo + Title)                       │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                           │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │      EmailAddressBox Component                      │ │ │
│  │  │  [email@inbox.testmail.app] [Copy] [Refresh] [New] │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                           │ │
│  │  ┌──────────────────┬────────────────────────────────────┤ │
│  │  │  InboxList       │      EmailViewer                   │ │
│  │  │  Component       │      Component                     │ │
│  │  │                  │                                    │ │
│  │  │  ┌────────────┐  │  Subject: Your OTP Code           │ │
│  │  │  │ Email 1    │  │  From: noreply@example.com        │ │
│  │  │  │ Subject    │  │  Date: Nov 7, 2025 10:30 AM       │ │
│  │  │  │ 5m ago     │  │                                    │ │
│  │  │  └────────────┘  │  ┌──────────────────────────────┐ │ │
│  │  │                  │  │ 🔐 OTP Detected              │ │ │
│  │  │  ┌────────────┐  │  │ [123456] [Copy]              │ │ │
│  │  │  │ Email 2    │  │  └──────────────────────────────┘ │ │
│  │  │  │ Subject    │  │                                    │ │
│  │  │  │ 1h ago     │  │  Your verification code is:       │ │
│  │  │  └────────────┘  │  123456                            │ │
│  │  │                  │                                    │ │
│  │  └──────────────────┴────────────────────────────────────┤ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  localStorage: {email, tag} ◄─────────────────────────────────┐│
└─────────────────────────────────────────────────────────────│──┘
                                                               │
                          API CALLS                            │
                                                               │
┌──────────────────────────────────────────────────────────────▼──┐
│                      NEXT.JS SERVER                             │
│                                                                 │
│  ┌─────────────────────────┐  ┌──────────────────────────────┐ │
│  │  /api/generate          │  │  /api/inbox                  │ │
│  │  (POST)                 │  │  (GET ?tag=xxx)              │ │
│  │                         │  │                              │ │
│  │  1. Read env vars       │  │  1. Read env vars            │ │
│  │  2. Call TestMail API   │  │  2. Get tag from query       │ │
│  │  3. Return {email,tag}  │  │  3. Call TestMail API        │ │
│  │                         │  │  4. Return {emails,count}    │ │
│  └────────┬────────────────┘  └──────────┬───────────────────┘ │
│           │                              │                     │
└───────────┼──────────────────────────────┼─────────────────────┘
            │                              │
            │                              │
         POST                            GET
            │                              │
            ▼                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    TESTMAIL.APP API                             │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ POST /api/json?apikey=xxx&namespace=xxx&generate=true    │  │
│  │                                                          │  │
│  │ Response: {                                              │  │
│  │   email: "abc123.namespace@inbox.testmail.app",          │  │
│  │   tag: "abc123"                                          │  │
│  │ }                                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ GET /api/json?apikey=xxx&namespace=xxx&tag=xxx           │  │
│  │           &livequery=true                                │  │
│  │                                                          │  │
│  │ Response: {                                              │  │
│  │   emails: [                                              │  │
│  │     {                                                    │  │
│  │       _id: "...",                                        │  │
│  │       subject: "Your OTP",                               │  │
│  │       from: "noreply@example.com",                       │  │
│  │       timestamp: 1699372800000,                          │  │
│  │       text: "Your code is: 123456",                      │  │
│  │       html: "<p>Your code is: 123456</p>"                │  │
│  │     }                                                    │  │
│  │   ],                                                     │  │
│  │   count: 1                                               │  │
│  │ }                                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Initial Load
```
User opens page
    ↓
Check localStorage for 'tempInbox'
    ↓
Found?
├─ Yes → Load inbox → Fetch emails
└─ No → Generate new inbox → Save to localStorage
```

### 2. Generate New Inbox
```
User clicks "New" button
    ↓
Call POST /api/generate
    ↓
Next.js server → POST TestMail API
    ↓
Receive {email, tag}
    ↓
Save to localStorage
    ↓
Update UI with new email
    ↓
Clear emails list
```

### 3. Refresh Inbox
```
User clicks "Refresh" button
    ↓
Call GET /api/inbox?tag=xxx
    ↓
Next.js server → GET TestMail API
    ↓
Receive {emails, count}
    ↓
Update emails state
    ↓
UI re-renders InboxList
```

### 4. View Email
```
User clicks email in InboxList
    ↓
Update selectedEmail state
    ↓
EmailViewer receives new email prop
    ↓
Extract OTP using regex /\b\d{4,6}\b/g
    ↓
Display email content + OTPs
```

### 5. Copy Actions
```
User clicks Copy button
    ↓
navigator.clipboard.writeText(text)
    ↓
Show "Copied!" feedback
    ↓
Reset after 2 seconds
```

## Component Interaction

```
┌─────────────────────────────────────────────────────────────┐
│                         page.tsx                            │
│                    (State Container)                        │
│                                                             │
│  State:                                                     │
│  • inbox: TempInbox                                         │
│  • emails: Email[]                                          │
│  • selectedEmail: Email | null                              │
│                                                             │
│  Handlers:                                                  │
│  • generateNewInbox()                                       │
│  • fetchEmails(tag)                                         │
│  • handleRefresh()                                          │
│  • handleSelectEmail(email)                                 │
└─────────────────────────────────────────────────────────────┘
         │                    │                    │
         │ inbox.email        │ emails[]          │ selectedEmail
         │ onRefresh()        │ selectedEmail     │
         │ onGenerateNew()    │ onSelectEmail()   │
         ▼                    ▼                    ▼
┌──────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ EmailAddressBox  │  │   InboxList     │  │  EmailViewer    │
│                  │  │                 │  │                 │
│ • Display email  │  │ • Map emails    │  │ • Show content  │
│ • Copy button    │  │ • Highlight     │  │ • Extract OTP   │
│ • Refresh btn    │  │ • Timestamps    │  │ • Copy OTP      │
│ • New btn        │  │ • Click handler │  │ • Render HTML   │
└──────────────────┘  └─────────────────┘  └─────────────────┘
```

## Type Definitions

```typescript
interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

interface TempInbox {
  email: string;
  tag: string;
}
```

## Environment Variables

```
.env.local
├─ TESTMAIL_API_KEY      → Required for API authentication
└─ TESTMAIL_NAMESPACE    → Your TestMail namespace
```

## File Dependencies

```
app/page.tsx
├─ imports EmailAddressBox from '@/components/EmailAddressBox'
├─ imports InboxList from '@/components/InboxList'
├─ imports EmailViewer from '@/components/EmailViewer'
├─ calls fetch('/api/generate', {method: 'POST'})
└─ calls fetch('/api/inbox?tag=xxx')

app/api/generate/route.ts
├─ reads process.env.TESTMAIL_API_KEY
├─ reads process.env.TESTMAIL_NAMESPACE
└─ calls TestMail API (POST)

app/api/inbox/route.ts
├─ reads process.env.TESTMAIL_API_KEY
├─ reads process.env.TESTMAIL_NAMESPACE
└─ calls TestMail API (GET)

components/EmailViewer.tsx
└─ uses regex /\b\d{4,6}\b/g for OTP extraction
```
