---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7]
inputDocuments:
  - '_bmad-output/planning-artifacts/product-brief.md'
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/implementation_plan.md'
---

# UX Design Specification ProblemHunter AI

**Author:** Zian
**Date:** 2026-01-29

---

<!-- UX design content will be appended sequentially through collaborative workflow steps -->

## Executive Summary

### Project Vision

ProblemHunter AI is a personal productivity tool that transforms discovered business problems into ready-to-edit social media content for LinkedIn and Facebook. The "Platform Chameleon" update adds content generation to an existing problem discovery workflow, bridging the gap between finding opportunities and building brand authority through consistent posting.

**Core Philosophy:** This is a "get it done" tool, not an enjoyable creative experience. Success means minimizing time and mental energy while maintaining quality output that builds credibility.

**Target Outcome:** 8 posts per week (4 LinkedIn + 4 Facebook) with minimal friction and no blank page paralysis.

### Target Users

**Primary User: Zian (Solo User)**

- **Role:** Freelancer/consultant building personal brand
- **Goal:** Consistent content (4x/week per platform) rooted in real problems
- **Workflow Pattern:** Ad-hoc content creation sessions throughout the week, not batched
- **Mindset:** "Quick task, push it out, build brand, move on" - content creation is a necessary chore
- **Technical Context:** Desktop Tauri app, multiple monitor setup, dedicated content creation sessions
- **Editing Expectation:** Minimal tweaks (sentence-level adjustments only) - drafts should be 80%+ ready
- **Pain Point:** Dislikes creating content for both platforms equally - all of it feels like a drain

**No secondary users** - this is a personal tool, not for distribution.

### Key Design Challenges

1. **Minimize Decision Fatigue** - The user is already mentally taxed by content creation. UI must make decisions obvious and flow automatic. No "what do I click next?" confusion.

2. **Speed Over Elegance** - This is a productivity tool, not a delightful experience. Prioritize speed, efficiency, and clear actions over beautiful animations or thoughtful transitions. Fast feedback matters more than polish.

3. **Dual-Platform Parity** - User dislikes both platforms equally, so UX shouldn't favor one over the other. Both LinkedIn and Facebook posts need equal visibility and equally quick access.

### Design Opportunities

1. **One-Click Generation** - User tolerance is 6-10 clicks for the full workflow. This allows for a simple "Generate Both Posts" single action rather than separate generation per platform - reducing friction.

2. **Copy-First Design** - The critical action is getting drafts OUT of the app and onto social platforms. Copy-to-clipboard should be prominent, obvious, and effortless for both posts simultaneously if possible.

3. **Multi-Monitor Workflow Support** - With multiple monitors, user can have ProblemHunter on one screen and LinkedIn/Facebook open on another. UX should enable seamless copy-paste-edit-post workflow across screens with minimal context switching.

## Core User Experience

### Defining Experience

**The Core Loop:**
ProblemHunter AI serves as a sales material generation engine. The user browses discovered business problems, selects a solution approach, and generates two sequential outputs: (1) a complex n8n workflow JSON with trust signals for verification, then (2) professional LinkedIn and Facebook posts that position the user as an expert consultant through thought leadership.

**Primary User Actions (in order of time spent):**
1. **Browsing Problems** - Most frequent activity, exploring discovered opportunities
2. **Selecting Solutions** - Choosing the right automation approach for each problem
3. **Generating Workflow** - Create n8n JSON with complexity verification
4. **Verifying Workflow Quality** - Review trust signals (node count, connections, complexity metrics)
5. **Generating Posts** - Create LinkedIn + Facebook content after workflow verification
6. **Quality Control** - Regenerate posts if tone doesn't match personal voice
7. **Copying Content** - Sequential extraction to different destinations with safety confirmations

**Critical Success Requirement:**
Workflow generation must produce valid, complex n8n JSON that can be directly copied into n8n without modification. Trust signals (complexity metrics, node list, connection count) must be visible BEFORE copy action to enable verification without leaving the app.

**Zero-Thinking Requirement:**
Post generation must produce sales-ready content requiring only sentence-level tweaks. Posts should demonstrate automation expertise, maintain professional thought leader tone, and present insights/solutions without direct CTAs. Regenerate capability ensures voice preservation without manual rewriting.

### Platform Strategy

**Platform:** Tauri desktop application (Windows/Mac/Linux)

**Input Method:** Mouse and keyboard navigation - no special shortcuts required

**Multi-Monitor Context:**
- ProblemHunter runs on primary monitor
- n8n, LinkedIn, and Facebook typically open on secondary monitor
- Design must support sequential copy-paste workflow across screens with clear visual confirmations to prevent copy-paste errors

**Performance Expectations:**
- Workflow generation: Loading indicator acceptable (user reviews results before proceeding)
- Post generation: Separate action after workflow verification, sequential loading acceptable
- Instant feedback for copy actions critical (prevents errors)

### Effortless Interactions

**1. API Selection & Cost Transparency:**
- **API Selector Location:** Visible on first page (Search/Browse view) and accessible throughout app
- **Supported APIs:** OpenAI, Anthropic, Groq (all three require saved API keys)
- **Manual Switching:** User selects API globally; all generations use selected API until manually changed
- **Cost Display:** Show estimated cost per generation near generate buttons (e.g., "Generate Workflow (~$0.02 with Groq)")
- **API Attribution:** UI shows "Generated with [API]" as header/label for user awareness - NOT embedded in copied content
- **Unified Usage:** Same API used for workflow AND post generation
- **Error Handling:** Manual switching on failure ("Generation failed. Check API status or switch to another provider.")

**2. Sequential Generation (Two-Step Flow):**
- **Step 1:** "Generate Workflow" button creates n8n JSON with trust signals
- **Step 2:** "Generate Posts" button appears after workflow, creates both LinkedIn AND Facebook posts simultaneously
- Separates workflow verification from post creation, prevents wasted API calls if workflow fails

**3. Workflow Trust Signals (Pre-Copy Verification):**
- **Complexity Metrics:** Display before copy (e.g., "12 nodes, 4 AI operations, 3 data transformations")
- **Node List Preview:** Show workflow structure (e.g., "HTTP Request → OpenAI → Airtable → Slack")
- **Connection Count:** Display total connections (e.g., "15 connections")
- Enables quality verification without leaving ProblemHunter or testing in n8n

