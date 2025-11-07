# API Testing & Examples

## Testing the API Routes

### 1. Test Generate Inbox

**cURL:**
```bash
curl -X POST http://localhost:3000/api/generate
```

**Expected Response:**
```json
{
  "email": "abc123.yournamespace@inbox.testmail.app",
  "tag": "abc123"
}
```

**JavaScript Fetch:**
```javascript
const response = await fetch('/api/generate', {
  method: 'POST'
});
const data = await response.json();
console.log(data.email); // abc123.yournamespace@inbox.testmail.app
console.log(data.tag);   // abc123
```

---

### 2. Test Fetch Inbox

**cURL:**
```bash
curl "http://localhost:3000/api/inbox?tag=abc123"
```

**Expected Response:**
```json
{
  "emails": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "subject": "Welcome to our service",
      "from": "welcome@example.com",
      "timestamp": 1699372800000,
      "text": "Thank you for signing up!",
      "html": "<p>Thank you for signing up!</p>"
    }
  ],
  "count": 1
}
```

**JavaScript Fetch:**
```javascript
const tag = 'abc123';
const response = await fetch(`/api/inbox?tag=${tag}`);
const data = await response.json();
console.log(data.emails); // Array of email objects
console.log(data.count);  // Number of emails
```

---

## OTP Detection Examples

The regex `/\b\d{4,6}\b/g` will match:

### ✅ Valid OTP Matches

```
Text: "Your OTP is: 123456"
Match: "123456"

Text: "Code: 4829"
Match: "4829"

Text: "Verification code 98234 expires in 5 minutes"
Match: "98234"

Text: "Use code 1234 to verify"
Match: "1234"

Text: "OTP: 567890"
Match: "567890"
```

### ❌ Invalid (Won't Match)

```
Text: "Your code is 123"
Match: None (only 3 digits)

Text: "Code: 1234567"
Match: None (7 digits, too long)

Text: "ID: 12-34-56"
Match: None (has dashes, not word boundary)

Text: "abc1234"
Match: None (no word boundary before)
```

### Example Implementation

```javascript
const detectOTP = (emailBody: string) => {
  const otpRegex = /\b\d{4,6}\b/g;
  const matches = emailBody.match(otpRegex);
  
  if (matches) {
    // Remove duplicates
    return Array.from(new Set(matches));
  }
  
  return [];
};

// Usage
const body = "Your verification code is: 123456. Valid for 10 minutes.";
const otps = detectOTP(body);
console.log(otps); // ["123456"]
```

---

## Complete Component Usage Examples

### EmailAddressBox Usage

```tsx
import EmailAddressBox from '@/components/EmailAddressBox';

function MyPage() {
  const [email, setEmail] = useState('user123.demo@inbox.testmail.app');
  
  const handleRefresh = () => {
    // Fetch new emails
    console.log('Refreshing inbox...');
  };
  
  const handleGenerateNew = () => {
    // Generate new inbox
    console.log('Generating new inbox...');
  };
  
  return (
    <EmailAddressBox 
      email={email}
      onRefresh={handleRefresh}
      onGenerateNew={handleGenerateNew}
    />
  );
}
```

---

### InboxList Usage

```tsx
import InboxList from '@/components/InboxList';

function MyPage() {
  const [emails, setEmails] = useState([
    {
      _id: '1',
      subject: 'Welcome Email',
      from: 'welcome@example.com',
      timestamp: Date.now() - 300000, // 5 minutes ago
      text: 'Welcome to our service!'
    },
    {
      _id: '2',
      subject: 'Verification Code',
      from: 'noreply@example.com',
      timestamp: Date.now() - 3600000, // 1 hour ago
      text: 'Your code is: 123456'
    }
  ]);
  
  const [selectedEmail, setSelectedEmail] = useState(null);
  
  return (
    <InboxList 
      emails={emails}
      selectedEmail={selectedEmail}
      onSelectEmail={setSelectedEmail}
    />
  );
}
```

---

### EmailViewer Usage

```tsx
import EmailViewer from '@/components/EmailViewer';

function MyPage() {
  const email = {
    _id: '1',
    subject: 'Your OTP Code',
    from: 'noreply@example.com',
    timestamp: Date.now(),
    text: 'Your verification code is: 123456',
    html: '<p>Your verification code is: <strong>123456</strong></p>'
  };
  
  return <EmailViewer email={email} />;
}
```

---

## LocalStorage Operations

### Save Inbox
```javascript
const inbox = {
  email: 'user123.demo@inbox.testmail.app',
  tag: 'user123'
};

localStorage.setItem('tempInbox', JSON.stringify(inbox));
```

### Load Inbox
```javascript
const savedInbox = localStorage.getItem('tempInbox');

if (savedInbox) {
  const inbox = JSON.parse(savedInbox);
  console.log(inbox.email); // user123.demo@inbox.testmail.app
  console.log(inbox.tag);   // user123
}
```

### Clear Inbox
```javascript
localStorage.removeItem('tempInbox');
```

---

## Full Application Flow Example

