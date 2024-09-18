# Product Requirements Document (PRD)

**Project Title:** Smart Git Commit Generator
**Category:** React/Next.js - Web Applications
**Target Audience:** Developers, Open Source Contributors.

## 1. Executive Summary & Objective
Writing good commit messages is hard. The "Smart Git Commit Generator" is a web-based utility. A developer runs `git diff` in their terminal, copies the output, and pastes it into the React app. The AI analyzes the code changes and generates 3 options for a conventional commit message (e.g., `feat: add user authentication`) along with a detailed PR description.

## 2. Core Features & Capabilities
- **Diff Parsing UI:** A code block component that safely renders raw git diff strings with syntax highlighting.
- **AI Commit Engine:** Prompt instructs the LLM to follow the Conventional Commits specification.
- **One-Click Copy:** A `Clipboard` API button to instantly copy the chosen commit message to the user's terminal.

## 3. Technical Specifications & Architecture
- **Language/Framework:** TypeScript, React, Next.js.
- **Paradigm:** Developer Tooling.
- **Dependencies:** `openai`, `react-syntax-highlighter`, `lucide-react`.

### 3.1 Required Directory Structure
```text
Smart_Git_Commit_Generator/
├── Smart_Git_Commit_Generator_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── app/
│   ├── page.tsx
│   ├── api/generate/route.ts
├── components/
│   ├── DiffInput.tsx
│   ├── CommitOptions.tsx
│   └── CopyButton.tsx
└── public/
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Dev Tooling" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Smart Git Commit Generator`.
  - **Commit 2:** Message: `Add react-syntax-highlighter for diff visualization`.
  - **Commit 3:** Message: `Integrate LLM Conventional Commit generation engine`.

## 5. Security & Edge Cases
- **Massive Diffs:** A `git diff` could be 20,000 lines long (e.g., updating a `package-lock.json`). The frontend MUST silently truncate the input string to the first 10,000 characters before sending it to the OpenAI API to prevent 413 Payload Too Large errors.
