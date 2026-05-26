# Digi Clinic Frontend Architecture

## Principles

- Keep `src/app` focused on routing, layouts, metadata, loading, and error boundaries.
- Put domain workflows in `src/features/<domain>`.
- Keep API access centralized in `src/lib/api`.
- Keep browser auth storage in `src/lib/auth` and route guarding in `src/proxy.ts`.
- Use Redux Toolkit for long-lived client UI/session state.
- Use React Query for server state, caching, retries, and mutations.
- Use Material UI for accessible primitives and Tailwind CSS for layout utilities.

## Folder Structure

```txt
src/
  app/                 Next.js App Router routes
  components/          Shared reusable UI and layout components
  config/              App and environment config
  features/            Domain modules such as auth, patients, billing
  hooks/               Shared typed hooks
  lib/api/             Axios client, API types, React Query client
  lib/auth/            Token/session storage helpers
  providers/           Root provider composition
  store/               Redux Toolkit store
  theme/               Material UI theme
  types/               Cross-feature TypeScript types
  proxy.ts             Next 16 route protection boundary
```

## Feature Module Shape

```txt
features/patients/
  patients.api.ts
  patients.types.ts
  patients.slice.ts
  hooks/
  components/
```

## Mandatory Setup Files

- `src/app/layout.tsx`: root HTML shell, metadata, providers, global CSS.
- `src/providers/app-providers.tsx`: Redux, React Query, MUI theme, CSS baseline.
- `src/lib/api/http-client.ts`: base URL, auth header, response handling.
- `src/lib/api/query-client.ts`: React Query defaults.
- `src/store/store.ts`: typed Redux store.
- `src/features/auth/*`: auth types, API, slice, constants, login UI.
- `src/proxy.ts`: protected route redirect handling using Next 16 `proxy`.
- `src/theme/theme.ts`: centralized Material UI theme tokens.
- `.env.example`: required public runtime configuration.
