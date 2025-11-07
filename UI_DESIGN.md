# 🎨 UI Design & Layout Preview

## Visual Layout

```
╔══════════════════════════════════════════════════════════════════════╗
║                         TEMP MAIL HEADER                             ║
║  📧 Temp Mail                              Temporary Email Service   ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  Your Temporary Email Address                                       ║
║  ┌────────────────────────────────────────────────────┬──────────┐  ║
║  │ user123.demo@inbox.testmail.app                    │ [Copy]   │  ║
║  └────────────────────────────────────────────────────┴──────────┘  ║
║                                      [🔄 Refresh]  [➕ New]          ║
╠═══════════════════════════════╦══════════════════════════════════════╣
║         INBOX (3)             ║     EMAIL PREVIEW                    ║
║                               ║                                      ║
║ ┌───────────────────────────┐ ║  Subject: Your Verification Code    ║
║ │ ✉️ Verification Code      │ ║  From: noreply@example.com          ║
║ │ From: noreply@example.com │ ║  Date: Nov 7, 2025 10:30 AM         ║
║ │ 5m ago                    │ ║                                      ║
║ └───────────────────────────┘ ║  ┌────────────────────────────────┐ ║
║                               ║  │ 🔐 OTP Detected                │ ║
║ ┌───────────────────────────┐ ║  │ ┌──────────┬────────────────┐ │ ║
║ │ ✉️ Welcome Email          │ ║  │ │ 123456   │  [Copy]        │ │ ║
║ │ From: welcome@example.com │ ║  │ └──────────┴────────────────┘ │ ║
║ │ 1h ago                    │ ║  └────────────────────────────────┘ ║
║ └───────────────────────────┘ ║                                      ║
║                               ║  Your verification code is:          ║
║ ┌───────────────────────────┐ ║  123456                              ║
║ │ ✉️ Password Reset         │ ║                                      ║
║ │ From: support@example.com │ ║  Please use this code to verify     ║
║ │ 2h ago                    │ ║  your account within 10 minutes.     ║
║ └───────────────────────────┘ ║                                      ║
║                               ║  Thank you!                          ║
║                               ║                                      ║
╚═══════════════════════════════╩══════════════════════════════════════╝
```

---

## Color Scheme

### Primary Colors
```
Blue 600:  #2563eb  ████  Primary buttons, selected items
Blue 700:  #1d4ed8  ████  Hover states
Blue 50:   #eff6ff  ████  Selected background
```

### Secondary Colors
```
Green 600: #16a34a  ████  Refresh button
Green 700: #15803d  ████  Refresh hover

Yellow 50: #fefce8  ████  OTP box background
Yellow 600:#ca8a04  ████  OTP copy button
```

### Neutral Colors
```
Gray 50:   #f9fafb  ████  Backgrounds
Gray 100:  #f3f4f6  ████  Page background
Gray 200:  #e5e7eb  ████  Borders
Gray 600:  #4b5563  ████  Secondary text
Gray 900:  #111827  ████  Primary text
White:     #ffffff  ████  Component backgrounds
```

---

## Component Breakdown

### 1. Header
```css
Background: Linear gradient (Blue 600 → Blue 700)
Height: 64px
Color: White
Font: Bold, 24px
Shadow: Large
```

**Elements:**
- Logo icon (mail SVG)
- "Temp Mail" text
- Subtitle "Temporary Email Service"

---

### 2. Email Address Box
```css
Background: White
Border: Bottom border (Gray 200)
Padding: 24px
Position: Sticky top
Z-index: 10
```

**Layout:**
```
┌─────────────────────────────────────────────────────┐
│ Your Temporary Email Address                       │
│ ┌─────────────────────────────────┬────────────────┤
│ │ email@inbox.testmail.app        │ [Copy Button] ││
│ └─────────────────────────────────┴────────────────┤
│                         [Refresh] [New]            │
└─────────────────────────────────────────────────────┘
```

**Email Input:**
- Background: Gray 50
- Border: Gray 300
- Font: Monospace, 18px
- Padding: 12px 16px
- Border radius: 8px

**Buttons:**
- Copy: Blue 600, hover Blue 700
- Refresh: Green 600, hover Green 700
- New: Gray 600, hover Gray 700
- Padding: 8px 16px
- Border radius: 6px
- Icons: 16px SVG

---

### 3. Inbox List (Left Sidebar)
```css
Width: 33.33% (1/3 of screen)
Background: White
Border-right: 1px Gray 200
Height: Full remaining height
Overflow-y: Auto
```

