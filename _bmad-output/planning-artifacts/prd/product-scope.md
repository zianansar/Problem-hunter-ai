# Product Scope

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
