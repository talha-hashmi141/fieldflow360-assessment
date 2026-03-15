# Field Flow - Map-Based User Dashboard

A production-style map-based user dashboard built with Next.js, React, TypeScript, and Mapbox. Displays a searchable, virtualized list of users synchronized with an interactive map.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+
- A free [Mapbox access token](https://account.mapbox.com/access-tokens/)

### Installation

```bash
pnpm install
```

### Environment Setup

Copy the example env file and add your Mapbox token:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_real_token_here
```

### Development

```bash
pnpm dev
```

Open the URL shown in the terminal (usually `http://localhost:3000`).

### Production Build

```bash
pnpm build && pnpm start
```

---

## Architecture

### Data Flow: External API → Server Component → Client

1. **Server Component** (`app/page.tsx`) calls `fetchUsersFromApi()` which fetches 10 real users from [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) — a free, public REST API. The response is cached for 1 hour via Next.js `revalidate`.
2. **API abstraction** (`usersApi.ts`) maps the JSONPlaceholder response (where lat/lng are strings nested under `address.geo`) into the app's `User` type, then supplements with 1,990 seeded mock users to simulate a large dataset (2,000 total).
3. **Client Dashboard** receives the fetched users as props and hydrates the Zustand store once via a guarded `useEffect`. Only interactive pieces use `"use client"`.

### Map-List Coordination via Zustand

A single Zustand store (`src/store/userMapStore.ts`) serves as the coordination layer:

```
Map --[moveend/zoomend]--> syncViewport() ---> store.visibleUsers ---> List
List --[click user]------> selectAndCenter() -----------------------> Map.flyTo()
```

- **Map to List**: On `moveend`/`zoomend`, the map calls a single batched `syncViewport` action (debounced at 150ms) that updates bounds, center, and zoom in one `set()` call — avoiding double re-renders. The store recomputes `visibleUsers` as derived state, so all consumers share a single filtered array reference.
- **List to Map**: Clicking a user sets `selectedUserId` and `viewportCenter` atomically. The map detects the selection change and calls `flyTo` for a smooth animation.
- **Why Zustand**: Fine-grained selectors prevent unnecessary re-renders (e.g. `UserSidebar` subscribes to `visibleUsers.length`, not the full array), no context providers needed, minimal boilerplate, and stable action references.

### Folder Structure

```
src/
  app/                → Next.js routing, server components
  ui/                 → Reusable UI primitives (Input, Button, Spinner, Skeleton, MapErrorBoundary)
  features/
    users/
      components/     → UserList, UserListItem, UserSearch, UserSidebar, Dashboard
      hooks/          → useVisibleUsers, useInitializeUsers
      services/       → userService (mock generator), usersApi (fetch abstraction)
      types/          → User type
    map/
      components/     → UserMap, UserMarker, LazyUserMap
      hooks/          → useMapViewport
  hooks/              → Shared React hooks (useDebouncedCallback)
  store/              → Zustand store (userMapStore)
  utils/              → Shared utilities (geo helpers)
  types/              → Shared TypeScript types (LatLng, MapBounds)
```

Feature-first organization keeps related code colocated. Shared primitives live in `src/ui/` to avoid coupling to any single feature.

---

## Performance Considerations

### Virtualization

The user list uses `react-window` v2's `List` component, which only mounts DOM nodes for visible rows. This handles thousands of users without layout thrashing.

### Memoization and Re-render Prevention

- Zustand selectors subscribe to individual state slices — `UserSidebar` subscribes to `visibleUsers.length` (a primitive), not the full array, so it only re-renders when the count actually changes.
- `UserMarker` is wrapped in `React.memo` so unchanged markers skip re-rendering when selection changes.
- `UserListItem` is wrapped in `React.memo` so only the newly selected and previously selected rows re-render on selection change — not every visible row.
- `visibleUsers` is computed once inside the Zustand store as derived state whenever `allUsers`, `bounds`, or `searchQuery` change. All consumers share a single filtered array reference.
- All callbacks passed as props use `useCallback` with stable dependencies.

### Debouncing

- Map viewport changes are debounced at 150ms to avoid flooding the store during rapid panning.
- Search input is debounced at 300ms to avoid recomputing the visible user list on every keystroke.
- Both use a shared `useDebouncedCallback` hook that stores the latest callback in a ref (avoiding stale closures) and clears the timer on unmount (preventing state updates on unmounted components).

### Code Splitting and Suspense

- The Mapbox map is dynamically imported with `next/dynamic` and `ssr: false`, keeping the initial JavaScript bundle lean.
- The lazy-loaded map is wrapped in `<Suspense fallback={<MapSkeleton />}>` inside the Dashboard so a shimmer skeleton shows while the map chunk downloads.
- The route-level `loading.tsx` shows a full dashboard skeleton (sidebar rows + map placeholder) while the server fetches data from the API.

### Error Handling

- A `MapErrorBoundary` wraps the lazy-loaded map to catch runtime Mapbox/WebGL failures gracefully, instead of crashing the entire app.
- The route-level `error.tsx` boundary catches server-side and data-fetching errors with a user-friendly reset UI.
- The `useInitializeUsers` hook guards against re-initialization with a ref, preventing redundant store writes.

### Bounding-Box Filtering

`isWithinBounds` performs `lat`/`lng` range checks — O(n) for n users. It handles the dateline wrap case (when `west > east`, the viewport crosses +/-180) using an OR check for longitude. For a few thousand users this is fast enough (sub-millisecond). A spatial index (e.g. R-tree) would only be worthwhile at tens of thousands of users where the linear scan becomes noticeable.

---

## Testing

The project uses [Vitest](https://vitest.dev/) for unit testing. Tests focus on the core logic that drives the map-list interaction.

```bash
pnpm test        # watch mode
pnpm test:run    # single run (CI)
```

### Test Coverage

| File | What is tested |
|---|---|
| `src/utils/__tests__/geo.test.ts` | `isWithinBounds` (normal bounds, dateline wrap, null bounds, edge cases), `matchesSearch` (empty query, case-insensitive, partial, no match) |
| `src/store/__tests__/userMapStore.test.ts` | `setUsers` + derived `visibleUsers`, `syncViewport` filtering, `setSearchQuery` filtering, combined bounds + search, `selectAndCenter` state update |
| `src/features/users/services/__tests__/userService.test.ts` | Correct count, valid field types and ranges, deterministic seeded output, sequential IDs, custom `startId` |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict, no `any`)
- **Styling**: Tailwind CSS v4 (zero-config)
- **State**: Zustand 5
- **Map**: Mapbox GL via react-map-gl v8
- **Virtualization**: react-window v2
- **Testing**: Vitest 4
- **Package Manager**: pnpm