**Header:**
```
┌─────────────────────────┐
│ Inbox                   │
│ 3 messages              │
└─────────────────────────┘
Background: Gray 50
Font: Semibold, 18px
Padding: 12px 16px
Border-bottom: Gray 200
```

**Email Item:**
```
┌─────────────────────────┐
│ Subject Line        5m  │
│ From: sender@mail.com   │
└─────────────────────────┘

Padding: 16px
Border-bottom: 1px Gray 200
Hover: Gray 50 background
Selected: Blue 50 background + Blue 600 left border (4px)
Cursor: Pointer
Transition: 200ms
```

**Empty State:**
```
┌─────────────────────────┐
│      📧                 │
│   No emails yet         │
│   Send an email to      │
│   see it here           │
└─────────────────────────┘
Height: 256px
Centered
Icon: 64px, Gray 300
Text: Gray 500
```

---

### 4. Email Viewer (Right Panel)
```css
Width: 66.67% (2/3 of screen)
Background: White
Height: Full remaining height
Overflow-y: Auto
```

**Header:**
```
┌──────────────────────────────────────┐
│ Your Verification Code               │
│ From: noreply@example.com            │
│ Nov 7, 2025 10:30 AM                 │
└──────────────────────────────────────┘

Background: Gray 50
Border-bottom: 1px Gray 200
Padding: 16px 24px
Font size: 24px (subject)
Font weight: Bold
```

**OTP Box:**
```
┌──────────────────────────────────────┐
│ 🔐 OTP Detected                      │
│ ┌──────────┬──────────────────────┐  │
│ │ 123456   │  [Copy]              │  │
│ └──────────┴──────────────────────┘  │
└──────────────────────────────────────┘

Background: Yellow 50
Border: Yellow 200
Padding: 16px 24px
Icon: Yellow 600
OTP Font: Monospace, 18px, Bold
Border radius: 8px
```

**Content:**
```
┌──────────────────────────────────────┐
│                                      │
│ Your verification code is:           │
│ 123456                               │
│                                      │
│ Please use this code to verify       │
│ your account within 10 minutes.      │
│                                      │
│ Thank you!                           │
│                                      │
└──────────────────────────────────────┘

Padding: 24px
Font: Sans-serif, 16px
Line height: 1.6
Color: Gray 900
```

**Empty State:**
```
┌──────────────────────────────────────┐
│                                      │
│            📧                        │
│      No email selected               │
│   Select an email from the inbox     │
│      to view its contents            │
│                                      │
└──────────────────────────────────────┘

Centered
Icon: 96px, Gray 300
Text: Gray 500
```

---

## Responsive Design

### Desktop (≥1024px)
```
┌─────────────────────────────────────────┐
│           Header (Full Width)           │
├─────────────────────────────────────────┤
│        Email Box (Full Width)           │
├──────────────┬──────────────────────────┤
│   Inbox      │    Email Viewer          │
│  (33.33%)    │      (66.67%)            │
│              │                          │
└──────────────┴──────────────────────────┘
```

### Tablet (768px - 1023px)
```
┌─────────────────────────────────────────┐
│           Header (Full Width)           │
├─────────────────────────────────────────┤
│        Email Box (Full Width)           │
├────────────┬────────────────────────────┤
│  Inbox     │    Email Viewer            │
│  (40%)     │      (60%)                 │
│            │                            │
└────────────┴────────────────────────────┘
```

### Mobile (<768px)
```
┌─────────────────────┐
│      Header         │
├─────────────────────┤
│    Email Box        │
├─────────────────────┤
│                     │
│      Inbox          │
│    (Full Width)     │
│                     │
│  Email Viewer       │
│  (Stacked Below)    │
│                     │
└─────────────────────┘
```

---

## Typography

### Font Families
```css
body {
  font-family: Arial, Helvetica, sans-serif;
}

input[type="text"] {
  font-family: 'Courier New', monospace; /* For email display */
}

.otp-code {
  font-family: 'Courier New', monospace; /* For OTP display */
}
```

### Font Sizes
```
Header Title:     24px (1.5rem)
Email Address:    18px (1.125rem)
Inbox Subject:    14px (0.875rem)
Email Subject:    24px (1.5rem)
Email Body:       16px (1rem)
OTP Code:         18px (1.125rem)
Timestamps:       12px (0.75rem)
```

### Font Weights
```
Header:           700 (Bold)
Inbox Header:     600 (Semibold)
Email Subject:    700 (Bold)
Body Text:        400 (Regular)
Sender:           500 (Medium)
OTP:              700 (Bold)
```

