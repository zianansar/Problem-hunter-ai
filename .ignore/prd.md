---
stepsCompleted:
  - step-01-init
  - step-e-01-discovery
  - step-e-02-review
  - step-e-03-edit
inputDocuments:
  - '_bmad-output/planning-artifacts/product-brief.md'
  - '_bmad-output/planning-artifacts/implementation_plan.md'
  - '_bmad-output/brainstorming-session-2026-01-27.md'
  - '_bmad-output/planning-artifacts/ux-design-specification.md'
workflowType: 'prd'
format: 'bmad-standard'
version: '2.0'
last_updated: '2026-01-29'
---

# Product Requirements Document - ProblemHunter AI

**Author:** Zian
**Date:** 2026-01-29
**Version:** 2.0 (BMAD Standard)

> [!IMPORTANT]
> This PRD defines the "Platform Chameleon" update, transforming ProblemHunter from a problem discovery tool into an end-to-end sales material generation engine: n8n workflow JSON + LinkedIn/Facebook social posts.

## Executive Summary

ProblemHunter AI is a desktop productivity tool that transforms discovered business problems into ready-to-use sales materials: valid n8n automation workflows and platform-optimized social media posts. The Platform Chameleon update adds sequential content generation (workflow first, then posts) to the existing problem discovery workflow, bridging the gap between finding automation opportunities and building brand authority through consistent, problem-rooted content.

**Core Value Proposition:** One discovered problem generates three sales assets - (1) complex n8n workflow JSON with trust signals for client demos, (2) professional LinkedIn thought leadership post, (3) conversational Facebook community helper post - all ready to copy with minimal editing.

### Target Users

**Primary User:** Zian (solo user, personal tool)
- **Role:** Freelancer/consultant building personal brand through automation expertise
- **Goal:** Consistent content output (8 posts/week: 4 LinkedIn + 4 Facebook) with minimal time investment
- **Workflow Pattern:** Ad-hoc content creation sessions throughout the week, 4 problems → 12 assets per week
- **Technical Context:** Desktop Tauri app, multi-monitor setup, dedicated content creation sessions
- **Success Requirement:** Generated assets must be sales-ready (80%+ complete) with only sentence-level edits needed

**Secondary Users:** None. Personal productivity tool, not for distribution.

### Core Differentiators

1. **Problem-First Content:** Posts rooted in real business pain points discovered from public forums, not generic advice
2. **Genuine Platform Adaptation:** LinkedIn (professional thought leader) ≠ Facebook (casual community helper) - distinct tones, not reformatting
3. **Integrated Workflow + Content Generation:** n8n workflow demos AND social posts together, not separate tools
4. **Edit-Ready Output:** Respects personal voice - drafts reduce blank-page paralysis without replacing authenticity
5. **Trust Before Commit:** Workflow trust signals (node count, complexity metrics) enable quality verification before copy action
6. **Sequential Two-Step Flow:** Generate workflow (Step 1) → verify quality → generate posts (Step 2) prevents wasted API calls

### Traceability Forward

- **Success Criteria:** Links to measurable weekly output goals (8 posts, 4 workflows), minimal friction workflow
- **User Journeys:** Links to critical path (Weekly Content Creation) and supporting flows (API Management, Quality Recovery)
- **Functional Requirements:** Links to workflow generation (FR-WF-001), post generation (FR-POST-001), trust signals (FR-WF-002), copy actions (FR-COPY-001)

---

## Success Criteria

### Personal Success Goals

**Primary Metric:** Consistent brand-building content with minimal mental energy and time investment.

**Core Success Statement:**
> "I pick a problem, generate a workflow and verify it via trust signals, generate 2 posts, make quick edits, and copy all 3 assets. Repeat 4 times per week."

### SMART Success Metrics

| Metric                             | Target                                                              | Measurement Method                                              |
| ---------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| **Posts Generated per Week**       | 8 total (4 LinkedIn + 4 Facebook)                                   | Count of copy actions per week                                  |
| **Workflows Generated per Week**   | 4 n8n JSON workflows                                                | Count of workflow copy actions per week                         |
| **Generation Workflow Efficiency** | 1 problem → 1 workflow → 2 posts in under 10 clicks                 | Click count measurement during user testing                     |
| **Editing Effort per Post**        | Sentence-level tweaks only (not full rewrites)                      | Qualitative assessment: 80%+ content ready as-is                |
| **Mental Energy Required**         | Low - no blank page paralysis                                       | Qualitative feedback: "get it done" task completion feeling     |
| **Content Quality (Workflows)**    | Valid n8n JSON imports without errors in 95% of attempts            | Import success rate over 20 workflow tests                      |
| **Content Quality (Posts)**        | Sales-ready, builds credibility with personal voice                 | User confidence assessment: "represents my expertise"           |
| **Workflow Trust Verification**    | Pre-copy quality check via trust signals prevents bad workflow copy | Trust signal usage rate: 100% of workflows reviewed before copy |

