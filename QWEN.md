# Dream Property Hub - Project Context

## Project Overview

**Dream Property Hub** (branded as "Luxe Estates") is a premium luxury real estate web application built with modern React technologies. The application showcases luxury properties including penthouses, villas, and waterfront estates with an elegant, high-end design featuring gold and navy color schemes.

### Tech Stack

- **Framework:** React 18.3 with TypeScript
- **Build Tool:** Vite 5.4
- **UI Components:** shadcn-ui (Radix UI primitives)
- **Styling:** Tailwind CSS with custom animations
- **Routing:** React Router DOM 6.30
- **State Management:** TanStack React Query 5.83
- **Forms:** React Hook Form with Zod validation
- **Animations:** Framer Motion 12.35
- **Testing:** Vitest (unit tests) + Playwright (E2E tests)
- **Package Manager:** Bun (bun.lock present) / npm
- **Note:** Lovable dependencies have been removed

### Architecture

```
src/
├── assets/           # Static assets (images, etc.)
├── components/
│   ├── ui/          # shadcn-ui reusable components (50+ components)
│   └── *.tsx        # Feature sections (Hero, Properties, Gallery, etc.)
├── hooks/           # Custom React hooks
├── lib/             # Utility functions and helpers
├── pages/           # Route pages (Index, NotFound)
├── test/            # Test setup files
├── App.tsx          # Main app with routing
└── main.tsx         # Entry point
```

### Key Features

- **Hero Section:** Animated slideshow with luxury property imagery
- **Property Listings:** Featured properties showcase
- **Gallery:** Visual property gallery
- **Services:** Real estate services presentation
- **Testimonials:** Client reviews section
- **Contact/Newsletter:** Lead generation forms
- **Responsive Design:** Mobile-first with Tailwind breakpoints
- **Custom Animations:** Fade, scale, shimmer, marquee effects via Tailwind config

## Building and Running

### Prerequisites

- Node.js 18+ (or Bun)
- npm or Bun package manager

### Installation

```sh
# Clone and navigate to project
git clone <YOUR_GIT_URL>
cd dream-property-hub-main

# Install dependencies
npm install
# OR with Bun
bun install
```

### Development

```sh
# Start development server (port 8080, HMR enabled)
npm run dev

# Build for production
npm run build

# Build for development mode
npm run build:dev

# Preview production build
npm run preview
```

### Testing

```sh
# Run unit/integration tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run E2E tests (Playwright)
npx playwright test
```

### Linting

```sh
# Run ESLint
npm run lint
```

## Development Conventions

### Code Style

- **TypeScript:** Strict mode partially disabled (`noImplicitAny: false`, `noUnusedLocals: false`)
- **Path Aliases:** `@/*` resolves to `./src/*`
- **Component Naming:** PascalCase for components (e.g., `HeroSection.tsx`)
- **UI Components:** shadcn-ui pattern with lowercase files (e.g., `button.tsx`)

### Project Structure

- **Single Page Application:** Main landing page at `/` with all sections
- **Section Components:** Each landing page section is a separate component in `src/components/`
- **UI Components:** Pre-built shadcn-ui components in `src/components/ui/`
- **Routes:** Defined in `App.tsx`; catch-all route for 404 at the end

### Styling

- **Tailwind CSS:** Utility-first styling
- **Custom Theme:** Gold (`hsl(40, 65%, 52%)`) and Navy color palette
- **Fonts:** Playfair Display (display), DM Sans (body), Cormorant Garamond (elegant)
- **Dark Mode:** Supported via `darkMode: ["class"]`
- **Custom Animations:** Defined in `tailwind.config.ts` (fade-up, shimmer, float, marquee, etc.)

### State Management

- **React Query:** Used for server state management
- **Local State:** `useState` for component-level state
- **No Global Store:** No Redux/Zustand detected

### Forms

- **React Hook Form:** Form handling
- **Zod:** Schema validation
- **Sonner/Toast:** Notifications via `src/components/ui/sonner` and `toaster`

### Testing Practices

- **Vitest:** Unit/integration testing with Jest-compatible APIs
- **Testing Library:** React Testing Library for component tests
- **Playwright:** E2E testing with standard configuration
- **Test Files:** `*.test.ts` or `*.spec.ts` in `src/` directory

## Important Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies and scripts |
| `vite.config.ts` | Vite configuration with path aliases |
| `tailwind.config.ts` | Tailwind theme, colors, animations |
| `tsconfig.json` | TypeScript configuration |
| `src/App.tsx` | Main app component with routing |
| `src/pages/Index.tsx` | Landing page composition |
| `src/components/ui/` | Reusable UI components |
| `playwright.config.ts` | E2E test configuration |
| `vitest.config.ts` | Unit test configuration |

## Notes

- The `bun.lock` file indicates Bun package manager was used
- All routes should be added **before** the catch-all `*` route in `App.tsx`
- HMR overlay is disabled in Vite config (`hmr.overlay: false`)
