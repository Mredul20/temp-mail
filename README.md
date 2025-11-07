# Temp Mail - Temporary Email Service

A modern temporary email web application built with Next.js, Tailwind CSS, and TestMail.app API. This app provides a clean, Temp-Mail style interface for receiving temporary emails with automatic OTP detection.

## Features

- 🔄 **Auto-generated temporary email addresses** using TestMail.app API
- 📧 **Real-time inbox** with email list and preview
- 📋 **One-click copy** for email addresses and OTP codes
- 🔐 **Automatic OTP detection** using regex pattern `/\b\d{4,6}\b/`
- 💾 **LocalStorage persistence** - inbox survives page refresh
- 🎨 **Clean, minimalist UI** matching Temp-Mail style
- ⚡ **Built with Next.js App Router** for optimal performance

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **API:** TestMail.app
- **Language:** TypeScript

## Project Structure

```
temp-mail/
├── app/
│   ├── api/
│   │   ├── generate/
│   │   │   └── route.ts          # Generate new inbox
│   │   └── inbox/
│   │       └── route.ts          # Fetch emails from inbox
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                  # Main page with all components
├── components/
│   ├── EmailAddressBox.tsx       # Email display + copy + refresh
│   ├── InboxList.tsx             # Email list sidebar
│   └── EmailViewer.tsx           # Email preview + OTP detection
├── .env.local                    # Environment variables
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure TestMail.app API

1. Sign up for a free account at [TestMail.app](https://testmail.app)
2. Get your API key and namespace from the dashboard
3. Update `.env.local` file:

```env
TESTMAIL_API_KEY=your_api_key_here
TESTMAIL_NAMESPACE=your_namespace_here
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

### API Routes

**`/app/api/generate/route.ts`**
- Generates a new temporary inbox using TestMail API
- Returns email address and tag
- Endpoint: `POST https://api.testmail.app/api/json?apikey=API_KEY&namespace=NAMESPACE&generate=true`

**`/app/api/inbox/route.ts`**
- Fetches all emails for a given inbox tag
- Returns array of email objects
- Endpoint: `GET https://api.testmail.app/api/json?apikey=API_KEY&namespace=NAMESPACE&tag=TAG&livequery=true`

### Components

**`EmailAddressBox`**
- Displays the generated temporary email address
- Copy button to copy email to clipboard
- Refresh button to reload inbox
- New button to generate a new email address

**`InboxList`**
- Sidebar showing all received emails
- Displays subject, sender, and relative timestamp
- Click to select and preview email

**`EmailViewer`**
- Shows full email content (HTML or text)
- Automatically detects OTP codes (4-6 digits)
- One-click copy for detected OTPs
- Displays sender and timestamp

### OTP Detection

The app uses regex `/\b\d{4,6}\b/g` to detect OTP codes in email content:
- Matches 4-6 digit numbers
- Word boundary ensures complete codes
- Displays in highlighted box with copy button

## Usage

1. **On first load:** App automatically generates a temporary inbox
2. **Send emails:** Use the displayed email address anywhere
3. **Refresh:** Click refresh to check for new emails
4. **View emails:** Click any email in the list to preview
5. **Copy OTP:** Automatically detected OTPs appear in a yellow box
6. **New inbox:** Click "New" to generate a fresh email address

## Build for Production

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `TESTMAIL_API_KEY` | Your TestMail.app API key | Yes |
| `TESTMAIL_NAMESPACE` | Your TestMail.app namespace | Yes |

## Features Breakdown

### Layout
- Header with logo and title
- Sticky email address box at top
- Split view: inbox list (left) + email preview (right)
- Responsive design with Tailwind CSS

### Data Flow
1. Page loads → check localStorage for saved inbox
2. If no inbox → call `/api/generate` → save to localStorage
3. Fetch emails → call `/api/inbox?tag=TAG`
4. Select email → show in EmailViewer
5. Detect OTPs → extract with regex → display with copy button

## Screenshots

The UI matches the Temp-Mail style with:
- Clean white background
- Blue accent colors for buttons
- Gray borders and subtle shadows
- Monospace font for email addresses
- Yellow highlight for OTP detection

## Contributing

Feel free to submit issues or pull requests for improvements.

## License

MIT License - feel free to use this project for any purpose.

## Credits

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Email API by [TestMail.app](https://testmail.app)