**4. Post Quality Control:**
- **Regenerate Buttons:** Individual regenerate for LinkedIn and Facebook posts
- Allows re-rolling if generated post doesn't match personal voice
- Maintains "zero thinking" goal while preserving voice authenticity

**5. Visual Post Presentation:**
- Posts displayed side-by-side after generation
- Equal visual weight for both platforms (no favoritism)
- Easy readability without window switching

**6. Copy Actions with Safety Features:**
- **Color-Coded Buttons:** Distinct colors for Workflow, LinkedIn, Facebook copy buttons
- **"Copied!" Confirmations:** Visual feedback that stays visible after each copy action
- **Separate Copy Actions:** No "Copy All" button - maintains sequential paste workflow
- Prevents multi-monitor copy-paste errors across different destinations

### Critical Success Moments

**1. Workflow Generation Success:**
- **Moment of success:** Valid n8n JSON is generated with visible complexity metrics showing multiple nodes
- **Trust signals:** Node count, connection count, and node list preview confirm sophistication before copy
- **Make-or-break:** Metrics must accurately reflect workflow complexity; JSON must work in n8n without modification
- **User feeling:** "This looks impressive AND I can verify it before committing - clients will trust this"

**2. Workflow Verification Confidence:**
- **Moment of success:** Reviewing trust signals and feeling confident to copy without testing in n8n first
- **Make-or-break:** Trust signals must be accurate and comprehensive enough to enable verification
- **User feeling:** "I can see this is a solid 12-node workflow with AI operations - no need to test before generating posts"

**3. Post Quality Validation:**
- **Moment of success:** Generated posts read as professional thought leadership in personal voice
- **Regenerate safety net:** If tone is off, regenerate button provides second chance without manual rewriting
- **Make-or-break:** First generation should be 80%+ ready; regenerate should improve voice match
- **User feeling:** "This sounds like me - just need to tweak one sentence and it's ready to share"

**4. Copy-to-Platform Flow:**
- **Moment of success:** Seamless sequential copy (workflow → n8n, LinkedIn → LinkedIn, Facebook → Facebook) with clear confirmations
- **Make-or-break:** Color coding and "Copied!" confirmations must prevent copy-paste errors across monitors
- **User feeling:** "Fast, clear, foolproof - I know exactly what I just copied and where it's going"

**5. API & Cost Awareness:**
- **Moment of success:** Selecting cost-effective API (Groq) and seeing low estimated cost before generation
- **Make-or-break:** Cost display must be accurate; API selection must be obvious and persistent
- **User feeling:** "I know I'm using Groq at $0.02 per workflow - keeping costs low while maintaining quality"

### Experience Principles

**1. Sales-Ready by Default**
Every generated asset (workflows and posts) must be high enough quality to represent the user's professional capabilities to potential clients. This is sales material, not casual content.

**2. Trust Before Commit**
Workflow verification happens BEFORE post generation. Trust signals (complexity metrics, node list, connection count) enable quality assessment without leaving the app or testing in external tools.

**3. Voice Preservation Over Speed**
Regenerate capability is essential. Better to allow re-rolling posts than to ship content that doesn't sound authentic. Personal brand integrity trumps workflow efficiency.

**4. Obvious Next Actions**
At every step, the user should never think "what do I do next?" Sequential generation (workflow first, then posts) creates clear progression. Prominent CTAs and logical flow guide the path forward.

**5. Copy-First Design with Safety**
The most critical actions are extracting content FROM the app and onto different platforms (n8n, LinkedIn, Facebook). Copy actions must be prominent, color-coded, and provide clear confirmation to prevent multi-monitor errors.

**6. Dual-Platform Parity**
LinkedIn and Facebook posts receive equal treatment in generation, presentation, regenerate capability, and copy actions. No platform favoritism in the UX.

**7. Speed Through Simplicity**
This is a "get it done" productivity tool. Minimize steps, eliminate decisions, prioritize efficiency. Sequential generation adds one click but prevents wasted effort - acceptable trade-off.

**8. Cost-Conscious Transparency**
API costs matter. Display estimated costs prominently. Enable easy manual API switching. Default to cost-effective options (Groq) while maintaining quality and flexibility.

## Desired Emotional Response

### Primary Emotional Goals

**Trust and Efficiency** form the emotional foundation of ProblemHunter AI.

**Trust:** Users must feel confident that generated content (workflows and posts) will represent their professional capabilities without embarrassment or failure. This is sales material - quality cannot be negotiable.

**Efficiency:** Users must feel the workflow is fast, clear, and frictionless. Since content creation is a necessary chore (not an enjoyable activity), the tool must minimize mental energy and time investment.

**Emotional Hierarchy:**
- Trust > Efficiency (Quality matters more than speed)
- Clarity > Elegance (Obvious next steps matter more than beautiful design)
- Prevention > Recovery (Avoid bad content generation rather than just handle errors gracefully)

### Emotional Journey Mapping

**Session Start (Opening ProblemHunter):**
- **Desired feeling:** "This will work like it always does" (predictable trust)
- **Design support:** Consistent UI, reliable API selection, familiar workflow

**During Generation (Waiting for API):**
- **Desired feeling:** "I trust this is generating something good" (confident waiting)
- **Design support:** Clear loading indicators, API cost transparency, reliable selected provider

**Reviewing Trust Signals (Workflow metrics displayed):**
- **Desired feeling:** "Yes, this is solid - I can verify quality without testing in n8n"
- **Design support:** Complexity metrics, node count, connection count, node list preview

**Copying Content (Sequential copy to n8n/LinkedIn/Facebook):**
- **Desired feeling:** "This is fast and foolproof - I know exactly what I copied and where it's going"
- **Design support:** Color-coded copy buttons, "Copied!" confirmations, clear visual hierarchy

**After Posting (Task complete):**
- **Desired feeling:** "Done. Brand building complete for today. I trust this will attract clients."
- **Design support:** Consistent quality that builds trust over repeated successful sessions

### Micro-Emotions

**Trust-Related Micro-Emotions:**

**Confidence vs. Confusion:**
- **Target:** Always feel confident about what's happening
- **Design support:** Clear next steps, obvious CTAs, sequential flow prevents "what now?" moments

**Trust vs. Skepticism:**
- **Target:** Generation quality predictable enough to eliminate skepticism
- **Design support:** Trust signals before copy, regenerate buttons for quality control, consistent output quality

