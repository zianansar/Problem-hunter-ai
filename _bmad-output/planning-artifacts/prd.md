---
stepsCompleted:
  - step-01-init
inputDocuments: []
workflowType: 'prd'
---

# Product Requirements Document - ProblemHunter AI

**Author:** Zian
**Date:** 2026-01-27

> [!IMPORTANT]
> This PRD defines the "Platform Chameleon" update, transforming ProblemHunter from a discovery tool into an end-to-end content generation engine.

## 1. Executive Summary
ProblemHunter AI currently helps users find problems. This update expands it to help users *act* on those problems by generating platform-specific social media content. The goal is to move from "Analysis" to "Growth" with a frictionless, high-quality content generation workflow.

## 2. Core Features

### 2.1 The "Content Lab" (New Workspace)
**Parallel Flow Architecture:**
- **Split View:** A new 2-column layout replacing the current single-view flow.
  - **Left Panel:** Solution Generator (Existing logic).
  - **Right Panel:** Content Lab (New feature).
- **Why:** Allows users to tweak the "technical solution" and see the "social post" update in real-time.

### 2.2 "Platform Chameleon" Engine
**Logic:** Takes the `Problem` + `Solution` context and generates 3 distinct variants using Groq:
1.  **LinkedIn (The Thought Leader):** Professional, structured, "lesson learned" format. Focus on ROI and architecture.
2.  **Instagram (The Visual Hook):** Short, punchy caption + "Carousel Slide" text strategy. (Text-only MVP).
3.  **X/Twitter (The Thread):** A hook-heavy thread structure (1 main tweet + 2 follow-ups).

### 2.3 UI/UX Visual Overhaul
**Requirement:** "Remove the AI-generated look."
- **Typography:** Switch to a premium sans-serif (Inter/Geist).
- **Spacing:** Increase breathing room (whitespace) significantly.
- **Components:** removing generic "cards" in favor of clean panels with subtle borders/shadows.
- **Theme:** "Midnight Professional" – Deep slate/black backgrounds with high-contrast accent colors (Cyan/Electric Blue).

## 3. Technical Implementation

### 3.1 Architecture Changes
- **Store Update:** `useStore` needs to hold `generatedContent` state linked to `selectedProblem`.
- **New View:** `WorkspaceView.tsx` to handle the split layout.
- **Groq Integration:**
  - New prompts specific to each platform tone.
  - "One-Click" generation that fires 3 parallel requests (or one batch request) to Groq.

### 3.2 Constraints
- **AI Model:** Groq (Llama 3 70b / Mixtral).
- **Images:** Out of scope for MVP (Text-only).
- **Persistence:** Generated content saved to `localStorage` via the existing `solvedProblems` logic.
