## Feature: React Project Base (Production-Grade)

## Purpose

Establish a scalable, maintainable, secure, and high-performance React foundation using TypeScript, Vite, and React Router v7 SSR already present in this repository. This plan defines structure, tooling, quality gates, and operational standards to ship production software confidently.

## Background/Current State

- **Tooling**: Vite, TypeScript (strict), Tailwind CSS, React 19, React Router v7 with SSR enabled.
- **Files**: `app/` driven by React Router’s app directory, `vite.config.ts`, `react-router.config.ts`, `tsconfig.json`, minimal routes/components.
- **Gaps**: No linting/formatting config, no tests, no CI, no pre-commit hooks, no error/reporting setup, no environment validation, no standard project structure for features/services.

## Implementation Steps

1. **Directory structure (feature-first under `app/`)**
   - Create the following inside `app/` to align with React Router v7 patterns and TS path alias `~/*`:
     - `app/components/` shared presentational UI
     - `app/features/` feature modules (each with `components/`, `routes/`, `hooks/`, `services/`, `types/`)
     - `app/routes/` route entries (kept minimal; delegate logic to features)
     - `app/hooks/` cross-cutting React hooks
     - `app/services/` API clients, SDKs, integrations
     - `app/stores/` state (e.g., Zustand/Redux) kept tiny per domain
     - `app/lib/` platform utilities (date, i18n, formatting)
     - `app/utils/` pure helpers
     - `app/config/` runtime config and env parsing
     - `app/styles/` global styles and Tailwind setup
     - `app/types/` global TypeScript types
     - `tests/` co-located or mirrored test tree with `__tests__` or `*.test.ts(x)`

2. **Code style, linting, formatting**
   - Add ESLint (typescript-eslint), React, React Hooks, jsx-a11y, Prettier, import rules.
   - Add Prettier config to enforce consistent formatting.
   - Add `tsconfig.eslint.json` extending `tsconfig.json` for tooling.
   - Scripts: `lint`, `format`, `format:check`.

3. **Commit quality gates**
   - Add Husky + lint-staged for staged file lint/format/typecheck on commit.
   - Add Commitlint + Conventional Commits for consistent messages.

4. **Testing**
   - Unit: Vitest + React Testing Library + `@testing-library/jest-dom` + `jsdom`.
   - E2E: Playwright or Cypress (choose one; default Playwright for Vite).
   - Scripts: `test`, `test:watch`, `test:coverage`, optional `e2e`.

5. **State and server data**
   - Server state: TanStack Query (`@tanstack/react-query`) with SSR hydration via React Router loaders if/where applicable.
   - Client state: Zustand (lightweight) or Redux Toolkit (larger apps). Start with Zustand for simplicity.

6. **API layer**
   - Create a small fetch wrapper with sensible defaults (base URL, JSON parsing, abort controller, retry/backoff for idempotent GET).
   - Centralize endpoints in `app/services/` per domain. Keep services pure and testable.

7. **Environment and configuration**
   - Use Vite `import.meta.env` with `VITE_` prefix.
   - Validate env at startup with Zod in `app/config/env.ts`, fail fast in dev/test/build.
   - Provide `.env.example` documenting required keys.

8. **Routing and SSR**
   - Keep route files lean; delegate logic to features.
   - Use route-level `meta()`, `links()`, and error boundaries (already present) for head and errors.
   - Integrate React Router data APIs as needed; prefer TanStack Query for server data caching/hydration.

9. **Performance**
   - Route-based code splitting (dynamic imports inside route modules).
   - Memoization (`React.memo`, `useMemo`, `useCallback`) for hot paths.
   - Image optimization, SVGs as components, Tailwind for minimal CSS.
   - Vite/Rollup: sensible chunking and preloading (manualChunks only when necessary).

10. **Accessibility & i18n**

- Enforce `eslint-plugin-jsx-a11y`.
- Add basic a11y testing via `jest-axe` (optional) and RTL semantics-first tests.
- Plan i18n with `formatjs` or `i18next` when needed; keep strings centralized.

11. **Security**

- No `dangerouslySetInnerHTML` without sanitization (DOMPurify) and justification.
- Strict env handling (no secrets in client bundle).
- Content Security Policy via hosting/reverse proxy configuration. Avoid inline scripts.

12. **Observability & error reporting**

- Add Sentry (browser + SSR) with environment-based DSN and sampling.
- Central log helper around `console` with levels in `app/lib/logger.ts`.

13. **CI/CD**

- GitHub Actions: cache `~/.npm`, install, `typecheck`, `lint`, `test`, `build`, and upload build artifacts.
- Optional: preview deploys for PRs.

14. **Docker & runtime**

- Multi-stage Dockerfile (builder + minimal runtime) leveraging `react-router build` outputs.
- Healthcheck endpoint via serve layer.

15. **Documentation**

- Keep architectural decisions in `/docs/decisions/` (ADR style).
- Maintain `/docs/api/` for external integrations and `/docs/runbooks/` for ops.

## Data/Config Changes

- `.env.example` including:
  - `VITE_API_BASE_URL`
  - `VITE_SENTRY_DSN` (optional)
  - `VITE_APP_ENV` (development|staging|production)
- `app/config/env.ts`: Zod schema to validate and export typed config.
- `package.json` scripts updates for lint/test/build/ci.

## Edge Cases to Consider

- SSR hydration mismatch (guard browser-only APIs with `typeof window !== 'undefined'`).
- Data fetching on server vs client and cache hydration to avoid double-fetch.
- Error boundaries per route to isolate failures.
- Aborts for in-flight requests on navigation.
- Large lists: virtualization (`react-window`).

## Dependencies & Related Components

- Lint/format: `eslint`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-plugin-import`, `prettier`, `eslint-config-prettier`, `eslint-plugin-prettier`.
- Hooks/testing: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`.
- State/data: `@tanstack/react-query`, `zustand` (or `@reduxjs/toolkit react-redux`).
- Env/validation: `zod`.
- Fetch utils: optional `ky` or a thin wrapper around `fetch`.
- DX: `husky`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional`.
- Observability: `@sentry/react` (optional initially).

## Quality Checklist

- [ ] Strict TypeScript passes (`npm run typecheck`)
- [ ] ESLint + Prettier clean (`npm run lint`, `npm run format:check`)
- [ ] Unit tests and coverage thresholds (set e.g., 80% statements)
- [ ] E2E smoke on critical routes
- [ ] CI pipeline green (install → typecheck → lint → test → build)
- [ ] Env validated at runtime and in CI
- [ ] No client-side secrets; security scans pass
- [ ] Acceptable Web Vitals (LCP/CLS/INP) in test

## References

- React Docs: [react.dev/learn](https://react.dev/learn)
- React Router v7: [reactrouter.com](https://reactrouter.com)
- Vite: [vitejs.dev](https://vitejs.dev)
- TypeScript ESLint: [typescript-eslint.io](https://typescript-eslint.io)
- Prettier: [prettier.io](https://prettier.io)
- TanStack Query: [tanstack.com/query/latest](https://tanstack.com/query/latest)
- Testing Library: [testing-library.com/docs/react-testing-library/intro](https://testing-library.com/docs/react-testing-library/intro/)
- Vitest: [vitest.dev](https://vitest.dev)
- Husky: [typicode.github.io/husky](https://typicode.github.io/husky)
- lint-staged: [github.com/okonet/lint-staged](https://github.com/okonet/lint-staged)
- Zod: [zod.dev](https://zod.dev)