### Success Criteria Traceability

- **Links to Executive Summary:** Achieves core value proposition (problem → 3 sales assets)
- **Links to User Journeys:** Weekly Content Creation journey completes successfully 4x/week
- **Links to Functional Requirements:** FR-WF-001 (workflow generation), FR-POST-001 (post generation), FR-WF-002 (trust signals), FR-COPY-001 (copy actions)

---

## Product Scope

### MVP Phase (Platform Chameleon Update)

**Delivery Goal:** Add n8n workflow generation + LinkedIn/Facebook post generation to existing problem discovery tool.

**Core Capabilities:**

**Workflow Generation:**
- n8n workflow JSON generation from problem + solution context
- Workflow trust signals display (node count, connection count, complexity metrics, node list preview)
- Copy-to-clipboard for workflow JSON with visual confirmation

**Post Generation:**
- Sequential post generation (occurs after workflow verification)
- Simultaneous LinkedIn + Facebook post creation (both platforms at once)
- Platform-specific tone adaptation (professional vs. conversational)
- Individual regenerate buttons per platform for voice preservation
- Copy-to-clipboard per post with color-coded buttons and confirmations

**API Management:**
- Multi-API provider support (Groq, OpenAI, Anthropic)
- Manual switching between providers (no automatic fallback)
- Cost transparency (estimated cost display before generation)
- Persistent API selection across sessions

**UI/UX Enhancements:**
- Dark theme (shadcn/ui) with professional aesthetic
- Clean typography and generous whitespace
- Color-coded copy buttons (workflow/LinkedIn/Facebook)
- Sequential flow navigation (extends existing view pattern)
- Multi-monitor workflow support

### Growth Phase

Not applicable (personal tool, no market expansion planned).

### Vision Phase (Deferred Features)

**Explicitly out of scope for MVP:**
- Instagram/X/Twitter post generation (reduced from brainstorming vision to 2 platforms)
- Auto-posting to social platforms (manual copy-paste-edit workflow preferred)
- Image/graphic generation for posts (text-only content sufficient)
- Post scheduling (ad-hoc sessions 4x/week, not batched)
- Analytics/performance tracking (personal use, no metrics needed)
- Split-view "Content Lab" architecture (complex UI rejected during reconciliation)
- Batch generation of all 8 posts at once (one problem at a time workflow)
- Real-time content updates as solution changes (static generation preferred)

---

## User Journeys

### Primary User Profile

**Name:** Zian
**Role:** Freelancer/consultant building personal brand through automation expertise
**Goal:** 8 posts/week (4 LinkedIn + 4 Facebook) + 4 n8n workflow demos rooted in real problems
**Context:** Desktop Tauri app, multi-monitor setup (ProblemHunter on primary, n8n/LinkedIn/Facebook on secondary)
**Workflow Pattern:** Ad-hoc content creation sessions throughout week, not batched
**Mindset:** Content creation is necessary chore (not enjoyable) - minimize time and mental energy

### Journey 1: Weekly Content Creation (Critical Path)

**Goal:** Generate 4 workflows + 8 social posts per week from discovered problems

**Frequency:** 4 sessions per week (1 problem per session)

**Steps:**

**1. Problem Selection**
- Open ProblemHunter AI
- Browse discovered problems from existing discovery flow
- Select 1 problem with automation potential (e.g., "Manual invoice processing in Slack")
- Review suggested solution approach (e.g., "Slack webhook → AI extraction → Airtable")

**2. API Provider Selection**
- Check current API provider in header (e.g., "API: Groq ▾")
- Switch if needed for cost optimization (Groq < OpenAI < Anthropic)
- Review estimated cost on generate button (e.g., "Generate Workflow (~$0.02 with Groq)")

