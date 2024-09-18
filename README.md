# Smart Git Commit Generator

A powerful productivity tool for developers. Paste your raw `git diff` output, and our AI analyzes the code changes to generate 3 standard Conventional Commit messages (e.g., `feat: ...`, `fix: ...`) along with a detailed PR description.

## Features
- **Diff Parsing UI:** Securely renders and highlights git diff syntax.
- **Conventional Commits Engine:** Forces the LLM to adhere to standard commit specifications.
- **Auto-Truncation:** Protects against API limits by silently truncating massive diffs (like `package-lock.json` updates) before processing.
- **One-Click Copy:** Easily copy the best message straight to your clipboard.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env.local`:
   ```
   OPENAI_API_KEY=your_openai_api_key
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

**Author:** Muhammad Rauf
