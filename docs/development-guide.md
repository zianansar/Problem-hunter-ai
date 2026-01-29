# Development Guide

## Prerequisites

- **Node.js**: v20 or higher
- **Rust**: v1.70+ (Required for Tauri)
- **Package Manager**: npm (v10+)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "ProblemHunter AI"
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Install Tauri CLI (optional but recommended):**
   ```bash
   npm install -g @tauri-apps/cli
   ```

## Local Development

Start the development server (Frontend + Tauri Sidebar):

```bash
npm run tauri dev
```

- This will launch the Tauri window.
- Hot Module Replacement (HMR) is active for the frontend.
- Rust changes require a restart.

## Building for Production

Build the desktop application installer:

```bash
npm run tauri build
```

The output bundles will be located in:
- `src-tauri/target/release/bundle/` (msi/exe for Windows)

## Scripts

| Command             | Description                               |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start Vite dev server only (browser mode) |
| `npm run tauri dev` | Start Tauri app in dev mode               |
| `npm run build`     | Build frontend and backend for production |
| `npm run preview`   | Preview production build locally          |
