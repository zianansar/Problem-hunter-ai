# User Journeys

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
