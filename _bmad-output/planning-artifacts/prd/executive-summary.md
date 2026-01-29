# Executive Summary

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
