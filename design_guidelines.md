# AI Mock Interview App - Design Guidelines

## Design Approach
**Selected Approach:** Material Design-inspired minimal interface with Google-like aesthetics
**Justification:** Utility-focused interview application requiring clarity, focus, and reduced cognitive load during high-stress interview simulation

## Core Design Principles
1. **Minimal Distraction:** Clean interface that keeps focus on the conversation
2. **Conversational Flow:** Natural chat-like interaction pattern
3. **Immediate Clarity:** Clear affordances for voice/text input modes
4. **Professional Atmosphere:** Serious yet approachable interview environment

## Typography
- **Primary Font:** Inter or Roboto via Google Fonts
- **Headings:** font-semibold, text-2xl for app title
- **Chat Bubbles:** text-base (16px) for optimal readability
- **UI Elements:** text-sm for buttons and labels
- **System Messages:** text-sm, font-medium for typing indicator

## Layout System
**Spacing Units:** Consistent use of 4, 6, 8, 12, 16 (p-4, gap-6, mb-8, py-12, px-16)
- Chat container: max-w-3xl centered
- Chat bubbles: p-4 with mb-4 spacing between messages
- Navbar: h-16 with px-6
- Input area: Fixed bottom with p-6

## Component Library

### Navigation
- **Minimal Header:** Fixed top bar (h-16) with app name on left, "Restart Interview" button on right
- No background, subtle border-b only
- Padding: px-6

### Chat Interface
- **Container:** Full viewport height minus header/input, overflow-y-auto with smooth scroll behavior
- **AI Bubbles:** Left-aligned, light gray background (bg-gray-100), rounded-2xl, max-w-[80%]
- **User Bubbles:** Right-aligned, blue background (bg-blue-500), white text, rounded-2xl, max-w-[80%]
- **Animation:** Fade-in effect for new messages (opacity 0 to 1, duration-300)
- **Spacing:** Generous vertical spacing between messages (space-y-4)

### Start Screen
- **Centered Layout:** Vertical center of viewport
- **Welcome Message:** text-3xl font-semibold mb-4
- **Subtitle:** text-gray-600 mb-8
- **Start Button:** Large (px-8 py-4), rounded-full, blue background with shadow

### Input Controls
- **Fixed Bottom Bar:** bg-white with subtle top border, p-6
- **Text Input:** flex-1, rounded-full border, px-6 py-3, focus:ring-2 focus:ring-blue-500
- **Mic Button:** Floating circular button (w-12 h-12), positioned absolute right side, red when recording
- **Send Button:** Primary blue, rounded-full, ml-2

### Status Indicators
- **Typing Indicator:** Three animated dots, gray, centered in AI bubble shape
- **Loading State:** Simple pulse animation on interviewer avatar area
- **Recording State:** Pulsing red glow on mic button with "Recording..." text below

### Audio Controls
- **Replay Button:** Small icon button next to each AI message, subtle gray, hover:bg-gray-100

### Interview Summary
- **Full Screen Overlay:** Semi-transparent backdrop with centered card
- **Summary Card:** max-w-2xl, bg-white, rounded-3xl, p-8, shadow-2xl
- **Close/Restart Actions:** Bottom of card with clear CTAs

## Animations
**Minimal & Purposeful:**
- Message fade-in: duration-300 ease-out
- Typing indicator: Subtle dot bounce
- Recording pulse: Gentle scale animation
- Smooth scroll-to-bottom on new messages
- NO hover effects on chat bubbles
- Standard button hover states (slight opacity/scale)

## Accessibility
- Keyboard navigation support for all interactions
- Clear focus states on interactive elements (ring-2 ring-blue-500)
- Sufficient color contrast (WCAG AA minimum)
- Screen reader labels for icon-only buttons
- Voice recording permission states clearly communicated

## Images
**No hero image required** - This is a utility application focused on conversation flow, not visual marketing.

## Visual Hierarchy
1. Current conversation is primary focus
2. Input controls always accessible at bottom
3. System status (typing, recording) clearly visible but non-intrusive
4. Header minimal and out of the way