# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a **BMAD Framework** installation (version 6.0.0-Beta.1) - a comprehensive AI-assisted software development methodology framework. BMAD provides structured workflows, specialized agents, and testing architecture guidance for building software products from idea to implementation.

**Project Configuration:**
- Project Name: BMAD Demo
- User: Zian
- User Skill Level: intermediate
- Communication Language: English

## Directory Structure

```
_bmad/                          # Framework source files (read-only)
  ├── core/                     # Core BMAD platform (agents, workflows, tasks)
  │   ├── agents/              # Core agents (bmad-master)
  │   ├── workflows/           # Core workflows (brainstorming, party-mode)
  │   └── tasks/               # Utility tasks (help, index-docs, shard-doc)
  ├── bmm/                      # BMM module - main methodology
  │   ├── agents/              # Specialized agents (PM, Architect, Dev, UX, Tea, etc.)
  │   ├── workflows/           # Structured workflows by phase
  │   │   ├── 1-analysis/     # Product discovery and research
  │   │   ├── 2-plan-workflows/  # PRD and UX design
  │   │   ├── 3-solutioning/  # Architecture and story creation
  │   │   ├── 4-implementation/  # Sprint execution
  │   │   ├── bmad-quick-flow/   # Quick spec and dev workflows
  │   │   ├── testarch/        # Testing workflows
  │   │   └── excalidraw-diagrams/  # Visual documentation
  │   └── testarch/knowledge/  # Testing best practices and patterns
  └── _config/                  # Framework configuration and manifests
      ├── manifest.yaml        # Installation metadata
      ├── agent-manifest.csv   # Agent definitions
      ├── workflow-manifest.csv  # All available workflows
      └── bmad-help.csv        # Help content for BMAD methodology

_bmad-output/                   # Generated artifacts
  ├── planning-artifacts/      # PRDs, architecture, epics, stories, UX designs
  └── implementation-artifacts/  # Sprint plans, story files, retrospectives

.claude/commands/               # Claude Code skill definitions
.agent/workflows/bmad/          # Agent-SDK workflow definitions
```

## Key Workflows by Phase

The BMAD methodology follows a structured approach through four phases:

### Phase 1: Analysis
- **create-product-brief** - Guided product idea discovery
- **research** - Market, domain, or technical research

### Phase 2: Planning
- **create-prd** - Product Requirements Document creation (required)
- **create-ux-design** - UX patterns and design (recommended for UI projects)

### Phase 3: Solutioning
- **create-architecture** - Technical decisions and architecture (required)
- **create-epics-and-stories** - Break PRD into implementation stories (required)
- **testarch-test-design** - Comprehensive test scenario planning
- **check-implementation-readiness** - Validate all artifacts before implementation (required)

### Phase 4: Implementation
- **sprint-planning** - Generate sprint plan from epics/stories (required to start)
- **sprint-status** - Check progress and route to next workflow
- **create-story** - Prepare next story with full context
- **dev-story** - Execute story implementation with tests
- **code-review** - Adversarial review finding 3-10 issues minimum
- **retrospective** - Epic completion review

### Anytime Workflows
- **quick-spec** - Tech spec for quick tasks without full planning
- **quick-dev** - Direct implementation for simple changes
- **correct-course** - Navigate significant mid-sprint changes
- **document-project** - Analyze and document existing codebases
- **Excalidraw diagrams** - Create dataflows, diagrams, flowcharts, wireframes

### Test Architecture Workflows
- **testarch-framework** - Initialize Playwright or Cypress framework
- **testarch-atdd** - Generate failing acceptance tests (TDD red-green-refactor)
- **testarch-automate** - Expand test automation coverage
- **testarch-ci** - Scaffold CI/CD quality pipeline
- **testarch-test-review** - Review test quality with best practices
- **testarch-trace** - Requirements-to-tests traceability matrix
- **testarch-nfr** - Non-functional requirements assessment

## Invoking Workflows

Workflows are invoked using the Skill tool with the workflow command name:

```
/quick-spec         # Create a tech spec
/create-prd         # Create a PRD
/create-architecture  # Create architecture document
/dev-story          # Execute story implementation
/code-review        # Perform adversarial code review
```

All available workflows are listed in [_bmad/_config/workflow-manifest.csv](_bmad/_config/workflow-manifest.csv).

## Specialized Agents

The framework includes multiple specialized agents, each with distinct personalities and expertise:

- **bmad-master (🧙)** - Master orchestrator with comprehensive BMAD knowledge
- **Mary/analyst (📊)** - Business analysis, research, requirements discovery
- **Winston/architect (🏗️)** - System architecture and technical design
- **John/pm (📋)** - Product management and PRD creation
- **Sally/ux-designer (🎨)** - User experience design and wireframes
- **Bob/sm (🏃)** - Scrum master and story preparation
- **Amelia/dev (💻)** - Senior software engineer for implementation
- **Murat/tea (🧪)** - Master test architect
- **Paige/tech-writer (📚)** - Technical documentation specialist
- **Barry/quick-flow-solo-dev (🚀)** - Quick flow specialist for rapid dev

Each agent has specific communication styles and principles defined in [_bmad/_config/agent-manifest.csv](_bmad/_config/agent-manifest.csv).

## Configuration Files

- [_bmad/core/config.yaml](_bmad/core/config.yaml) - Core platform configuration
- [_bmad/bmm/config.yaml](_bmad/bmm/config.yaml) - BMM module configuration with user settings
- Project artifacts output to: `_bmad-output/`

## Working with the BMAD Framework

1. **Starting Fresh**: Use `/create-prd` to begin defining your product
2. **Quick Tasks**: Use `/quick-spec` or `/quick-dev` for small changes without full methodology
3. **Getting Help**: Use `/bmad-help` at any time for guidance on next steps
4. **Following the Flow**: Required sequence for full projects:
   - PRD → Architecture → Epics & Stories → Check Readiness → Sprint Planning → Story Cycle
5. **Story Cycle**: Create Story → Validate Story → Dev Story → Code Review → (repeat or move to next story)

## Test Architecture Philosophy

The testarch module embodies these principles:
- Risk-based testing - depth scales with impact
- Quality gates backed by data
- Tests mirror usage patterns (API, UI, or both)
- Prefer lower test levels (unit > integration > E2E)
- API tests are first-class citizens
- Flakiness is critical technical debt

Knowledge base available in [_bmad/bmm/testarch/knowledge/](_bmad/bmm/testarch/knowledge/).

## Important Notes

- The `_bmad/` directory contains framework source files and should generally not be modified
- All project artifacts are generated in `_bmad-output/` organized by phase
- Project-specific documentation should go in `docs/` directory
- The framework supports both Antigravity and Claude Code IDEs
- Workflows follow a validation pattern: most can run in "Create Mode" or "Validate Mode"