**Calm vs. Anxiety:**
- **Target:** Workflow feels calm and predictable, never anxious about failures
- **Design support:** Manual API switching (user control), clear error messages, prevention-focused design

**Efficiency-Related Micro-Emotions:**

**Accomplishment vs. Frustration:**
- **Target:** Completing the flow feels like a quick win, not a drain
- **Design support:** Clear progression, acceptable 6-10 click tolerance, rapid execution

**Satisfaction vs. Resentment:**
- **Target:** Task completion brings quiet satisfaction, not resentment about time wasted
- **Design support:** Fast enough workflow (not resented), reliable enough quality (not frustrating)

### Design Implications

**Trust-Building UX Decisions:**

**1. Quality Confidence (Primary Emotional Need)**
- **Feeling goal:** "I can trust this is good enough to represent my brand"
- **UX implications:**
  - Trust signals (complexity metrics, node list) visible BEFORE copy action
  - Regenerate buttons for posts if tone doesn't match personal voice
  - Consistent quality standards across all generated content
  - API attribution visible so user knows what generated the content

**2. Predictable Reliability**
- **Feeling goal:** "This tool is reliable - it won't waste my time"
- **UX implications:**
  - Prevent failures through manual API switching (not automatic fallback)
  - Clear error messages: "Generation failed. Check API status or switch to another provider."
  - Cost transparency to avoid unexpected API bills
  - Sequential generation (workflow first, verify, then posts) prevents wasted API calls

**3. Past Success Reinforcement**
- **Feeling goal:** "It worked last time, it'll work this time"
- **UX implications:**
  - Consistent workflow across sessions (no surprises)
  - Predictable output quality through same API usage
  - No changes to flow or patterns between uses

**Efficiency-Building UX Decisions:**

**4. Zero Ambiguity Navigation**
- **Feeling goal:** "I never have to think about what to click next"
- **UX implications:**
  - Sequential flow creates obvious progression (Generate Workflow → verify → Generate Posts)
  - Prominent CTAs with clear action labels
  - Next action button appears automatically after previous step completes
  - No hidden features or unclear navigation paths

**5. Rapid Execution**
- **Feeling goal:** "This is fast enough that I don't resent doing it"
- **UX implications:**
  - 6-10 click tolerance met through streamlined flow
  - Acceptable loading times during generation (user reviews while waiting)
  - Parallel post generation (both platforms at once)
  - Copy actions are instant with immediate confirmation

### Emotional Design Principles

**1. Quality Over Speed**
Reliable, high-quality output matters more than faster but inconsistent results. Badly written posts or broken JSON destroy trust completely - this is the worst possible outcome. Design must prevent quality failures, not just handle them gracefully.

**2. Clarity Over Elegance**
Obvious next steps matter more than beautiful but unclear design. Unclear navigation breaks efficiency and creates decision paralysis. Every interaction must make the next action crystal clear through prominent CTAs and logical flow progression.

**3. Prevention Over Recovery**
Prevent bad content from being generated rather than handling errors gracefully. Trust signals enable verification before commitment. Regenerate buttons provide safety net before copy. Sequential generation prevents wasted API calls on failed workflows.

**4. Consistency Builds Trust**
Predictable workflows, consistent quality, and reliable performance build trust over repeated sessions. Past success reinforces future confidence. No surprises, no changes to expected patterns.

**5. Control Over Automation**
Manual API switching provides user control over reliability and cost. User initiates all generation actions explicitly. No automatic fallbacks or background processes that reduce predictability.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

**1. Claude Code - Professional Aesthetic + Dark Theme**

**Strengths:**
- Deep slate/charcoal backgrounds reduce eye strain and feel professional
- High-contrast accent colors (cyan/blue) for interactive elements stand out clearly
- Subtle borders and separators define sections without heavy visual weight
- Typography hierarchy creates clear distinction between headers, body text, code blocks
- Generous whitespace provides breathing room and prevents cramped feeling

**Relevance to ProblemHunter:**
- Desktop app context matches (Tauri like Claude Code CLI interface)
- Professional tone aligns with sales material creation goal
- Multi-monitor setup benefits from dark theme during ad-hoc sessions
- Supports "no AI-generated look" requirement from PRD

