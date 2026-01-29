---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - reconciliation
  - 6
workflowStatus: 'complete'
completedDate: 2026-01-29
inputDocuments:
  - '_bmad-output/brainstorming-session-2026-01-27.md'
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/implementation_plan.md'
date: 2026-01-27
author: Zian
purpose: 'Aligned product brief - simplified from brainstorming to practical MVP'
reconciliation_completed: 2026-01-29
reconciliation_decision: 'Option B - Simplified approach (2 platforms, sequential flow, no split-view)'
---

# Product Brief: ProblemHunter AI - Platform Chameleon Update

## Executive Summary

> *"Turn other people's problems into your personal brand."*

**ProblemHunter AI** is a desktop tool for freelancers that transforms discovered business problems into ready-to-edit social media content. It bridges the gap between "finding opportunities" and "building authority"—turning every problem you identify into LinkedIn and Facebook post drafts that position you as the expert who solves that exact problem.

**This update ("Platform Chameleon")** adds automated content generation: one problem + one solution = two platform-optimized post drafts (LinkedIn & Facebook), ready to customize and publish.

**What Success Looks Like:** Consistent weekly content (4 posts per platform) with minimal time and mental energy invested.

---

## Document Reconciliation Notes

> **Reconciliation Date:** 2026-01-29
> **Decision:** Option B - Simplified Approach

This product brief represents the **aligned, simplified vision** after reconciling three planning documents:

1. **Brainstorming Session (2026-01-27)** - Generated "Platform Chameleon" concept with 3 platforms (LinkedIn, Instagram, X) and split-view architecture
2. **PRD** - Formalized the ambitious vision with Content Lab and complex UI overhaul
3. **Implementation Plan** - Detailed technical architecture for split-view approach

**Key Simplifications Made:**
- ✅ **Platforms:** Reduced from 3 (LinkedIn, IG, X) to 2 (LinkedIn, Facebook)
- ✅ **Architecture:** Removed split-view complexity, keeping sequential flow
- ✅ **UI Scope:** Changed from "Midnight Professional" overhaul to subtle polish
- ✅ **Components:** Removed WorkspaceView.tsx and ContentLab.tsx complexity

**Rationale:** The brainstorming explored ambitious possibilities, but the practical MVP needs to be simpler, faster to build, and easier to maintain as a personal tool. This brief locks in that focused direction.

All three documents (PRD, Implementation Plan, Product Brief) are now aligned to this simplified vision.

---

## Current State

ProblemHunter AI already helps users discover business problems with automation potential. It scans public forums and social platforms to surface real pain points, scores them for automation fit, and suggests solution approaches.

**What's missing:** The leap from "I found a problem" to "I posted about it." Users still face the blank page when trying to turn insights into content.

**This update adds the content generation layer**—turning discovered problems into social proof.

---

## Core Vision

### Problem Statement

Freelancers know that consistent content builds their brand and attracts clients. But they face two painful bottlenecks:

1. **Finding something worth posting about** — Coming up with topics that aren't generic or forced
2. **Actually writing the post** — The blank page kills momentum, even when they have ideas

Even when freelancers spot real business problems worth solving, translating that insight into a compelling social post takes time, creativity, and platform-specific knowledge they don't always have.

### Problem Impact

- **Inconsistent posting** = invisible brand
- **Generic content** = no differentiation from competitors
- **Time drain** = hours spent writing instead of delivering client work
- **The blank page** = posts that never get written

### Why Existing Solutions Fall Short

- **AI writing tools** (ChatGPT, Jasper) require the user to craft the prompt and context—they don't start from a *real problem* discovered in the wild
- **Social schedulers** (Buffer, Hootsuite) help you post, not *create*
- **Content templates** feel generic and don't connect to actual market pain
- **LinkedIn-only focus** — Most tools ignore Facebook, where many freelancers' clients actually are

### Proposed Solution

ProblemHunter AI provides **dual value**:

1. **Problem Discovery** — Surface real business pain points from public forums, social platforms, and communities where potential clients express frustrations (Reddit threads, Facebook groups, LinkedIn posts)
2. **Content Generation** — Turn those problems into platform-native post drafts

