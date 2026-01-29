# Functional Requirements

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
