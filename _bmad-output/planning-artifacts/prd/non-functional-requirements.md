# Non-Functional Requirements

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