**3. Workflow Generation (Step 1 - Primary Output)**
- Click "Generate Workflow" button
- Wait for n8n JSON generation (loading indicator: "Generating workflow with Groq...")
- Review generated workflow with **trust signals displayed:**
  - Node count (e.g., "12 nodes")
  - Connection count (e.g., "15 connections")
  - Complexity metrics (e.g., "4 AI operations, 3 data transformations")
  - Node list preview (e.g., "HTTP Request → OpenAI → Airtable → Slack")
- **Assessment:** Verify workflow complexity before proceeding
  - **If trust signals indicate low quality (e.g., only 3 nodes):** Regenerate or select different problem
  - **If trust signals indicate good quality:** Proceed to post generation

**4. Post Generation (Step 2 - After Workflow Verification)**
- Click "Generate Posts" button (enabled only after workflow generation)
- Wait for both LinkedIn AND Facebook posts to generate simultaneously (under 30 seconds)
- Review generated posts side-by-side:
  - **LinkedIn post:** Professional tone, structured format, ROI focus, "lesson learned" framing
  - **Facebook post:** Conversational tone, approachable language, community-focused messaging
- **Quality Check:**
  - Posts sound authentic to personal voice? → Proceed
  - Tone feels off or generic? → Click "Regenerate" for specific platform
  - Repeat regenerate until posts are 80%+ ready (sentence-level edits only)

**5. Content Export (Multi-Monitor Sequential Workflow)**
- **Workflow Copy:**
  - Click "Copy Workflow" button (blue accent color)
  - Visual confirmation: "Workflow Copied!" (fades after 2s)
  - Switch to n8n on secondary monitor
  - Paste JSON into n8n (validates without modification)
  