```javascript
// 1. Page Load
useEffect(() => {
  const savedInbox = localStorage.getItem('tempInbox');
  
  if (savedInbox) {
    // Existing inbox
    const inbox = JSON.parse(savedInbox);
    setInbox(inbox);
    fetchEmails(inbox.tag);
  } else {
    // New inbox needed
    generateNewInbox();
  }
}, []);

// 2. Generate New Inbox
const generateNewInbox = async () => {
  setIsLoading(true);
  
  try {
    const response = await fetch('/api/generate', {
      method: 'POST'
    });
    
    const data = await response.json();
    
    const newInbox = {
      email: data.email,
      tag: data.tag
    };
    
    setInbox(newInbox);
    localStorage.setItem('tempInbox', JSON.stringify(newInbox));
    setEmails([]);
  } catch (error) {
    console.error('Failed to generate inbox:', error);
  } finally {
    setIsLoading(false);
  }
};

// 3. Fetch Emails
const fetchEmails = async (tag: string) => {
  setIsLoading(true);
  
  try {
    const response = await fetch(`/api/inbox?tag=${tag}`);
    const data = await response.json();
    
    setEmails(data.emails || []);
  } catch (error) {
    console.error('Failed to fetch emails:', error);
  } finally {
    setIsLoading(false);
  }
};

// 4. Select Email
const handleSelectEmail = (email: Email) => {
  setSelectedEmail(email);
};

// 5. Refresh
const handleRefresh = () => {
  if (inbox) {
    fetchEmails(inbox.tag);
  }
};
```

---

## Testing Checklist

### ✅ Manual Testing Steps

1. **Initial Load**
   - [ ] Page loads without errors
   - [ ] Email address is generated automatically
   - [ ] Email is saved to localStorage
   - [ ] Inbox list shows "No emails yet"

2. **Send Test Email**
   - [ ] Copy the generated email address
   - [ ] Send email from external service
   - [ ] Wait 5-10 seconds

3. **Refresh Inbox**
   - [ ] Click refresh button
   - [ ] Email appears in inbox list
   - [ ] Subject, sender, timestamp display correctly

4. **View Email**
   - [ ] Click email in list
   - [ ] Email highlights with blue border
   - [ ] Full content shows in right panel
   - [ ] Subject and sender display correctly

5. **OTP Detection**
   - [ ] Send email with OTP (e.g., "Your code is: 123456")
   - [ ] Yellow OTP box appears
   - [ ] OTP number is correct
   - [ ] Copy button works

6. **Copy Functionality**
   - [ ] Click copy email button
   - [ ] "Copied!" message appears
   - [ ] Paste works in other application
   - [ ] Click copy OTP button
   - [ ] OTP copies correctly

7. **Generate New Inbox**
   - [ ] Click "New" button
   - [ ] New email address generates
   - [ ] Previous emails cleared
   - [ ] New email saved to localStorage

8. **Persistence**
   - [ ] Refresh browser page
   - [ ] Same email address displays
   - [ ] Emails still visible
   - [ ] Selected email preserved

---

## Common Issues & Solutions

### Issue: API returns 500 error
**Solution:** Check `.env.local` has correct `TESTMAIL_API_KEY` and `TESTMAIL_NAMESPACE`

### Issue: Emails not appearing
**Solution:** 
1. Check TestMail dashboard for emails
2. Verify tag matches
3. Try clicking refresh
4. Check browser console for errors

### Issue: OTP not detected
**Solution:**
1. Ensure OTP is 4-6 digits
2. Check email body has the OTP
3. Verify word boundaries around number

### Issue: Copy doesn't work
**Solution:**
1. Check browser permissions for clipboard
2. Must be HTTPS or localhost
3. Try different browser

### Issue: LocalStorage not persisting
**Solution:**
1. Check browser privacy settings
2. Ensure cookies enabled
3. Not in incognito mode
4. Clear browser cache and retry

---

## Environment Setup

### Get TestMail Credentials

1. Go to https://testmail.app
2. Sign up (free account available)
3. Navigate to Dashboard
4. Find "API Key" section
5. Copy API Key
6. Find "Namespace" (or create one)
7. Copy Namespace

### Update .env.local

```env
TESTMAIL_API_KEY=tm_abc123def456ghi789
TESTMAIL_NAMESPACE=demo
```

### Restart Dev Server

```bash
# Stop current server (Ctrl+C)
npm run dev
```

---

## Advanced Examples

### Auto-refresh every 10 seconds

```javascript
useEffect(() => {
  if (!inbox) return;
  
  const interval = setInterval(() => {
    fetchEmails(inbox.tag);
  }, 10000); // 10 seconds
  
  return () => clearInterval(interval);
}, [inbox]);
```

### Filter emails by subject

```javascript
const [searchTerm, setSearchTerm] = useState('');

const filteredEmails = emails.filter(email => 
  email.subject.toLowerCase().includes(searchTerm.toLowerCase())
);
```

### Extract multiple OTP formats

```javascript
const extractOTPs = (text: string) => {
  const patterns = [
    /\b\d{4,6}\b/g,           // Standard 4-6 digits
    /\b[A-Z0-9]{6}\b/g,       // Alphanumeric codes
    /\b\d{3}-\d{3}\b/g        // Format: 123-456
  ];
  
  let allMatches: string[] = [];
  
  patterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      allMatches = [...allMatches, ...matches];
    }
  });
  
  return Array.from(new Set(allMatches));
};
```

---

## Production Deployment

### Environment Variables on Vercel

1. Go to Vercel dashboard
2. Select your project
3. Settings → Environment Variables
4. Add:
   - `TESTMAIL_API_KEY` = your_key
   - `TESTMAIL_NAMESPACE` = your_namespace
5. Redeploy

### Build Command

```bash
npm run build
```

### Start Command

```bash
npm start
```

### Required Node Version

```
Node.js 18.x or higher
```

---

## Success Criteria

Your app is working correctly if:

- ✅ Email address generates on first load
- ✅ Copy buttons work for email and OTP
- ✅ Refresh fetches new emails from API
- ✅ Clicking email shows full content
- ✅ OTP codes are highlighted automatically
- ✅ LocalStorage persists between refreshes
- ✅ New inbox button generates fresh email
- ✅ No console errors
- ✅ Responsive on mobile and desktop
- ✅ All buttons have visual feedback
