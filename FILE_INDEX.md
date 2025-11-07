# 📚 Complete File Index

## 📁 Project Structure

```
temp-mail/
│
├── 📄 Configuration Files
│   ├── .env.local                   # API credentials (DO NOT COMMIT)
│   ├── .eslintrc.json               # ESLint configuration
│   ├── .gitignore                   # Git ignore rules
│   ├── next.config.js               # Next.js configuration
│   ├── package.json                 # Dependencies and scripts
│   ├── postcss.config.js            # PostCSS for Tailwind
│   ├── tailwind.config.ts           # Tailwind CSS configuration
│   └── tsconfig.json                # TypeScript configuration
│
├── 📄 Documentation
│   ├── README.md                    # Main project documentation
│   ├── QUICKSTART.md                # Quick start guide
│   ├── PROJECT_SUMMARY.md           # Complete feature summary
│   ├── ARCHITECTURE.md              # Architecture & data flow diagrams
│   ├── TESTING_GUIDE.md             # API testing & examples
│   └── FILE_INDEX.md                # This file
│
├── 📂 app/                          # Next.js App Router
│   ├── 📂 api/                      # API routes (server-side)
│   │   ├── 📂 generate/
│   │   │   └── route.ts             # POST - Generate new inbox
│   │   └── 📂 inbox/
│   │       └── route.ts             # GET - Fetch emails
│   ├── globals.css                  # Global styles with Tailwind
│   ├── layout.tsx                   # Root layout component
│   └── page.tsx                     # Main application page
│
├── 📂 components/                   # React components
│   ├── EmailAddressBox.tsx          # Email display + controls
│   ├── InboxList.tsx                # Email list sidebar
│   └── EmailViewer.tsx              # Email preview + OTP detection
│
└── 📂 types/                        # TypeScript definitions
    └── index.ts                     # Shared type definitions
```

---

## 📄 File Descriptions

### Configuration Files

#### `.env.local` (⚠️ DO NOT COMMIT)
**Purpose:** Store API credentials securely  
**Contains:**
```env
TESTMAIL_API_KEY=your_api_key_here
TESTMAIL_NAMESPACE=your_namespace_here
```
**Usage:** Read by API routes via `process.env`

---

#### `.eslintrc.json`
**Purpose:** ESLint configuration for code quality  
**Contents:** Extends Next.js core web vitals rules  
**Used by:** VS Code, build process, CI/CD

---

#### `.gitignore`
**Purpose:** Prevent committing sensitive/generated files  
**Ignores:**
- `node_modules/`
- `.next/`
- `.env*.local`
- Build artifacts

---

#### `next.config.js`
**Purpose:** Configure Next.js build and runtime  
**Contents:** Empty config (uses defaults)  
**Customize:** Add image domains, redirects, headers, etc.

---

#### `package.json`
**Purpose:** Define dependencies and scripts  
**Dependencies:**
- `next` - Framework
- `react` & `react-dom` - UI library
- `typescript` - Type safety
- `tailwindcss` - Styling

**Scripts:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

---

#### `postcss.config.js`
**Purpose:** Configure PostCSS for Tailwind  
**Plugins:**
- `tailwindcss` - Process Tailwind directives
- `autoprefixer` - Add vendor prefixes

---

#### `tailwind.config.ts`
**Purpose:** Configure Tailwind CSS  
**Includes:**
- Content paths for purging
- Theme customization
- Plugin configuration

---

#### `tsconfig.json`
**Purpose:** TypeScript compiler configuration  
**Settings:**
- Target: ES5
- Module: ESNext
- Strict mode enabled
- Path aliases: `@/*` → `./*`

---

## 🎨 Application Files

### `/app/page.tsx` ⭐ Main Application

**Purpose:** Root page component with all logic  
**Responsibilities:**
- State management (inbox, emails, selectedEmail)
- LocalStorage persistence
- API calls to generate/fetch
- Component orchestration

**Key Functions:**
- `generateNewInbox()` - Call `/api/generate`
- `fetchEmails(tag)` - Call `/api/inbox?tag=xxx`
- `handleRefresh()` - Refresh inbox
- `handleSelectEmail(email)` - Select email for preview

**Exports:** Default Home component

---

### `/app/layout.tsx`

