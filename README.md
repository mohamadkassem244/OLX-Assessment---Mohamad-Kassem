# OLX Lebanon — React Native Technical Assessment

A production-grade React Native CLI application that reproduces the OLX Lebanon mobile experience with 3 core screens: **Home**, **Search Results**, and **Filters**.

## Author

**Mohamad Kassem** — Mobile Developer Engineer Assessment for OLX Lebanon (Dubizzle MENA)

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native CLI 0.84.1 | Cross-platform mobile framework |
| TypeScript (strict) | Type safety, no `any` |
| React Navigation v6 | Stack + Bottom Tab navigation |
| TanStack React Query v5 | Server state, caching, infinite queries |
| Zustand | Client state (filter store) |
| Axios | HTTP client with NDJSON support |
| i18next + react-i18next | English / Arabic i18n with RTL |

## Architecture

### Design Principles (SOLID)
- **S** — Single Responsibility: Each file has one purpose (component, hook, API service, utility)
- **O** — Open/Closed: Dynamic filter renderers via registry — add new field types without modifying existing code
- **L** — Liskov Substitution: All renderers conform to `FilterFieldRendererProps` interface
- **I** — Interface Segregation: Small focused interfaces per domain (Ad, Category, Filter, Location)
- **D** — Dependency Inversion: Screens → hooks → API services → HTTP client abstraction

### Design Patterns
- **Repository** — API services abstract data access (`categoriesApi`, `adsApi`, `locationsApi`)
- **Adapter** — `queryBuilder` transforms `FilterState` → Elasticsearch NDJSON body
- **Strategy + Registry** — Dynamic filter renderers mapped by field type
- **Observer** — Zustand store with granular selectors
- **Container/Presenter** — Smart screens, dumb UI components

### Folder Structure

```
src/
├── app/                    # App entry, providers (Query, Navigation, I18n)
├── core/
│   ├── api/                # Axios clients, endpoints, NDJSON helper
│   ├── i18n/               # i18next config, AR/EN translations, RTL hooks
│   ├── theme/              # Design tokens (colors, spacing, typography)
│   └── types/              # Domain models (Ad, Category, Location, Filter)
├── features/
│   ├── ads/                # Ads API, query builder, useAds hook
│   ├── categories/         # Categories API, useCategories hook
│   ├── filters/            # Filter store, category fields, dynamic renderers
│   └── locations/          # Locations API, useLocations hook
├── navigation/             # Stack + Tab navigators, typed routes
├── screens/
│   ├── HomeScreen/         # Home with hero, categories, ads grid
│   ├── SearchResultsScreen/# Infinite scroll, condition tabs, sorting
│   └── FiltersScreen/      # Dynamic filters, pickers, sticky CTA
└── shared/
    ├── components/         # Reusable UI (AdCard, SearchBar, base primitives)
    └── hooks/              # useDebounce, shared utilities
```

## APIs Integrated

| API | Endpoint |
|---|---|
| Categories | `GET https://www.olx.com.lb/api/categories` |
| Category Fields | `GET https://www.olx.com.lb/api/categoryFields` |
| Ads Search | `POST https://search.mena.sector.run/_msearch` |
| Locations | `POST https://search.mena.sector.run/_msearch` |

### Query Builder

A pure, testable function that transforms `FilterState` into Elasticsearch `_msearch` NDJSON body:
- Only includes clauses for non-null/non-empty values
- Supports `term`, `terms`, `range`, `multi_match` queries
- Sorting: newest, price ascending/descending
- Pagination via `from` / `size`

## Features

### Home Screen
- Location selector header
- Search bar with clear functionality
- Horizontal scrollable category list with emoji icons
- Recent ads grid with pull-to-refresh
- Skeleton loading states

### Search Results Screen
- Back navigation with inline search bar
- Result count and sort controls (cycle through newest/price)
- Condition tabs (All / New / Used)
- 2-column FlatList with infinite scroll
- Debounced search input (400ms)
- Loading, empty, and error states

### Filters Screen
- Modal presentation with slide-from-bottom animation
- Keyword search, Category picker, Location picker
- Price range inputs (numeric only)
- Dynamic filters from `categoryFields` API via strategy pattern
- Sticky "Apply" CTA button
- Reset all functionality

### Dynamic Filter Renderers
| Field Type | Renderer |
|---|---|
| `enum` | Horizontal chip selector (single) |
| `multi_enum` | Horizontal chip selector (multi) |
| `range` | Min/Max numeric inputs |
| `boolean` | Toggle switch |
| `text` | Text input |

### i18n & RTL
- English and Arabic translations
- RTL layout support via `I18nManager`
- Language-aware field name display
- Device language auto-detection

## Getting Started

### Prerequisites
- Node.js >= 18
- React Native CLI
- Android SDK / Xcode

### Installation

```bash
cd olx_mohamad_kassem
npm install
```

### Running

```bash
# Android
npx react-native run-android

# iOS
cd ios && pod install && cd ..
npx react-native run-ios
```

### Build APK

```bash
cd android
./gradlew assembleRelease
```

The APK will be at `android/app/build/outputs/apk/release/app-release.apk`.

## Performance Considerations

- `memo` on AdCard component for list virtualization
- `CachedImage` wrapper with loading/error states
- FlatList optimized: `removeClippedSubviews`, `maxToRenderPerBatch`, `windowSize`
- Debounced search input (400ms)
- React Query stale time: 5min (default), 30min (categories/locations)
- Zustand granular selectors prevent unnecessary re-renders

## Commit History

The project follows conventional commits with incremental, meaningful changes:
- `init`: Project scaffold
- `chore`: Tooling, dependencies
- `feat(core)`: Theme, API, types
- `feat(shared)`: UI primitives
- `feat(categories|ads|filters)`: Feature modules
- `feat(home|search|filters)`: Screen implementations
- `perf`: Optimizations
- `docs`: README