---

## Animations & Transitions

### Button Hover
```css
transition: background-color 200ms ease-in-out;
```

### Copy Feedback
```
"Copy" → "Copied!" (2 seconds)
Green checkmark icon appears
Fade back to "Copy" after 2s
```

### Email Selection
```css
transition: background-color 150ms ease;
background: transparent → Blue 50
border-left: 0px → 4px Blue 600
```

### Loading Spinner
```
┌─────────────────────┐
│                     │
│        ⟳           │
│   Loading...        │
│                     │
└─────────────────────┘

Spinner: Blue 600
Size: 64px
Animation: Rotate 360° in 1s
Position: Fixed center
Backdrop: Black 30% opacity
```

---

## Icons (SVG)

All icons from Heroicons (outline style):

- **Mail:** Envelope icon
- **Copy:** Document copy icon
- **Refresh:** Arrows circular icon
- **Plus:** Plus icon
- **Lock:** Lock closed icon
- **Check:** Checkmark icon

Size: 16px (buttons), 24px (empty states), 96px (large empty states)

---

## Spacing Scale

```
xs:  4px   (gap-1)
sm:  8px   (gap-2)
md:  16px  (gap-4)
lg:  24px  (gap-6)
xl:  32px  (gap-8)
2xl: 48px  (gap-12)
```

### Component Padding
```
Email Box:     24px (py-6 px-4)
Inbox Header:  12px (py-3 px-4)
Email Item:    16px (py-4 px-4)
Viewer Header: 16px 24px (py-4 px-6)
Viewer Body:   24px (py-6 px-6)
```

---

## Shadows

```css
/* Email Box */
box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

/* Header */
box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

/* Loading Overlay */
box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

---

## Border Radius

```
Buttons:        6px  (rounded-md)
Email Input:    8px  (rounded-lg)
OTP Box:        8px  (rounded-lg)
Loading Card:   8px  (rounded-lg)
```

---

## Z-Index Layers

```
1:  Base content
10: Email Address Box (sticky)
50: Loading overlay
```

---

## States

### Button States
```
Default:  Blue 600 background
Hover:    Blue 700 background
Active:   Blue 800 background
Disabled: Gray 400 background
```

### Email Item States
```
Default:   White background
Hover:     Gray 50 background
Selected:  Blue 50 background + Blue 600 left border
```

### Copy States
```
Default:   "Copy" text, clipboard icon
Copied:    "Copied!" text, check icon, green color
Duration:  2 seconds
```

---

## Accessibility

### Color Contrast
- All text meets WCAG AA standards
- Minimum 4.5:1 contrast ratio

### Interactive Elements
- Buttons have visible focus states
- Keyboard navigation supported
- ARIA labels on icon buttons

### Responsive
- Mobile-friendly tap targets (min 44px)
- Text scales appropriately
- No horizontal scrolling

---

## Browser Support

```
✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Mobile Safari (iOS 14+)
✅ Chrome Android
```

---

## Performance

### Optimizations
- Lazy load email content
- Debounce refresh clicks
- Memoize components where possible
- Optimize re-renders with React.memo

### Loading States
- Show spinner during API calls
- Disable buttons while loading
- Smooth transitions

---

## Design Inspiration

Based on popular temp-mail services:
- Clean, minimal interface
- Focus on email address visibility
- Clear email list with timestamps
- Large, readable email preview
- Prominent OTP detection
- One-click copy actions

---

## Custom CSS Classes

```css
/* Tailwind utilities used */
.sticky          /* Email box stays at top */
.overflow-y-auto /* Scrollable areas */
.truncate        /* Ellipsis for long text */
.transition-colors /* Smooth color changes */
.font-mono       /* Monospace for email/OTP */
.prose           /* Nice HTML email rendering */
```

---

## Print Styles

Not implemented (email viewing apps don't typically print)

---

## Dark Mode Support

Basic CSS variables included for future dark mode:
```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}
```

Not fully implemented - could be added as enhancement.

---

## 🎨 Final Notes

This UI design prioritizes:
1. ✅ **Clarity** - Email address is prominent
2. ✅ **Simplicity** - Minimal, clean interface
3. ✅ **Functionality** - All actions are one-click
4. ✅ **Responsiveness** - Works on all devices
5. ✅ **Accessibility** - Keyboard and screen reader friendly

The design matches the professional look of temp-mail services while being easy to customize with Tailwind CSS.
