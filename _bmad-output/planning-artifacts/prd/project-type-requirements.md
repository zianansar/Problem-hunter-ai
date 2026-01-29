# Project-Type Requirements

### Platform Type: Desktop Application (Tauri)

**Technology Stack:**
- Frontend: React 19 + TypeScript
- Desktop Framework: Tauri (Rust-based)
- Styling: Tailwind CSS v4 + shadcn/ui component library
- State Management: Zustand (existing store pattern)
- Target Platforms: Windows 10+, macOS 11+, Ubuntu 20.04+

**Desktop-Specific Requirements:**

**Single-User Local Storage:**
- All generated content persists in localStorage (no cloud sync)
- API provider selection persists across sessions
- No server-side storage or multi-user capabilities required

**Multi-Monitor Workflow Support:**
- UI must support sequential copy-paste workflow across screens
- Color-coded copy buttons prevent destination errors (workflow vs. LinkedIn vs. Facebook)
- Visual confirmations must remain visible during window focus changes
- Contextual "Copied!" feedback enables safe multi-monitor workflow

**Offline Capability:**
- Not required for generation (AI APIs require internet)
- UI must handle API failures gracefully with clear error messages
- Manual switching required after failures (no automatic fallback)

**Performance Expectations:**
- Desktop-class performance (instant UI feedback, acceptable generation latency)
- Copy actions must be instant (under 100ms to clipboard)
- Generation latency acceptable (under 30s for posts, variable for workflow)

**UI/UX Requirements:**

**Dark Mode:**
- Default theme (shadcn/ui dark theme: #09090b background, #18181b panels)
- Professional aesthetic (Claude Code-inspired)
- High contrast text for readability (WCAG AA minimum 4.5:1)

**Light Mode:**
- Out of scope for MVP (future enhancement)

**Accessibility:**
- Keyboard navigation for all primary actions (generate, copy, regenerate, API switching)
- Screen reader support (Radix UI primitives)
- Focus indicators for keyboard-only users

**Professional Aesthetic:**
- Clean sans-serif typography (Inter or system fonts)
- Generous whitespace (not cramped)
- Subtle borders and separators for section definition
- No "AI-generated" or generic look

**Persistence Requirements:**
- Generated workflows stored in localStorage linked to problem/solution
- Generated posts stored in localStorage (LinkedIn + Facebook)
- Content persists across app reload/restart
- No cloud sync (local-only)

---
