# Maintaining the implementation guide

Keep [ABOUT.md](ABOUT.md) aligned with the actual implementation. When changing dependencies, startup, data, rendering or interactions, trace the affected code, update file links and examples, and check the extension instructions. Preserve the existing headings and metadata. Keep setup and usage in [README.md](README.md).

Use plain Markdown, repository-relative links and fenced examples with language labels. Verify every technical claim against this repository. Set readiness to false while review is outstanding.

In the VisuallyJs apps workspace, read ../../AGENTS.md and ../../docs/authoring-guide.md. From that workspace run `npm run validate:docs -- svelte circuit-diagram` and `npm run docs:coverage`. In a standalone clone, manually check the links, snippets and behaviour and report any outstanding workspace checks.