- **LinkedIn Copy:**
  - Return to ProblemHunter
  - Click "Copy LinkedIn" button (LinkedIn blue #0077B5)
  - Visual confirmation: "LinkedIn Copied!" (fades after 2s)
  - Switch to LinkedIn on secondary monitor
  - Paste and make sentence-level tweaks (1-2 minutes)
  - Publish LinkedIn post
  
- **Facebook Copy:**
  - Return to ProblemHunter
  - Click "Copy Facebook" button (Facebook blue #1877F2)
  - Visual confirmation: "Facebook Copied!" (fades after 2s)
  - Switch to Facebook on secondary monitor
  - Paste and make sentence-level tweaks (1-2 minutes)
  - Publish Facebook post

**6. Session Completion**
- Close ProblemHunter or select next problem
- Generated content persists in localStorage for future reference
- **Repeat 4x/week for weekly goal:** 4 workflows + 8 posts total

**Success Criteria Met:**
- ✅ 1 workflow + 2 posts generated per session (3 sales assets)
- ✅ 6-10 click workflow (within user tolerance)
- ✅ Trust signals prevent bad workflow copy (quality verification before commit)
- ✅ Regenerate prevents voice mismatch (preserve personal brand authenticity)
- ✅ Color-coded copy buttons prevent multi-monitor errors (safe sequential export)
- ✅ Sequential flow prevents wasted API calls (verify workflow before generating posts)

---

### Journey 2: API Provider Management

**Goal:** Switch between AI providers based on cost optimization or availability

**Trigger:** Cost concerns or API failure/unavailability

**Steps:**
1. Open ProblemHunter AI
2. Check current API provider in header (e.g., "API: Groq ▾")
3. Click dropdown to view options:
   - ✓ Groq (selected)
   - OpenAI
   - Anthropic
4. Select different provider if needed (e.g., switch to OpenAI for higher quality)
5. Review cost change on generate buttons:
   - "Generate Workflow (~$0.02 with Groq)" → "Generate Workflow (~$0.15 with OpenAI)"
6. Proceed with generation using selected provider
7. Selection persists across app sessions

**Manual Control Principle:** System never auto-switches providers on failure - user must manually switch.

---

### Journey 3: Quality Recovery (Regenerate Flow)

**Goal:** Fix generated posts that don't match personal voice

**Trigger:** Post tone feels off, too generic, or doesn't sound like user's authentic voice

**Steps:**
1. Review generated LinkedIn or Facebook post after generation
2. Identify tone mismatch:
   - Too formal/stiff (LinkedIn) or too casual (Facebook)
   - Sounds generic/AI-generated instead of personal
   - Off-brand messaging or phrasing
3. Click "Regenerate" button for specific platform (LinkedIn or Facebook)
4. Wait for new version (under 15 seconds)
5. Review new version - compare to original
6. Accept if improved, or regenerate again (can repeat multiple times)
7. Proceed to copy once satisfied (80%+ ready)

**Success Requirement:** Zero manual rewriting - regenerate until draft is acceptable, not "fix it yourself."

**Traceability:** Links to Success Criteria (editing effort = sentence-level tweaks only), FR-POST-003 (regenerate capability)

---

## Project-Type Requirements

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

## Functional Requirements

### FR-WF-001: n8n Workflow Generation

**Priority:** CRITICAL
**Category:** Workflow Generation

**User Story:** As a user, I can generate a valid, complex n8n workflow JSON from a selected problem and solution so that I have sales-ready automation demos for potential clients.

**Acceptance Criteria:**
- System generates valid n8n JSON format workflow from problem + solution context
- Generated workflow imports into n8n without modification or errors
- Workflow complexity includes minimum 8 nodes for client credibility
- Workflow includes AI operations where appropriate (LLM calls, data transformations)
- Generated JSON is copy-to-clipboard ready
- Generation completes within acceptable time (variable, but with loading indicator)

**Test Method:** Generate 20 workflows, attempt import into n8n, measure success rate (target: 95%+)

**Traceability:** Links to Success Criteria (4 workflows/week), User Journey 1 (Workflow Generation step)

---

### FR-WF-002: Workflow Trust Signals Display

**Priority:** CRITICAL
**Category:** Quality Verification

**User Story:** As a user, I can verify workflow quality through visible complexity metrics before copying so that I avoid sharing low-quality workflows with clients.

**Acceptance Criteria:**
- System displays node count after workflow generation (e.g., "12 nodes")
- System displays connection count (e.g., "15 connections")
- System displays complexity breakdown (e.g., "4 AI operations, 3 data transformations")
- System displays node list preview (e.g., "HTTP Request → OpenAI → Airtable → Slack")
- All metrics visible BEFORE copy action is available
- Trust signals accurately reflect generated workflow structure

**Test Method:** Generate 10 workflows, manually verify trust signal accuracy against actual JSON structure

**Traceability:** Links to Success Criteria (trust verification 100%), User Journey 1 (Verify Trust Signals), Core Differentiator (Trust Before Commit)

---

### FR-POST-001: Sequential Post Generation

**Priority:** CRITICAL
**Category:** Content Generation

**User Story:** As a user, I can generate LinkedIn and Facebook posts simultaneously after workflow verification so that I create complete sales materials (workflow + posts) efficiently.

**Acceptance Criteria:**
- "Generate Posts" action is available only after workflow generation completes
- System generates both LinkedIn AND Facebook posts in a single action (not separate generations)
- Posts ready within acceptable time (under 30 seconds for both)
- Posts display side-by-side with equal visual weight
- Generated posts are distinct (different platform tones), not just reformatted

**Test Method:** Generate 10 post pairs, verify both appear within 30s, confirm tone differences

**Traceability:** Links to Success Criteria (8 posts/week), User Journey 1 (Post Generation step)

---

### FR-POST-002: Platform-Specific Content Tone

**Priority:** CRITICAL
**Category:** Content Quality

**User Story:** As a user, I receive LinkedIn posts in professional thought leader tone and Facebook posts in conversational community helper tone so that content matches each platform's audience expectations.

**Acceptance Criteria:**
- LinkedIn posts use professional language, structured format, ROI focus, "lesson learned" framing
- Facebook posts use conversational tone, approachable language, community-focused messaging
- Posts are NOT identical or simple reformattings - genuine tone adaptation required
- Both posts maintain personal voice authenticity (not generic AI tone)
- Posts are 80%+ ready with only sentence-level edits needed

**Test Method:** User assessment over 10 post pairs: tone appropriateness, voice authenticity, edit effort

**Traceability:** Links to Success Criteria (editing effort = sentence-level), User Journey 1 (Quality Check), Core Differentiator (Genuine Platform Adaptation)

---

### FR-POST-003: Post Regenerate Capability

**Priority:** HIGH
**Category:** Quality Control

**User Story:** As a user, I can regenerate individual posts (LinkedIn or Facebook) if the tone doesn't match my personal voice so that I avoid manual rewriting and maintain brand authenticity.

**Acceptance Criteria:**
- System provides individual "Regenerate" button for LinkedIn post
- System provides individual "Regenerate" button for Facebook post
- Regenerate generates new version without losing original until user proceeds
- Regenerate completes within acceptable time (under 15 seconds)
- User can regenerate multiple times until satisfied
- Regenerate uses same problem/solution context as original generation

**Test Method:** Test regenerate on 5 posts, verify new versions differ from originals, measure latency

**Traceability:** Links to Success Criteria (zero manual rewriting), User Journey 3 (Quality Recovery), Core Differentiator (Edit-Ready Output)

---

### FR-API-001: Multi-API Provider Support

**Priority:** HIGH
**Category:** API Management

**User Story:** As a user, I can manually switch between AI providers (Groq, OpenAI, Anthropic) so that I control cost and maintain reliability when a provider is unavailable.

**Acceptance Criteria:**
- System supports 3 AI providers: Groq, OpenAI, Anthropic
- API selector visible in header on all views (not buried in settings)
- User can manually switch providers at any time
- Selected provider applies to both workflow AND post generation
- System does NOT auto-switch providers on failure (manual control only)
- System displays current provider clearly (e.g., "API: Groq ▾")
- Selection persists across app sessions

**Test Method:** Switch between providers, verify persistence, confirm manual-only switching

**Traceability:** Links to User Journey 2 (API Provider Management), Core Differentiator (control over automation)

---

### FR-API-002: Cost Transparency Display

**Priority:** MEDIUM
**Category:** User Awareness

**User Story:** As a user, I can view estimated generation cost before taking action so that I make informed decisions about API usage and control expenses.

**Acceptance Criteria:**
- System displays estimated cost near "Generate Workflow" button (e.g., "~$0.02 with Groq")
- System displays estimated cost near "Generate Posts" button
- Cost estimates update dynamically when API provider is changed
- Cost display is visible and legible (not hidden in tooltips)
- Costs are reasonably accurate based on typical prompt sizes

**Test Method:** Switch providers, verify cost display updates, compare estimates to actual API charges

**Traceability:** Links to User Journey 2 (cost review), Success Criteria (cost-conscious workflow)

---

### FR-COPY-001: Copy-to-Clipboard with Visual Confirmation

**Priority:** CRITICAL
**Category:** Content Export

**User Story:** As a user, I can copy workflow JSON, LinkedIn post, and Facebook post individually with clear visual confirmations so that I avoid copy-paste errors in multi-monitor workflow.

**Acceptance Criteria:**
- System provides color-coded "Copy Workflow" button (blue accent)
- System provides color-coded "Copy LinkedIn" button (LinkedIn blue #0077B5)
- System provides color-coded "Copy Facebook" button (Facebook blue #1877F2)
- System displays "Copied!" confirmation immediately on copy action (under 100ms)
- Confirmation fades automatically after 2 seconds (non-blocking)
- Confirmation is contextual (appears near the button clicked)
- Each copy action is separate (no "Copy All" button)
- Copy actions work reliably across Windows, macOS, Linux

**Test Method:** Test copy actions on all 3 platforms, verify confirmations appear, measure latency

**Traceability:** Links to Success Criteria (safe export workflow), User Journey 1 (Content Export), Core Differentiator (multi-monitor workflow support)

---

### FR-DATA-001: Content Persistence

**Priority:** MEDIUM
**Category:** Data Management

**User Story:** As a user, generated workflows and posts persist across app sessions so that I can review or re-copy content without regenerating.

**Acceptance Criteria:**
- System saves generated workflow JSON to localStorage linked to problem/solution
- System saves generated LinkedIn post to localStorage
- System saves generated Facebook post to localStorage
- Content persists across app reload/restart
- Content remains available until user explicitly regenerates
- Content does NOT sync to cloud (local-only storage)

**Test Method:** Generate content, restart app, verify content still available

**Traceability:** Links to Product Scope (persistence requirement), Project-Type Requirements (local storage)

---

### FR-UI-001: UI Visual Polish

**Priority:** MEDIUM
**Category:** User Experience

**User Story:** As a user, I experience a professional, polished interface that builds trust and reduces eye strain during content creation sessions.

**Acceptance Criteria:**
- System uses dark theme by default (shadcn/ui dark theme: #09090b background)
- System uses clean sans-serif typography (Inter or system fonts)
- System provides generous whitespace and breathing room (not cramped)
- System uses subtle borders and separators for section definition
- System uses high-contrast text for readability (WCAG AA minimum 4.5:1)
- System maintains professional aesthetic (not generic or AI-generated look)
- Light mode is out of scope for MVP

**Test Method:** Visual review, WCAG contrast checker, user acceptance

**Traceability:** Links to Product Scope (UI/UX enhancements), Project-Type Requirements (professional aesthetic)

---

## Non-Functional Requirements

### NFR-QUAL-001: Workflow Generation Quality

**Category:** Quality/Reliability

**Requirement:** System shall generate valid n8n workflow JSON that imports without errors in 95% of generation attempts as measured by user testing over 20 workflow generations.

**Rationale:** Workflow quality is the foundation of trust. Invalid JSON destroys credibility with potential clients.

**Test Method:** Generate 20 workflows, attempt import into n8n, measure success rate.

**Traceability:** Links to Success Criteria (content quality), FR-WF-001 (workflow generation)

---

### NFR-PERF-001: Post Generation Speed

**Category:** Performance

**Requirement:** System shall generate both LinkedIn and Facebook posts within 30 seconds for 90th percentile as measured during typical API conditions.

**Rationale:** Slow generation creates resentment for an already disliked task. Speed supports "get it done" mindset.

**Test Method:** Measure 20 post generations, calculate 90th percentile latency.

**Traceability:** Links to Success Criteria (minimal friction), FR-POST-001 (post generation)

---

### NFR-PERF-002: Copy Action Responsiveness

**Category:** Performance

**Requirement:** System shall display "Copied!" confirmation within 100ms of copy button click as measured by browser performance tools.

**Rationale:** Instant feedback prevents multi-monitor copy-paste errors. Perceived reliability builds trust.

**Test Method:** Measure copy action latency using browser dev tools performance tab.

**Traceability:** Links to Success Criteria (safe export), FR-COPY-001 (copy actions)

---

### NFR-REL-001: API Failure Graceful Degradation

**Category:** Reliability

**Requirement:** System shall display clear error message with manual recovery options within 5 seconds of API failure detection.

**Rationale:** Manual control over API switching is a core principle. No automatic fallbacks - user must decide next action.

**Test Method:** Simulate API failures (network disconnect, invalid API key), verify error message clarity and manual switching options.

**Traceability:** Links to FR-API-001 (manual API switching), Core Differentiator (control over automation)

---

### NFR-USE-001: Multi-Monitor Workflow Support

**Category:** Usability

**Requirement:** System shall provide color-coded copy buttons and contextual confirmations that remain visible across window focus changes to support multi-monitor copy-paste workflow.

**Rationale:** Users work across 2+ monitors. Color coding and confirmations prevent errors when switching between ProblemHunter and n8n/LinkedIn/Facebook.

**Test Method:** Manual testing with 2-monitor setup, verify confirmations remain visible during window switching.

**Traceability:** Links to Project-Type Requirements (multi-monitor support), FR-COPY-001 (copy confirmations)

---

### NFR-USE-002: Professional Visual Quality

**Category:** Usability/Aesthetics

**Requirement:** System shall use dark theme with high contrast ratios (WCAG AA minimum 4.5:1 for normal text) and professional typography as measured by accessibility audit tools.

**Rationale:** Professional aesthetic builds trust in sales materials. Eye strain reduction supports ad-hoc content sessions.

**Test Method:** Run WCAG contrast checker on all text elements, verify minimum contrast ratios.

**Traceability:** Links to FR-UI-001 (visual polish), Project-Type Requirements (dark mode default)

---

### NFR-COMP-001: Platform Compatibility

**Category:** Compatibility

**Requirement:** System shall run on Windows 10+, macOS 11+, and Ubuntu 20.04+ with consistent features and performance across all platforms.

**Rationale:** Tauri desktop app must work on all major desktop platforms.

**Test Method:** Manual testing on each platform (Windows, macOS, Linux), verify feature parity and acceptable performance.

**Traceability:** Links to Project-Type Requirements (target platforms)

---

### NFR-ACC-001: Accessibility Baseline

**Category:** Accessibility

**Requirement:** System shall support keyboard navigation for all primary actions (generate, copy, regenerate, API switching) and provide focus indicators as measured by keyboard-only testing.

**Rationale:** Keyboard navigation reduces mouse dependency and supports accessibility. Radix UI primitives provide baseline support.

**Test Method:** Complete full user journey using keyboard only (no mouse), verify all actions accessible.

**Traceability:** Links to Project-Type Requirements (accessibility), FR-UI-001 (UI requirements)
