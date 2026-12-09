# devdot

Source is `src/`; `dist/` is committed because projects install straight from GitHub tags. After any change: `bun run build`, check `demo/index.html` in a browser, commit `dist/` with the source, bump `version` in package.json and push a matching `vX.Y.Z` tag. The agent guide is `skills/devdot/SKILL.md`; keep it in step with the API. The look is fixed on purpose: never theme it per project.
