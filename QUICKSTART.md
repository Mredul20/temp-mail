# Quick Start Guide

## Installation

```bash
# Install dependencies
npm install

# Configure environment variables
# Edit .env.local and add your TestMail.app credentials
TESTMAIL_API_KEY=your_api_key_here
TESTMAIL_NAMESPACE=your_namespace_here

# Run development server
npm run dev
```

## File Structure Overview

### Components (`/components/`)

1. **EmailAddressBox.tsx** - Top bar component
   - Shows temporary email address
   - Copy button with visual feedback
   - Refresh inbox functionality
   - Generate new inbox button

2. **InboxList.tsx** - Left sidebar
   - Lists all received emails
   - Shows subject, sender, timestamp
   - Highlights selected email
   - Empty state with icon

3. **EmailViewer.tsx** - Right panel
   - Displays full email content
   - Automatic OTP detection (4-6 digits)
   - OTP copy functionality
   - HTML/text rendering

### API Routes (`/app/api/`)

1. **`/api/generate`** (POST)
   - Generates new temporary inbox
   - Returns: `{ email, tag }`
   - Stores tag in localStorage

2. **`/api/inbox`** (GET)
   - Fetches emails for a tag
   - Query param: `?tag=xxx`
   - Returns: `{ emails: [], count: 0 }`

### Main App (`/app/`)

- **page.tsx** - Main application page
  - Manages state (inbox, emails, selected email)
  - Handles localStorage persistence
  - Orchestrates all components
  
- **layout.tsx** - Root layout
  - Metadata configuration
  - Global styles import

- **globals.css** - Tailwind CSS setup

## Key Features Implementation

### LocalStorage Persistence
```typescript
// Save inbox
localStorage.setItem('tempInbox', JSON.stringify(inbox));

// Load on mount
const savedInbox = localStorage.getItem('tempInbox');
```

### OTP Detection
```typescript
// Regex pattern
const otpRegex = /\b\d{4,6}\b/g;
const matches = text.match(otpRegex);
```

### Auto-refresh
- Click refresh button → calls `/api/inbox?tag=xxx`
- Updates email list automatically

### Email Selection
- Click email in list → updates `selectedEmail` state
- EmailViewer renders selected email

## Styling

All components use Tailwind CSS utility classes:
- Blue theme: `bg-blue-600`, `hover:bg-blue-700`
- Gray borders: `border-gray-200`, `border-gray-300`
- Responsive: `sm:`, `md:`, `lg:` prefixes
- Shadows: `shadow-sm`, `shadow-lg`

## Testing

1. Start the dev server
2. Copy the generated email address
3. Send a test email (with OTP if possible)
4. Click refresh to see the email
5. Click the email to view full content
6. OTP should be auto-detected and highlighted

## Deployment

```bash
# Build for production
npm run build

# Start production server
npm start
```

Deploy to Vercel, Netlify, or any Node.js hosting platform.

## Environment Setup for TestMail.app

1. Visit https://testmail.app
2. Sign up for free account
3. Go to API section
4. Copy your API Key
5. Copy your Namespace (or create one)
6. Add to `.env.local`

## Troubleshooting

**Emails not showing:**
- Check API credentials in `.env.local`
- Verify namespace exists in TestMail dashboard
- Check browser console for errors

**OTP not detected:**
- OTP must be 4-6 digits
- Must be separated by word boundaries
- Check email body text/html content

**LocalStorage not persisting:**
- Check browser privacy settings
- Ensure cookies/storage not disabled
- Try different browser