**How it works:**
- **Input:** A problem statement + your solution approach
- **Output:** Two edit-ready post drafts—one for LinkedIn (professional/thought-leader tone), one for Facebook (conversational/community-helpful tone)
- **Expectation:** Drafts are starting points to customize with your voice, not copy-paste finals
- **Not included in MVP:** Auto-posting. Users copy, edit, and publish manually.

### Key Differentiators

1. **Problem-first content** — Posts are rooted in real pain points, not generic advice. Authenticity built-in.
2. **Genuine platform adaptation** — LinkedIn tone (professional insight) ≠ Facebook tone (casual, helpful). Not just reformatting—reframing.
3. **Edit-ready, not "done for you"** — Respects that freelancers want to sound like themselves. Drafts reduce blank-page paralysis without replacing their voice.
4. **Freelancer-focused** — Built for solo operators building their personal brand, not agencies or teams
5. **Integrated workflow** — Problem discovery + content generation live together, not in separate tools

---

## Target Users

### Primary User

**Zian (Personal Use)**

This is a personal productivity tool, not a product for market distribution. The sole user is Zian—a freelancer/consultant building a personal brand through consistent LinkedIn and Facebook content.

**Goal:** Post consistently (4x/week per platform) with content rooted in real problems, not generic advice.

**Workflow:**
1. Pick a problem (1 per session, 4 times per week)
2. Generate 2 platform-specific drafts (1 LinkedIn + 1 Facebook)
3. Edit to match personal voice
4. Copy and post manually

### Secondary Users

**None.** This is a personal tool, not intended for distribution or sale.

### Implications for Development

Since this is for personal use:
- **No market positioning needed** — not for sale
- **No onboarding UX for strangers** — the builder knows how it works
- **No scalability concerns** — it just needs to work for one person
- **MVP scope stays tight** — build what's needed, nothing more

---

## Success Metrics

### Personal Success Criteria

This is a **"get it done" tool** — content creation is a necessary task, not an enjoyable one. Success means minimizing time spent while maintaining quality output.

**The Goal:** Consistent brand-building content without the mental drain.

### What "Working" Looks Like

| Metric | Target |
|--------|--------|
| Posts generated per week | 8 (4 LinkedIn + 4 Facebook) |
| Generation workflow | 1 problem → 2 posts, repeated 4x/week |
| Editing effort per post | Minimal — light tweaks, not rewrites |
| Mental energy required | Low — no staring at blank pages |
| Content quality | Good enough to build credibility, rooted in real problems |

### Core Success Statement

> **"I pick a problem, click a button, get 2 solid drafts, make quick edits, and move on. Repeat 4 times per week."**

### Business Objectives

**N/A** — Personal tool.

### Key Performance Indicators

**N/A** — Success = content done fast with minimal friction.

---

## MVP Scope

### Core Features

**1. Content Generation Engine (NEW)**
- From any discovered problem + solution, generate 2 post drafts:
  - 1 LinkedIn post (professional/thought-leader tone)
  - 1 Facebook post (conversational/community tone)
- One problem at a time (not batch generation)
- Copy-to-clipboard functionality for each post

**2. UI/Visual Refresh (NEW)**
- Improve the overall look and feel — current design isn't polished enough
- Cleaner, more professional aesthetic
- Keep it simple — no complex split-view layouts

**3. Existing Features (KEEP)**
- Problem discovery
- Solution architect
- n8n workflow generation

### Out of Scope for MVP

| Feature | Why It's Deferred |
|---------|-------------------|
| Auto-posting to LinkedIn/Facebook | Adds complexity, API auth headaches |
| Image/graphic generation | Text-only is sufficient for now |
| Post scheduling | Manual posting is fine |
| Batch generation (all 8 at once) | One problem at a time is the workflow |
| Analytics/performance tracking | Not needed for personal use |
| Complex "Content Lab" split-view UI | Simpler approach preferred |

### MVP Success Criteria

The MVP is successful when:
- ✅ Can generate LinkedIn + Facebook posts from any problem in one click
- ✅ Posts are edit-ready (light tweaks, not rewrites)
- ✅ UI looks noticeably better than current state
- ✅ Weekly workflow (4 problems → 8 posts) feels fast and frictionless

### Future Vision

**N/A for now.** This is a personal productivity tool. Future enhancements will be decided based on actual usage experience.
