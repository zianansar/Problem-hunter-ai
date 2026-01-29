# Project Overview

## ProblemHunter AI - Platform Chameleon

**ProblemHunter AI** is a desktop application designed to discover automation opportunities from social media (Reddit, LinkedIn, Twitter) and generate automation workflows (n8n) to solve them.

### Executive Summary

ProblemHunter AI acts as an intelligent "sidecar" for automation engineers and agencies. It scans social platforms for users complaining about repetitive tasks ("problems"), analyzes them using AI, proposing solution architectures, and auto-generating n8n workflows.

**Current Status:** Prototype / MVP Phase
- **Type:** Desktop Application (Tauri 2.0)
- **Frontend:** React 19 + TypeScript + Tailwind CSS
- **Backend:** Rust (Tauri) + Groq AI API
- **State:** Local (Zustand + localStorage)

### Technology Stack

| Category     | Technology   | Version  | Purpose                        |
| ------------ | ------------ | -------- | ------------------------------ |
| **Core**     | Tauri        | 2.0      | Desktop Runtime & Rust Backend |
| **Frontend** | React        | 19.1.0   | UI Framework                   |
| **Language** | TypeScript   | 5.8      | Type Safety                    |
| **Styling**  | Tailwind CSS | 4.1      | Utility-first Styling          |
| **State**    | Zustand      | 5.0      | Global State Management        |
| **Build**    | Vite         | 7.0      | Bundler & Dev Server           |
| **AI**       | Groq API     | External | Fast Inference (Llama 3 70b)   |

### Architecture Architecture

The application follows a **Monolithic Desktop Architecture** with a clear separation between the React frontend and Tauri/Rust backend.

- **Frontend-First Logic**: Currently, heavy business logic resides in `src/lib/sidecar.ts` (Mock/API Bridge).
- **View-Based Routing**: Simple state-based view switching instead of client-side routing.
- **Local-First**: Data persists primarily in `localStorage` (Concept phase) with plans for SQLite.