**Purpose:** Root layout wrapper  
**Responsibilities:**
- HTML structure
- Global CSS import
- Metadata (title, description)

**Exports:** Default RootLayout component

---

### `/app/globals.css`

**Purpose:** Global styles  
**Contains:**
- Tailwind directives (`@tailwind base/components/utilities`)
- CSS variables (--background, --foreground)
- Dark mode support
- Custom utility classes

---

## 🔌 API Routes

### `/app/api/generate/route.ts`

**HTTP Method:** POST  
**Purpose:** Generate new temporary inbox  
**Process:**
1. Read `TESTMAIL_API_KEY` and `TESTMAIL_NAMESPACE` from env
2. Call TestMail API: `POST /api/json?apikey=xxx&namespace=xxx&generate=true`
3. Return `{ email, tag }`

**Error Handling:**
- Missing env vars → 500 error
- API failure → 500 error

**Response Format:**
```json
{
  "email": "abc123.namespace@inbox.testmail.app",
  "tag": "abc123"
}
```

---

### `/app/api/inbox/route.ts`

**HTTP Method:** GET  
**Query Params:** `?tag=xxx`  
**Purpose:** Fetch emails for a tag  
**Process:**
1. Read `TESTMAIL_API_KEY` and `TESTMAIL_NAMESPACE` from env
2. Get `tag` from query params
3. Call TestMail API: `GET /api/json?apikey=xxx&namespace=xxx&tag=xxx&livequery=true`
4. Return `{ emails, count }`

**Error Handling:**
- Missing env vars → 500 error
- Missing tag → 400 error
- API failure → 500 error

**Response Format:**
```json
{
  "emails": [
    {
      "_id": "...",
      "subject": "...",
      "from": "...",
      "timestamp": 1699372800000,
      "text": "...",
      "html": "..."
    }
  ],
  "count": 1
}
```

---

## 🧩 Components

### `/components/EmailAddressBox.tsx`

**Purpose:** Display and manage temporary email address  

**Props:**
```typescript
{
  email: string;              // Email to display
  onRefresh: () => void;      // Refresh callback
  onGenerateNew: () => void;  // Generate new callback
}
```

**Features:**
- Large monospace email display
- Copy to clipboard with feedback
- Refresh button with icon
- New inbox button with icon
- Sticky positioning

**State:**
- `copied: boolean` - Track copy feedback

---

### `/components/InboxList.tsx`

**Purpose:** Display list of received emails  

**Props:**
```typescript
{
  emails: Email[];                      // Array of emails
  selectedEmail: Email | null;          // Currently selected
  onSelectEmail: (email: Email) => void; // Selection callback
}
```

**Features:**
- Scrollable email list
- Subject, sender, timestamp
- Relative time formatting (5m ago, 2h ago)
- Highlight selected email
- Empty state with icon
- Click to select

**Functions:**
- `formatTimestamp(timestamp)` - Convert to relative time

---

### `/components/EmailViewer.tsx`

**Purpose:** Display full email content with OTP detection  

**Props:**
```typescript
{
  email: Email | null; // Email to display
}
```

**Features:**
- Full subject, sender, timestamp
- HTML or text rendering
- **OTP Detection** using regex `/\b\d{4,6}\b/g`
- Yellow OTP highlight box
- Copy button for each OTP
- Empty state when no email

**State:**
- `otps: string[]` - Detected OTP codes
- `copiedOtp: string | null` - Track which OTP copied

**Effects:**
- `useEffect` - Extract OTPs when email changes

**Functions:**
- `handleCopyOtp(otp)` - Copy specific OTP
- `formatDate(timestamp)` - Format date/time

---

## 📘 Types

### `/types/index.ts`

**Purpose:** Shared TypeScript type definitions  

**Exports:**

```typescript
// Email object from API
interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

// Inbox stored in localStorage
interface TempInbox {
  email: string;
  tag: string;
}

// API response from /api/generate
interface GenerateInboxResponse {
  email: string;
  tag: string;
}

// API response from /api/inbox
interface FetchInboxResponse {
  emails: Email[];
  count: number;
}
```

---

## 📖 Documentation Files

### `README.md`
**Purpose:** Main project documentation  
**Sections:**
- Features overview
- Tech stack
- Project structure
- Setup instructions
- How it works
- API routes explanation
- Component descriptions
- OTP detection logic
- Usage guide
- Build instructions
- Environment variables
- Contributing & license

