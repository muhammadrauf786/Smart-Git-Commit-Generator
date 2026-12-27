# Smart Git Commit Generator: Diff to Conventional Commits Sketch

Next.js sketch that turns a pasted git diff into three Conventional Commit options and a pull request description.

Full write-up: https://muhammadrauf.com/ai-commit-message-generator-conventional-commits/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the model were not run.

With no model key, every diff returns the same three fixed authentication commit messages and the same authentication pull request text, with no mock label in the response or interface. Do not copy that output into real history.

Large diffs are silently truncated to the first 10,000 characters on the server. Neither side warns the user, so files later in the diff can be missing from the summary entirely. Lockfile churn early in path order can consume the whole budget.

Model output is parsed as JSON and trusted. Option count, field types, Conventional Commit grammar, scope, breaking change markers, subject length, and body wrapping are never validated. The prompt gives examples only, so the specification claim is not enforced anywhere.

The app cannot assemble as committed: the generation route and two components contain escaped template literals, and the root layout, global stylesheet, Tailwind and PostCSS config, TypeScript config for the path alias, lockfile, and tests are missing. The route has no authentication, rate limit, secret scanning, or input type validation, sends the raw diff to an external model, and returns provider error messages to the client.

Interface limits: the diff pane overlays a transparent textarea on a highlighted rendering with no scroll synchronisation, option copy buttons appear only on hover, and the copied confirmation shows even when the clipboard write fails. Mock and copied text contain literal escaped newline characters.

## What exists

- Syntax highlighted diff input pane
- Generate button with loading state
- Three commit option cards with copy buttons
- Pull request description panel with copy button
- Model prompt asking for Conventional Commits and strict JSON

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Git-Commit-Generator.git
cd Smart-Git-Commit-Generator
npm install
npm run dev
```

The documented start will fail until syntax and launch config files are repaired. Do not paste private diffs or expose the generation route publicly without authentication, rate limits, and secret scanning.

## Safer build order

1. Repair syntax, root layout, styling config, path alias, lockfile, and tests.
2. Label mock mode in the response and interface.
3. Parse the diff per file, compress lockfiles and generated output, report omissions instead of silent slicing.
4. Validate reply schema and Conventional Commit grammar on the server, one repair retry with the exact violation.
5. Secret scan and redact before sending, offer a local model path, authenticate and rate limit the route.
6. Synchronised editor scrolling, visible copy buttons, clipboard feedback after success, editable chosen message, atomic commit split suggestions.

## Testing

Needed coverage: mock labelling, truncation reporting, malformed JSON shapes, invalid commit titles, breaking change handling, secret containing diffs, clipboard failure, route rate limiting.

## Limitations

- Fixed unlabelled authentication mock for every diff without a model key
- Silent 10,000 character truncation, no omission report
- No reply schema or Conventional Commit validation, no breaking change path
- Broken route and component syntax, missing launch config, no lockfile or tests
- Open unauthenticated route, raw diff sent externally, no secret scanning

## Contributing

See CONTRIBUTING.md. Synthetic diffs only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