**Specific Adoptions:**
- Dark charcoal/slate background (#1a1a1a or similar)
- Cyan/blue accent for primary actions (Generate, Copy buttons)
- Subtle separators between workflow metrics, posts, and sections
- Clean sans-serif typography (Inter, Geist, or system fonts)

**2. Cursor - API Provider Switcher**

**Strengths:**
- Always visible but not intrusive (top header placement)
- Dropdown selector shows current provider with one-click switching
- Status indicator clearly shows which provider is active
- Seamless switching without page reload or disruption

**Relevance to ProblemHunter:**
- Exact same use case (OpenAI, Anthropic, Groq selection)
- Supports manual switching requirement (user control, not automatic)
- Meets "visible on first page" specification
- Cost-conscious users need clear API awareness

**Specific Pattern:**
```
Header: ProblemHunter AI          API: [Groq ▾]
Dropdown: ✓ Groq | OpenAI | Anthropic
Cost Display: [Generate Workflow] (~$0.02 with Groq)
```

**3. Raycast - Copied Fade Confirmation**

**Strengths:**
- Instant feedback appears immediately on copy action
- Non-blocking (doesn't require dismissal, fades automatically after ~2s)
- Clear visual (checkmark + "Copied!" text)
- Contextual (appears near the copy button clicked)
- Brief duration prevents UI clutter

**Relevance to ProblemHunter:**
- Multi-monitor workflow requires confirmation before window switching
- Three separate copy actions (workflow, LinkedIn, Facebook) need distinct confirmations
- Color-coded safety requirement prevents copy-paste errors
- Trust & efficiency emotional goals supported by instant confirmation

**Specific Pattern:**
```
[Copy Workflow]  ✓ Workflow Copied!  (fades in, stays 2s, fades out)
[Copy LinkedIn]  ✓ LinkedIn Copied!  (color-coded blue)
[Copy Facebook]  ✓ Facebook Copied!  (color-coded blue)
```

**4. Linear - Minimal, Color-Coded Approach**

**Strengths:**
- Keyboard + mouse hybrid works perfectly with either input method
- Clear next actions always obvious
- Minimal chrome (clean UI, no clutter)
- Color-coded labels provide instant visual recognition

**Relevance to ProblemHunter:**
- Supports "speed over elegance" principle
- Color-coded copy buttons align with safety requirement
- Minimal UI matches efficiency emotional goal
- Clear CTAs support "zero ambiguity navigation"

### Transferable UX Patterns

**Navigation Patterns:**

**Sequential View Flow (from Claude Code + Cursor):**
- Clear linear progression: Search → Results → Solutions → Workflow → Posts
- Breadcrumbs or progress indicator optional (workflow is inherently linear)
- Back button capability to return to previous step if needed
- Header persistence across all views with API selector always visible

**Interaction Patterns:**

**1. Two-Step Generation with Trust Signals (from Cursor):**
- Generate Workflow → Show metrics → Generate Posts
- Trust signals (node count, complexity, node list) displayed BEFORE allowing next action
- Clear "Next Step" CTA (Generate Posts button) appears after workflow verification
- Sequential pattern prevents wasted API calls and enables quality control

**2. Regenerate Pattern (from Cursor):**
- Small "Regenerate" button/icon near each post
- Non-destructive (doesn't lose original until user accepts new one)
- Instant feedback when regenerating
- Supports voice preservation without manual rewriting

**3. Copy Confirmation Pattern (from Raycast):**
- Immediate visual feedback on copy action
- Fades after 2 seconds automatically (non-blocking)
- Color-coded to match the copied content type (workflow/LinkedIn/Facebook)
- Contextual placement near copy button clicked

**Visual Patterns:**

**1. Dark Professional Theme (from Claude Code):**
- Deep background (#1a1a1a - #2a2a2a range)
- Cyan/blue accent for actions (#00bcd4 or similar)
- High contrast text (#ffffff for primary, #a0a0a0 for secondary)
- Subtle borders (#404040) for section separation
- Clean sans-serif typography with clear hierarchy

**2. Trust Signal Display (from Cursor + Claude Code):**
```
┌────────────────────────────────────────┐
│ ✓ Workflow Generated (Groq)           │ ← Header with API indicator
│                                        │
│ 12 nodes • 15 connections • 4 AI ops  │ ← Metrics in clean layout
│                                        │
│ HTTP Request → OpenAI → Airtable → Slack │ ← Node list preview
│                                        │
│ [Copy Workflow]  ← Blue accent button │
└────────────────────────────────────────┘
```

**3. Side-by-Side Post Layout (from Linear's split views):**
```
┌───────────────────┬───────────────────┐
│ LinkedIn (Groq)   │ Facebook (Groq)   │ ← Equal width panels
│ [post content]    │ [post content]    │
│                   │                   │
│ [Regenerate]      │ [Regenerate]      │ ← Secondary action
│ [Copy LinkedIn]   │ [Copy Facebook]   │ ← Primary action
└───────────────────┴───────────────────┘
```

**4. API Selector Integration (from Cursor):**
```
Top Header Layout:
┌─────────────────────────────────────────┐
│ ProblemHunter AI          API: [Groq ▾] │
└─────────────────────────────────────────┘

Generate Button with Cost:
[Generate Workflow] (~$0.02 with Groq)
```

### Anti-Patterns to Avoid

**1. Auto-saving without confirmation (conflicts with trust principle)**
- Never auto-copy or auto-paste content
- User must explicitly trigger all copy actions
- No "smart" automation that reduces predictability
- Manual control builds trust through consistency

**2. Hidden settings or features (conflicts with clarity principle)**
- API selector must be visible in main UI, not buried in settings
- Cost display must be prominent near generate buttons, not hidden in tooltips
- All actions must be discoverable without hunting through menus
- Transparency prevents confusion and decision paralysis

**3. Overly clever animations or transitions (conflicts with efficiency principle)**
- Skip fancy transitions between views (instant or fast transitions only)
- Prioritize instant feedback over smooth animations
- Loading states should be clear and informative, not decorative
- Speed over elegance applies to visual design

**4. Ambiguous loading states (conflicts with trust principle)**
- Never show just a spinner without context
- Always specify WHAT is being generated ("Generating workflow with Groq..." not just loading)
- Show which API is being called and estimated time if known
- Clear communication builds confidence during waiting

**5. Automatic fallbacks or background processes (conflicts with control principle)**
- Never auto-switch APIs on failure (manual switching only)
- Never auto-regenerate without explicit user action
- User must manually retry or switch providers after errors
- Predictable behavior over convenient automation

**6. Complex split-view architectures (rejected in reconciliation)**
- No Content Lab or workspace split-view layouts
- Sequential flow over parallel views
- Simplicity supports efficiency and clarity goals

**7. Decorative elements without function (conflicts with minimal design)**
- No unnecessary icons, badges, or visual flourishes
- Every UI element must serve a clear purpose
- Whitespace over decoration for breathing room

### Design Inspiration Strategy

**What to Adopt (Use as-is):**

**1. Claude Code's Professional Dark Theme**
- Deep charcoal backgrounds (#1a1a1a - #2a2a2a)
- Cyan/blue accents for interactive elements (#00bcd4 or similar)
- Clean sans-serif typography with clear hierarchy
- Generous whitespace and subtle separators
- High contrast text for readability

**2. Cursor's API Provider Switcher**
- Dropdown in top header, always visible
- Shows current selection with checkmark
- One-click switching between providers
- Persistent across all views

**3. Raycast's Copy Confirmations**
- Instant "Copied!" feedback on copy action
- Fades automatically after 2 seconds
- Non-blocking, contextual placement
- Color-coded to match content type

**4. Cursor's Sequential Generation Pattern**
- Generate → verify with trust signals → proceed to next step
- Clear CTA for next action appears after verification
- Prevents premature actions before quality check

**What to Adapt (Modify for specific needs):**

**1. Color-Coded Copy Buttons**
- Inspired by Linear's label system
- Adapted for workflow/LinkedIn/Facebook distinction
- Prevents multi-monitor copy-paste errors
- Consistent color coding across copy buttons and confirmations

**2. Trust Signals Layout**
- Inspired by Claude Code's structured output format
- Adapted to show n8n-specific workflow metrics
- Node count, connection count, complexity metrics, node list preview
- Displayed before copy action enables verification

**3. Regenerate Pattern**
- Inspired by Cursor's regenerate capability
- Simplified implementation (just a button, no complex diff view)
- Individual regenerate per post (LinkedIn and Facebook separate)
- Non-destructive until user accepts new version

**4. Cost Display Integration**
- Inspired by Raycast's API usage display
- Adapted to show estimated cost per generation action
- Displayed near generate buttons for transparency
- Updates dynamically based on selected API provider

**What to Avoid (Conflicts with goals):**

**1. Complex Split-View Architectures**
- Explicitly rejected during reconciliation
- Conflicts with simplicity and efficiency principles
- Sequential flow preferred over parallel views

**2. Automatic Behaviors**
- Conflicts with manual control principle
- No auto-switching, auto-saving, or auto-regenerating
- User must initiate all actions explicitly

**3. Hidden Costs or Metrics**
- Transparency is critical for trust
- All costs and API usage must be visible
- No surprise charges or hidden information

**4. Decorative Animations**
- Speed over elegance principle
- Instant feedback preferred over smooth transitions
- Functional clarity over visual polish

## Design System Foundation

### Design System Choice

**shadcn/ui (Tailwind-based component library)**

shadcn/ui is a collection of beautifully designed, accessible React components built with Tailwind CSS that you copy directly into your project. Unlike traditional component libraries installed via npm, shadcn/ui gives you full ownership of the component code, allowing complete customization while providing professional defaults.

**Key Characteristics:**
- Copy-paste architecture (you own the code, not a dependency)
- Built on Tailwind CSS v4 (leverages existing project setup)
- TypeScript-native components
- Radix UI primitives for accessibility and interactions
- Professional dark theme by default
- Desktop-optimized (no mobile-first bloat for Tauri app)

### Rationale for Selection

**1. Speed Without Sacrifice**
As a personal productivity tool, development speed matters. shadcn/ui provides production-ready components (buttons, dropdowns, cards, toasts) out of the box, eliminating weeks of custom component development. The copy-paste approach means setup takes ~15 minutes, not hours.

**2. Perfect Dark Mode Foundation**
The default dark theme (#09090b background, subtle borders, professional typography) matches the Claude Code aesthetic inspiration almost perfectly. Dark mode is built-in and works immediately - light mode can be added later if needed (marked as "nice to have, not MVP").

**3. Complete Customization Control**
Unlike traditional component libraries, you own the component code. Color-coded copy buttons, custom trust signal layouts, and API selector styling are trivial to implement because you can edit components directly. No fighting against library constraints.

**4. Technical Alignment**
- **React 19 + TypeScript:** Components are TypeScript-native, type-safe by default
- **Tailwind CSS v4:** Leverages existing Tailwind setup, no new styling paradigm
- **Tauri Desktop:** Desktop-optimized components, no responsive mobile patterns adding weight
- **Accessibility:** Radix UI primitives handle keyboard navigation, screen readers, focus management

**5. Pattern Implementation Support**

**From Claude Code (Professional Dark Theme):**
- Deep dark backgrounds ✓ (default theme)
- Cyan/blue accents ✓ (easy to customize via CSS variables)
- Clean typography ✓ (built-in)
- Subtle separators ✓ (card/panel components)

**From Cursor (API Selector):**
- Select/Dropdown component ✓ (accessible, keyboard-navigable)
- Status indicators ✓ (badge components)
- Header integration ✓ (flexible layout)

**From Raycast (Copy Confirmations):**
- Toast component ✓ (matches Raycast's fade-in/fade-out pattern)
- Contextual placement ✓
- Auto-dismiss after timeout ✓

**From Linear (Minimal Design):**
- Clean component defaults ✓
- Color-coding support ✓ (CSS variable system)
- Minimal chrome ✓

**6. Solo Developer Efficiency**
- Excellent documentation with copy-paste examples
- Active community for troubleshooting
- No design expertise required (professional defaults)
- Components adapt to your needs without framework lock-in

### Implementation Approach

**Phase 1: Core Setup (~15 minutes)**
1. Install shadcn/ui CLI and configure with existing Tailwind v4 setup
2. Initialize dark theme as default (light mode deferred to post-MVP)
3. Set up CSS variables for color customization

**Phase 2: Component Integration (~2-3 hours)**

**Core Components Needed:**

1. **Button** - For generate, copy, regenerate actions
   - Customize with color-coded variants (workflow/LinkedIn/Facebook)
   - Primary accent: Cyan/blue for generate actions
   - Secondary: Color-coded for platform-specific copy buttons

2. **Select/Dropdown** - For API selector
   - Dropdown in header showing current provider (Groq/OpenAI/Anthropic)
   - Checkmark indicator for active selection
   - Keyboard navigation built-in

3. **Card** - For workflow metrics and post displays
   - Trust signals container (node count, complexity metrics)
   - Side-by-side post layout
   - Subtle borders and proper spacing

4. **Toast** - For copy confirmations
   - "Copied!" feedback on copy actions
   - Auto-dismiss after 2 seconds (Raycast pattern)
   - Contextual placement near action button

5. **Badge** - For API indicators
   - "Generated with Groq" labels
   - Small, non-intrusive visual indicators

**Phase 3: Theme Customization (~1 hour)**

**Color System:**
```css
/* Customize CSS variables for brand alignment */
--primary: Cyan/blue for generate actions
--workflow: Blue for workflow-related buttons/confirmations
--linkedin: LinkedIn blue (#0077B5) for LinkedIn copy buttons
--facebook: Facebook blue (#1877F2) for Facebook copy buttons
```

**Typography:**
- Default font stack works (system fonts with good fallbacks)
- Optional: Switch to Inter or Geist if preferred (mentioned in inspiration)

**Spacing:**
- shadcn/ui defaults are generous (matches "breathing room" requirement)
- Adjust only if needed for trust signal layouts

### Customization Strategy

**What to Keep (Use shadcn/ui Defaults):**

1. **Dark Theme Foundation**
   - Background colors (#09090b, #18181b for panels)
   - Text contrast ratios (accessibility compliant)
   - Border subtlety (#27272a)
   - Focus states and keyboard navigation

2. **Component Patterns**
   - Button variants (primary, secondary, ghost)
   - Dropdown interaction patterns
   - Card/panel structure
   - Toast animation timing

3. **Accessibility Features**
   - Keyboard navigation
   - Screen reader support
   - Focus management
   - ARIA attributes

**What to Customize (Brand/UX-Specific):**

1. **Color-Coded Actions**
   - **Workflow buttons:** Blue accent
   - **LinkedIn buttons:** LinkedIn blue (#0077B5)
   - **Facebook buttons:** Facebook blue (#1877F2)
   - **Copy confirmations:** Match button colors

2. **API Selector Integration**
   - Header-persistent Select component
   - Cost display near generate buttons (custom text component)
   - API indicator badges (custom badge variants)

3. **Trust Signals Layout**
   - Custom card layout for workflow metrics
   - Node count/connection count display
   - Node list preview formatting
   - Metrics arranged before copy button

4. **Side-by-Side Post Layout**
   - Two-column grid for LinkedIn/Facebook posts
   - Equal width panels
   - Regenerate + Copy buttons per post
   - API indicator per post

**What to Build Custom (Not in shadcn/ui):**

1. **Workflow Metrics Display**
   - Use Card component as container
   - Custom layout for complexity metrics
   - Node list preview formatting

2. **Cost Display**
   - Custom text component near generate buttons
   - Updates dynamically based on selected API
   - Small, unobtrusive but visible

3. **Sequential Flow Navigation**
   - Custom breadcrumb or progress indicator (optional)
   - Back button if needed
   - View transitions (keep minimal per "speed over elegance")

**Implementation Priority:**

**MVP Phase (Core Functionality):**
1. Dark theme setup (default)
2. Button components (generate, copy, regenerate)
3. Select component (API selector)
4. Card components (metrics, posts)
5. Toast component (copy confirmations)
6. Color-coded button variants

**Post-MVP (Nice to Have):**
1. Light mode support (theme switcher)
2. Custom animations or transitions
3. Advanced accessibility enhancements
4. Additional component polish

**Design Token Strategy:**

shadcn/ui uses CSS variables for theming, making color-coded buttons straightforward:

```css
/* Custom tokens for ProblemHunter */
:root {
  --color-workflow: #00bcd4;      /* Cyan for workflow actions */
  --color-linkedin: #0077B5;       /* LinkedIn brand blue */
  --color-facebook: #1877F2;       /* Facebook brand blue */
  --cost-display-text: #a0a0a0;   /* Muted for cost info */
}
```

Apply via Tailwind classes or component-level customization.

## 2. Core User Experience

### 2.1 Defining Experience

**"One-click generation of trustworthy, human-quality sales material"**

The defining experience of ProblemHunter AI is generating verified n8n workflows and authentic-sounding social posts with a single action, where quality is so high that users trust the output on first read without second-guessing.

**Core Interaction:**
User selects a problem and solution, clicks "Generate Workflow + Posts," waits 30-60 seconds, and receives three outputs: (1) a complex n8n workflow JSON with visible trust signals, (2) a LinkedIn post that sounds authentically human, and (3) a Facebook post in conversational tone. All outputs are high enough quality to represent professional capabilities without embarrassment.

**What Makes This Special:**
Unlike using ChatGPT directly, ProblemHunter provides built-in verification (workflow trust signals) and quality assurance (human-sounding posts) in an integrated workflow. The user doesn't need to craft prompts, verify JSON separately, or manually rewrite AI-generated content. Quality is built-in, not bolted-on.

**Success Statement:**
"I click generate, verify the workflow metrics look solid, read the posts and they sound like I wrote them, copy everything, and publish with confidence."

### 2.2 User Mental Model

**Current Problem-Solving Approach:**
Currently, generating sales material (workflows + posts) requires multiple tools and significant manual effort:
1. Manually design n8n workflow or use ChatGPT to generate JSON (often broken)
2. Copy/test workflow in n8n, debug errors
3. Write LinkedIn/Facebook posts from scratch or use ChatGPT
4. Heavily edit AI-generated posts to remove "AI tells" and add personal voice
5. Result: Hours of work for content that still might sound generic

**User Expectations:**
When clicking "Generate," the user expects:
- **Workflow:** Complex enough to impress clients (10+ nodes), accurate enough to work in n8n without modification
- **Posts:** Professional thought leadership tone that sounds human-written, not AI-generated
- **Speed:** 30 seconds ideal, up to 1 minute acceptable (quality matters more than speed)
- **Trust:** Ability to verify quality before committing to use the outputs

**Mental Model Challenges:**
- **AI Skepticism:** User knows AI-generated content often sounds generic or has "tells" (overly formal, repetitive, lacks personality)
- **Quality Uncertainty:** Without verification signals, user can't trust outputs without reading/testing everything
- **Voice Preservation:** Personal brand depends on sounding authentic - generic AI content damages credibility

**Existing Solution Pain Points:**

**ChatGPT Direct Use:**
- ❌ Requires crafting detailed prompts for each output
- ❌ No built-in verification for workflow accuracy
- ❌ Posts sound AI-generated without heavy editing
- ❌ No integration - copy/paste between multiple tools
- ❌ No consistent quality - varies by prompt quality

**Manual Creation:**
- ❌ Time-consuming (hours per workflow + posts)
- ❌ Blank page paralysis for post writing
- ❌ Inconsistent posting due to effort required

**What Users Love from Research:**
- Authentic voice with real context (explains WHY, not just WHAT)
- Varied sentence structure (mix of short and long)
- Specific details showing genuine expertise
- Emotional texture and personality
- No AI "tells" (delve, intricate, moreover, etc.)

**What Users Hate:**
- Generic, impressive-sounding but empty phrases
- Overly formal or neutral tone
- Repetitive structure and predictable patterns
- Content that requires extensive rewriting

### 2.3 Success Criteria

**Core Experience Success = Quality on First Read**

The defining experience succeeds when the user can read generated outputs once, verify quality through built-in signals, and trust them enough to publish immediately with minimal (sentence-level) edits.

**Workflow Quality Success Indicators:**

1. **Trust Signals Confirm Sophistication**
   - Node count: 10+ nodes displayed
   - Complexity metrics: AI operations, data transformations visible
   - Connection count: Shows workflow is interconnected, not linear
   - Node list preview: Recognizable automation pattern (HTTP → AI → Database → Notification)

2. **JSON Accuracy (Non-Negotiable)**
   - Paste into n8n without syntax errors
   - Workflow executes without debugging
   - Node types are valid n8n components
   - Connections between nodes are logically sound

3. **User Feeling: "This is solid - clients will be impressed"**
   - Trust signals provide confidence without testing in n8n
   - Workflow appears complex and professional
   - Ready to use as sales material immediately

**Post Quality Success Indicators (Research-Backed):**

1. **Passes "Human Writing" Test**
   - ✅ No AI "tell" words (delve, intricate, underscore, commendable, moreover, furthermore)
   - ✅ Varied sentence structure (mix of short punchy and longer complex sentences)
   - ✅ Includes "why I think this" context, not just "what"
   - ✅ Points to real situations or specific expertise
   - ✅ Has emotional texture or personality quirks
   - ✅ Avoids repetitive paragraph starters ("Firstly," "Additionally," "In conclusion")

2. **Sounds Like User's Voice**
   - Natural, conversational tone (not overly formal or academic)
   - Professional thought leader positioning (expertise without arrogance)
   - Authentic insights, not generic advice
   - Platform-appropriate tone (LinkedIn professional, Facebook conversational)

3. **LinkedIn-Specific Quality Markers** (2026 Best Practices)
   - Explains "why" behind insights (not just stating facts)
   - Shows real expertise through specific details
   - Clear value within first 150 characters (before "See more")
   - Intentional formatting with line breaks
   - Precision and restraint (no fluff)

4. **Facebook-Specific Quality Markers**
   - Conversational, community-helpful tone
   - Approachable and accessible (not overly technical)
   - Genuine helpfulness, not selling
   - Warm but professional

5. **User Feeling: "This sounds like I wrote it"**
   - Minimal editing needed (sentence-level tweaks only)
   - No need to rewrite entire paragraphs
   - Confident enough to publish without second-guessing
   - Passes "would I actually say this?" test

**Speed Expectations (Secondary to Quality):**

- **Ideal:** 30 seconds for all three outputs
- **Acceptable:** Up to 1 minute if quality is excellent
- **Unacceptable:** Fast generation with poor quality requiring extensive rewriting

**Success Feedback Mechanisms:**

**During Generation:**
- Clear loading states: "Generating workflow with Groq..." "Generating LinkedIn post..." "Generating Facebook post..."
- API indicator visible (user knows which provider is generating content)
- Cost transparency (estimated cost displayed before generation)

**After Generation:**
- Trust signals immediately visible (workflow metrics before copy button)
- Posts displayed for reading/review before copy
- Regenerate buttons available if quality doesn't meet standards
- Copy confirmations prevent multi-monitor errors

**Failure Recovery:**
- Regenerate individual posts without re-generating workflow
- Clear error messages if API fails: "Generation failed. Check API status or switch to another provider."
- Manual API switching (user control over retry strategy)

### 2.4 Novel UX Patterns

**Analysis: Established Patterns with Quality-Focused Innovation**

ProblemHunter AI uses primarily **established UX patterns** that users already understand, with **novel quality verification** as the key innovation.

**Established Patterns Adopted:**

1. **Sequential Generation Flow (from Cursor, Claude Code)**
   - Generate → Review → Accept pattern is familiar from AI coding tools
   - Users understand "verify before commit" from software development context
   - Two-step flow (workflow first, then posts) leverages existing mental models

2. **Copy-to-Clipboard Workflow (from Raycast, Linear)**
   - Standard pattern for moving content between applications
   - Color-coded buttons are familiar from file management, labels
   - "Copied!" confirmation is widespread across modern apps

3. **Dropdown Selection (from all desktop apps)**
   - API selector uses standard dropdown component
   - Users understand dropdown = choose one option from list
   - No learning curve for switching providers

4. **Regenerate Pattern (from ChatGPT, Midjourney)**
   - Users familiar with "try again" for AI generation
   - Non-destructive regeneration is established (keeps original until accept new)
   - Per-output regeneration (not all-or-nothing) is intuitive

**Novel Innovation: Integrated Quality Verification**

**What's Different:**
ProblemHunter combines workflow complexity verification with human-writing quality signals in a unified interface. This is novel because:

1. **Trust Signals Before Commitment**
   - Most AI tools show outputs without quality indicators
   - Users must manually verify quality (test in external tools, read carefully)
   - ProblemHunter shows metrics BEFORE copy action (prevents "paste and hope")

2. **Dual Quality Dimensions**
   - **Technical Quality:** Workflow complexity metrics (node count, connections)
   - **Linguistic Quality:** Human-writing markers (implicitly through regenerate capability)
   - Most tools focus on one dimension or neither

3. **Quality-First Generation Strategy**
   - Accepts longer generation times (up to 1 minute) for better outputs
   - Prioritizes accuracy over speed (counter to most AI tools' "instant" focus)
   - Regenerate as core feature, not edge case

**Teaching Strategy for Novel Elements:**

**Trust Signals (Workflow Metrics):**
- **Familiar Metaphor:** Like "preview" before publishing
- **Visual Placement:** Metrics displayed prominently before copy button
- **Clear Labels:** "12 nodes • 15 connections • 4 AI operations" (self-explanatory)
- **Progressive Disclosure:** Node list preview expands on click/hover (optional detail)

**Quality Verification Workflow:**
- **No Explicit Teaching Needed:** Review → Copy is intuitive
- **Regenerate Affordance:** Button labeled "Regenerate" (familiar from AI tools)
- **Contextual Placement:** Regenerate near each post (clear scope of action)

**API Selection:**
- **Familiar Pattern:** Dropdown in header (common placement)
- **Status Indicator:** Shows current selection with checkmark
- **Cost Transparency:** Estimated cost near generate buttons (familiar from e-commerce)

**Our Unique Twist on Established Patterns:**

**Standard Pattern: AI Generate → User Accepts/Rejects**
**ProblemHunter Twist:** AI Generate → Show Quality Signals → User Verifies → User Accepts with Confidence

**Standard Pattern: Copy to Clipboard**
**ProblemHunter Twist:** Color-Coded Copy with Contextual Confirmation (prevents multi-monitor errors)

**Standard Pattern: Regenerate**
**ProblemHunter Twist:** Per-Output Regenerate (workflow separate from posts, posts separate from each other)

**Standard Pattern: API Selection**
**ProblemHunter Twist:** Cost-Aware Selection (shows estimated cost per generation)

### 2.5 Experience Mechanics

**Step-by-Step Flow for "Generate Trustworthy Sales Material"**

**1. Initiation: Starting the Generation**

**Trigger:**
- User has selected a problem from search results
- User has selected a solution approach for that problem
- User is ready to generate sales material (workflow + posts)

**Action:**
- User clicks "Generate Workflow + Posts" button
- Button shows estimated cost: "Generate Workflow + Posts (~$0.06 with Groq)"
- Single click initiates both workflow and post generation

**Visual Feedback:**
- Button state changes to loading (disabled, shows spinner or progress)
- Loading message appears: "Generating workflow with Groq..."
- API indicator in header shows active provider (e.g., "Groq" highlighted)

**User Mental State:**
- Expecting 30-60 second wait
- Trusting that quality will be high (not anxious about speed)
- Ready to verify outputs when complete

**2. Interaction: Sequential Generation Process**

**Phase A: Workflow Generation (First ~15-30 seconds)**

**System Behavior:**
- Calls selected API (Groq/OpenAI/Anthropic) with workflow generation prompt
- Prompt engineered to produce complex, valid n8n JSON
- Targets 10-15 nodes with AI operations and data transformations

**User Feedback:**
- Loading state shows: "Generating workflow with Groq..."
- Progress indication (optional): Percentage or step indicator
- User can see other UI elements but cannot trigger new generation

**Error Handling:**
- If API fails: Clear message "Generation failed. Check API status or switch to another provider."
- No automatic retry - user manually switches API or retries
- Partial results (if any) are discarded

**Phase B: Post Generation (Next ~15-30 seconds after workflow complete)**

**System Behavior:**
- After workflow succeeds, generates LinkedIn and Facebook posts
- Uses same API as workflow (consistency)
- Prompts engineered to avoid AI "tells" and produce human-sounding content
- Generates both posts in parallel or sequentially

**User Feedback:**
- Loading state updates: "Workflow complete. Generating posts..."
- Or separate indicators: "Generating LinkedIn post..." "Generating Facebook post..."
- Workflow metrics begin to appear (preparing display)

**3. Feedback: Quality Verification Phase**

**Workflow Trust Signals Display:**

**Visual Layout:**
```
┌────────────────────────────────────────┐
│ ✓ Workflow Generated (Groq)           │ ← Status header with API badge
│                                        │
│ 12 nodes • 15 connections • 4 AI ops  │ ← Complexity metrics
│                                        │
│ HTTP Request → OpenAI → Airtable      │ ← Node list preview
│ → Slack → Email                        │   (truncated with expand option)
│                                        │
│ [Copy Workflow]  ← Copied!            │ ← Primary action with confirmation
└────────────────────────────────────────┘
```

**User Actions:**
- **Read metrics:** Verify node count, complexity, connections
- **Scan node list:** Recognize familiar automation pattern
- **Decision:** Does this look solid enough to use?
  - Yes → Copy workflow
  - No → Switch API and regenerate (rare - trust in quality)

**User Mental State:**
- **Confidence Check:** "Is this complex enough to impress clients?"
- **Trust Building:** Metrics confirm quality without testing in n8n
- **Ready to Proceed:** If signals look good, move to posts

**Post Quality Review:**

**Visual Layout (Side-by-Side):**
```
┌──────────────────────┬──────────────────────┐
│ LinkedIn (Groq)      │ Facebook (Groq)      │ ← Platform + API indicator
│                      │                      │
│ [Post content        │ [Post content        │
│  displayed for       │  displayed for       │
│  reading - full      │  reading - full      │
│  text visible]       │  text visible]       │
│                      │                      │
│ [Regenerate]         │ [Regenerate]         │ ← Secondary action
│ [Copy LinkedIn]      │ [Copy Facebook]      │ ← Primary action
│   ← Copied!          │   ← Copied!          │ ← Confirmation
└──────────────────────┴──────────────────────┘
```

**User Actions (Per Post):**
- **Read post:** Full read-through for quality check
- **Quality Assessment:**
  - Does this sound like I wrote it? (voice check)
  - Any AI "tells"? (delve, moreover, overly formal)
  - Varied sentence structure? (burstiness check)
  - Includes real context/expertise? (authenticity check)
- **Decision:**
  - Good enough → Copy post
  - Needs improvement → Click "Regenerate"

**Regenerate Flow (If Needed):**
- Click "Regenerate" (LinkedIn or Facebook individually)
- Loading indicator: "Regenerating LinkedIn post with Groq..."
- New post replaces previous in ~10-15 seconds
- Re-read and assess again
- Acceptable to regenerate 2-3 times until quality is right

**User Mental State:**
- **Quality Gatekeeper:** "I won't publish until it sounds right"
- **Voice Protection:** Personal brand depends on authenticity
- **Patience Acceptable:** Quality > speed (will wait for good output)

**4. Completion: Copy and Publish Workflow**

**Sequential Copy Actions:**

**Step 1: Copy Workflow**
- User clicks "Copy Workflow" button (blue/cyan color)
- System copies n8n JSON to clipboard
- Visual confirmation: "✓ Workflow Copied!" (fades after 2 seconds, color-matched)
- User switches to n8n (other monitor), pastes workflow

**Step 2: Copy LinkedIn Post**
- User clicks "Copy LinkedIn" button (LinkedIn blue #0077B5)
- System copies LinkedIn post text to clipboard (plain text, no formatting)
- Visual confirmation: "✓ LinkedIn Copied!" (LinkedIn blue, fades after 2s)
- User switches to LinkedIn (other monitor), pastes into composer

**Step 3: Copy Facebook Post**
- User clicks "Copy Facebook" button (Facebook blue #1877F2)
- System copies Facebook post text to clipboard
- Visual confirmation: "✓ Facebook Copied!" (Facebook blue, fades after 2s)
- User switches to Facebook, pastes into composer

**Post-Copy State:**
- All content successfully extracted from ProblemHunter
- User can now edit posts in native platforms (light tweaks)
- ProblemHunter can be closed or used for next problem

**Success Outcome:**
- **Workflow:** Pasted into n8n, works without debugging
- **Posts:** Published on LinkedIn and Facebook with minimal edits
- **Time Investment:** 1-2 minutes in ProblemHunter + light edits in platforms
- **User Feeling:** "That was efficient and trustworthy - content I'm proud to publish"

**What's Next:**
- User marks problem as solved (prevents re-showing)
- Closes ProblemHunter or selects next problem
- Returns 3-4 more times per week for consistent content creation

**Completion Criteria:**
- ✅ Workflow verified through trust signals and working in n8n
- ✅ Posts sound human and match personal voice
- ✅ All content copied to destination platforms
- ✅ User feels confident in quality (no second-guessing)
- ✅ Brand-building content created without blank page paralysis