---

### `QUICKSTART.md`
**Purpose:** Quick start guide for developers  
**Sections:**
- Installation steps
- File structure overview
- Key features implementation
- Styling guide
- Testing steps
- Deployment guide
- TestMail setup
- Troubleshooting

---

### `PROJECT_SUMMARY.md`
**Purpose:** Comprehensive project summary  
**Sections:**
- Complete file structure
- Features checklist
- Tech stack details
- API routes documentation
- Component architecture
- OTP detection logic
- LocalStorage flow
- Usage flow diagram
- Tailwind styling guide
- Dependencies list
- Troubleshooting
- Enhancement ideas

---

### `ARCHITECTURE.md`
**Purpose:** Visual architecture and data flow  
**Sections:**
- ASCII architecture diagram
- Data flow charts
- Component interaction diagram
- Type definitions
- Environment variables
- File dependencies

---

### `TESTING_GUIDE.md`
**Purpose:** API testing and examples  
**Sections:**
- API testing with cURL
- JavaScript fetch examples
- OTP detection examples
- Component usage examples
- LocalStorage operations
- Full application flow
- Testing checklist
- Common issues & solutions
- Advanced examples
- Production deployment

---

### `FILE_INDEX.md` (This file)
**Purpose:** Complete index of all files  
**Sections:**
- Project structure tree
- Detailed file descriptions
- Purpose and contents of each file

---

## 🎯 Key Files for Editing

### To modify UI/styling:
- `components/*.tsx` - Component styles
- `tailwind.config.ts` - Tailwind theme
- `app/globals.css` - Global styles

### To modify functionality:
- `app/page.tsx` - Main logic
- `components/*.tsx` - Component behavior
- `app/api/*/route.ts` - API logic

### To add features:
- Create new components in `components/`
- Add new API routes in `app/api/`
- Update types in `types/index.ts`

### To configure:
- `.env.local` - API credentials
- `next.config.js` - Next.js settings
- `tailwind.config.ts` - Tailwind settings

---

## 📝 File Size Reference

```
Large files (>100 lines):
- app/page.tsx              (~170 lines)
- components/EmailViewer.tsx (~140 lines)
- README.md                  (~200 lines)

Medium files (50-100 lines):
- components/EmailAddressBox.tsx (~90 lines)
- components/InboxList.tsx      (~80 lines)
- app/api/inbox/route.ts        (~50 lines)

Small files (<50 lines):
- app/api/generate/route.ts     (~40 lines)
- app/layout.tsx                (~20 lines)
- types/index.ts                (~20 lines)
- Configuration files           (~10-30 lines each)
```

---

## 🔑 Critical Files

Must have for app to work:
1. ✅ `.env.local` - API credentials
2. ✅ `package.json` - Dependencies
3. ✅ `app/page.tsx` - Main app
4. ✅ `app/api/generate/route.ts` - Generate inbox
5. ✅ `app/api/inbox/route.ts` - Fetch emails
6. ✅ All 3 components in `components/`

Optional but recommended:
- Documentation files (README, etc.)
- Type definitions
- Configuration files (can use defaults)

---

## 🚀 Next Steps

1. **Install dependencies:** `npm install`
2. **Configure API:** Edit `.env.local`
3. **Run dev server:** `npm run dev`
4. **Test functionality:** Follow TESTING_GUIDE.md
5. **Customize UI:** Edit components and Tailwind config
6. **Deploy:** Build and deploy to Vercel/Netlify

---

## 📞 Quick Reference

| Task | File(s) |
|------|---------|
| Change colors | `tailwind.config.ts`, `components/*.tsx` |
| Add API endpoint | `app/api/*/route.ts` |
| Modify OTP regex | `components/EmailViewer.tsx` line ~29 |
| Change persistence | `app/page.tsx` (localStorage calls) |
| Update metadata | `app/layout.tsx` |
| Add new component | `components/YourComponent.tsx` |
| Configure API | `.env.local` |
| Add dependencies | `package.json` |

---

**Total Files:** 20+  
**Lines of Code:** ~1000+  
**Components:** 3  
**API Routes:** 2  
**Documentation:** 6 files  

🎉 **Complete temp-mail web application ready to use!**
