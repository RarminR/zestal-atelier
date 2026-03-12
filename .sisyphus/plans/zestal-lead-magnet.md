# Zestal Digital Atelier — Lead Magnet Landing Page

## TL;DR

> **Quick Summary**: Build a luxury multi-step styling experience landing page for ZESTAL that guides users through 6 visual steps, captures their contact info, and reveals 3 curated dress recommendations with a showroom booking CTA. Frontend-only React SPA.
> 
> **Deliverables**:
> - Welcome/hero screen with brand intro
> - 6-step visual styling questionnaire (image cards, animations, progress bar)
> - Lead capture form (Step 7)
> - Recommendation reveal page with 3 curated looks
> - Rule-based recommendation engine
> - Full brand-compliant design system (ZESTAL fonts, colors, spacing)
> - Vercel deployment configuration
> 
> **Estimated Effort**: Medium-Large
> **Parallel Execution**: YES — 4 waves
> **Critical Path**: Scaffolding → Design System → Step Components → Recommendation Engine → Final Integration

---

## Context

### Original Request
Build a lead magnet landing page for the fashion brand ZESTAL. It should act like a digital atelier consultation, guiding users through a multi-step styling experience that recommends dresses and invites them to book a showroom appointment.

### Interview Summary
**Key Discussions**:
- **Tech stack**: React + Vite + TypeScript + Tailwind CSS + Framer Motion + Zustand — confirmed
- **Data storage**: localStorage only, no backend — MVP approach
- **Fonts**: User has custom ZESTAL Line + ZESTAL Text .woff2 files
- **Welcome screen**: Yes, brand intro before Step 1
- **Responsive**: Desktop-first, adapt to mobile
- **Language**: Romanian for all user-facing copy
- **Dresses**: Hard-coded placeholder data, user provides real catalog later

**Research Findings**:
- Brand manual (50 pages) fully extracted: colors (#000000, #FFFFFF, #A1D6CA), fonts (ZESTAL Line for headings, ZESTAL Text for body), 60/30/10 color ratio
- Digital Atelier developer brief (26 pages) fully extracted: complete step-by-step flow with Romanian copy, UX specs, data schema, recommendation logic
- Web font substitutes: Cormorant Garamond (headings) + Roboto (body) as fallback
- Metis gap analysis completed: all gaps resolved with sensible defaults

### Metis Review
**Identified Gaps** (addressed):
- CTA URLs: placeholder anchors (`#programare`, `#colectie`) — swappable
- Step card images: styled gradient placeholders with text labels
- Dress images: elegant "Image Coming Soon" placeholders
- Animation library: Framer Motion selected for React integration
- State management: Zustand for lightweight step flow state

---

## Work Objectives

### Core Objective
Create a premium, immersive multi-step styling experience that captures leads and recommends ZESTAL dresses, matching the luxury editorial feel specified in the brand manual.

### Concrete Deliverables
- `src/` — Complete React SPA with all steps, lead capture, and recommendation reveal
- `public/fonts/` — Custom ZESTAL fonts integrated
- `src/styles/` — Brand-compliant design system (Tailwind config + custom CSS)
- `src/data/dresses.ts` — Hard-coded dress catalog with placeholder data
- `src/engine/recommend.ts` — Rule-based recommendation engine
- `src/store/` — Zustand store for step flow state
- `vercel.json` + deployment config
- Welcome/hero landing screen

### Definition of Done
- [ ] All 6 steps render with visual cards, animations, and progress bar
- [ ] Lead capture form saves to localStorage
- [ ] Recommendation reveal shows 3 curated looks with match percentages
- [ ] "Programează-te în showroom" CTA is visible and clickable
- [ ] Custom ZESTAL fonts load correctly (with Cormorant Garamond/Roboto fallback)
- [ ] Brand colors (#000000, #FFFFFF, #A1D6CA) used at 60/30/10 ratio
- [ ] Desktop and mobile responsive
- [ ] Smooth page transitions (Framer Motion)
- [ ] Progress bar at bottom fills across steps
- [ ] All copy in Romanian
- [ ] Builds and deploys to Vercel without errors

### Must Have
- 6 interactive steps with visual image cards (not dropdowns)
- Lead capture BEFORE recommendation reveal
- 3 curated look recommendations with match percentage
- "Programează-te în showroom" as primary CTA
- Horizontal progress bar at bottom of screen
- Smooth, elegant animations (luxury feel)
- ZESTAL brand colors and typography
- Romanian language throughout
- "This styling experience takes less than 2 minutes" at start

### Must NOT Have (Guardrails)
- NO references to AI, algorithm, or automation in UI copy — always reference "atelierul Zestal"
- NO dropdown selects — all selections via visual image cards
- NO quiz-like UI — this is a styling session, not a quiz
- NO bright/aggressive colors — calm, neutral, editorial palette only
- NO aggressive CTA buttons — elegant, understated call-to-actions
- NO backend API calls — everything runs client-side
- NO BOLD variant of ZESTAL Line font — only regular and italic
- NO ITALIC variant of ZESTAL Text font — only regular and bold
- NO modification of the ZESTAL logo proportions or colors
- NO forced BOLD/ITALIC through CSS for fonts that don't support it
- NO over-engineering: no SSR, no database, no auth, no CMS

---

## Verification Strategy

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed. No exceptions.

### Test Decision
- **Infrastructure exists**: NO (greenfield project)
- **Automated tests**: YES (Tests-after) — Vitest for unit/integration
- **Framework**: Vitest (Vite-native, fast, TypeScript-first)
- **Strategy**: Implementation first, then test critical paths (recommendation engine, state flow, form validation)

### QA Policy
Every task MUST include agent-executed QA scenarios.
Evidence saved to `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`.

- **Frontend/UI**: Use Playwright — Navigate, interact, assert DOM, screenshot
- **Logic/Engine**: Use Bash (node/bun REPL) — Import, call functions, compare output
- **Build/Deploy**: Use Bash — Run build commands, verify output

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation — all independent, start immediately):
├── Task 1: Project scaffolding (Vite + React + TS + Tailwind + Framer Motion + Zustand)
├── Task 2: Design system & brand tokens (Tailwind config, fonts, colors, spacing)
├── Task 3: TypeScript types & data schema (all step data types, dress types)
├── Task 4: Dress catalog placeholder data (hard-coded dresses.ts)
└── Task 5: Zustand store for step flow state

Wave 2 (Core Components — depend on Wave 1, MAX PARALLEL):
├── Task 6: Welcome/Hero screen (depends: 1, 2)
├── Task 7: Step layout shell + progress bar (depends: 1, 2, 5)
├── Task 8: Step 1 — The Occasion (depends: 2, 3, 5, 7)
├── Task 9: Step 2 — Style Mood (depends: 2, 3, 5, 7)
├── Task 10: Step 3 — Silhouette (depends: 2, 3, 5, 7)
├── Task 11: Step 4 — Structure & Movement (depends: 2, 3, 5, 7)
├── Task 12: Step 5 — Details & Accessories (depends: 2, 3, 5, 7)
└── Task 13: Step 6 — Personalization Level (depends: 2, 3, 5, 7)

Wave 3 (Lead Capture + Engine — depend on Wave 2):
├── Task 14: Step 7 — Lead capture form (depends: 2, 5, 7)
├── Task 15: Recommendation engine (depends: 3, 4)
├── Task 16: Recommendation reveal page (depends: 2, 4, 15)
└── Task 17: Transition/loading animation between lead capture and reveal (depends: 2, 7)

Wave 4 (Integration + Polish + Deploy):
├── Task 18: Full flow integration + routing (depends: 6-17)
├── Task 19: Responsive adaptation (mobile) (depends: 18)
├── Task 20: Vitest setup + critical path tests (depends: 15, 18)
├── Task 21: Vercel deployment config + deploy (depends: 18)
└── Task 22: Accessibility & SEO meta (depends: 18)

Wave FINAL (Verification — 4 parallel review agents):
├── Task F1: Plan compliance audit (oracle)
├── Task F2: Code quality review (unspecified-high)
├── Task F3: Real QA — Playwright full flow (unspecified-high)
└── Task F4: Scope fidelity check (deep)

Critical Path: Task 1 → Task 2 → Task 7 → Task 8 → Task 14 → Task 15 → Task 16 → Task 18 → Task 21
Parallel Speedup: ~65% faster than sequential
Max Concurrent: 8 (Wave 2)
```

### Dependency Matrix

| Task | Depends On | Blocks | Wave |
|------|-----------|--------|------|
| 1 | — | 2-22 | 1 |
| 2 | 1 | 6-22 | 1 |
| 3 | — | 8-16 | 1 |
| 4 | — | 15, 16 | 1 |
| 5 | — | 7-14 | 1 |
| 6 | 1, 2 | 18 | 2 |
| 7 | 1, 2, 5 | 8-14, 17, 18 | 2 |
| 8 | 2, 3, 5, 7 | 18 | 2 |
| 9 | 2, 3, 5, 7 | 18 | 2 |
| 10 | 2, 3, 5, 7 | 18 | 2 |
| 11 | 2, 3, 5, 7 | 18 | 2 |
| 12 | 2, 3, 5, 7 | 18 | 2 |
| 13 | 2, 3, 5, 7 | 18 | 2 |
| 14 | 2, 5, 7 | 18 | 3 |
| 15 | 3, 4 | 16, 18, 20 | 3 |
| 16 | 2, 4, 15 | 18 | 3 |
| 17 | 2, 7 | 18 | 3 |
| 18 | 6-17 | 19-22 | 4 |
| 19 | 18 | F1-F4 | 4 |
| 20 | 15, 18 | F1-F4 | 4 |
| 21 | 18 | F1-F4 | 4 |
| 22 | 18 | F1-F4 | 4 |
| F1-F4 | 18-22 | — | FINAL |

### Agent Dispatch Summary

- **Wave 1**: **5 tasks** — T1 → `quick`, T2 → `visual-engineering`, T3 → `quick`, T4 → `quick`, T5 → `quick`
- **Wave 2**: **8 tasks** — T6 → `visual-engineering`, T7 → `visual-engineering`, T8-T13 → `visual-engineering`
- **Wave 3**: **4 tasks** — T14 → `visual-engineering`, T15 → `deep`, T16 → `visual-engineering`, T17 → `visual-engineering`
- **Wave 4**: **5 tasks** — T18 → `deep`, T19 → `visual-engineering`, T20 → `unspecified-high`, T21 → `quick`, T22 → `quick`
- **FINAL**: **4 tasks** — F1 → `oracle`, F2 → `unspecified-high`, F3 → `unspecified-high`, F4 → `deep`

---

## TODOs

> Implementation + Test = ONE Task. Never separate.
> EVERY task MUST have: Recommended Agent Profile + Parallelization info + QA Scenarios.

### Wave 1 — Foundation (all independent, start immediately)

- [x] 1. Project Scaffolding — Vite + React + TS + Tailwind + Framer Motion + Zustand

  **What to do**:
  - Initialize a new Vite project with React + TypeScript template: `npm create vite@latest . -- --template react-ts`
  - Install dependencies: `npm install tailwindcss @tailwindcss/vite framer-motion zustand`
  - Install dev dependencies: `npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom playwright @playwright/test`
  - Configure Tailwind CSS v4 using the Vite plugin in `vite.config.ts`
  - Create `src/styles/main.css` with `@import "tailwindcss"`
  - Update `src/main.tsx` to import `./styles/main.css`
  - Add Google Fonts link for Cormorant Garamond (400,400i) + Roboto (400,700) in `index.html`
  - Set `<html lang="ro">` in index.html
  - Set page title to "ZESTAL — Digital Atelier"
  - Verify: `npm run dev` starts, `npm run build` succeeds, page renders "Hello" without errors
  - Create directory structure: `src/components/`, `src/components/steps/`, `src/data/`, `src/engine/`, `src/store/`, `src/styles/`, `src/types/`, `public/fonts/`

  **Must NOT do**:
  - No SSR, no Next.js, no routing library yet
  - No complex Tailwind config yet — just the base setup
  - Do NOT install a CSS-in-JS library

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Standard scaffolding, well-defined steps, no creative decisions
  - **Skills**: [`senior-frontend`, `react-patterns`]
    - `senior-frontend`: Vite + React + Tailwind setup expertise
    - `react-patterns`: Ensures idiomatic React project structure

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 2, 3, 4, 5) — BUT this should run first or simultaneously since others need the directory structure
  - **Blocks**: Tasks 2, 3, 4, 5, 6, 7 (everything depends on project existing)
  - **Blocked By**: None (first task)

  **References**:
  - Vite React-TS template: https://vitejs.dev/guide/#scaffolding-your-first-vite-project
  - Tailwind CSS v4 Vite plugin: https://tailwindcss.com/docs/installation/vite
  - Google Fonts: Cormorant Garamond (headings), Roboto (body)

  **Acceptance Criteria**:

  ```
  Scenario: Dev server starts successfully
    Tool: Bash
    Preconditions: Project freshly scaffolded
    Steps:
      1. Run `npm run dev -- --port 5173` in background
      2. Wait 5 seconds
      3. Run `curl -s http://localhost:5173 | head -20`
      4. Kill dev server
    Expected Result: HTML response containing `<div id="root">` and `<title>ZESTAL`
    Failure Indicators: Connection refused, build errors, missing root div
    Evidence: .sisyphus/evidence/task-1-dev-server.txt

  Scenario: Production build succeeds
    Tool: Bash
    Preconditions: Project scaffolded with all deps
    Steps:
      1. Run `npm run build`
      2. Check exit code is 0
      3. Verify `dist/` directory exists with `index.html`
    Expected Result: Build completes with 0 errors, dist/ contains index.html and assets/
    Failure Indicators: Non-zero exit code, TypeScript errors, missing dist/
    Evidence: .sisyphus/evidence/task-1-build.txt

  Scenario: Directory structure created
    Tool: Bash
    Preconditions: Scaffolding complete
    Steps:
      1. Run `ls -la src/components/ src/components/steps/ src/data/ src/engine/ src/store/ src/styles/ src/types/ public/fonts/`
    Expected Result: All 8 directories exist
    Failure Indicators: "No such file or directory" for any path
    Evidence: .sisyphus/evidence/task-1-dirs.txt
  ```

  **Commit**: YES
  - Message: `chore(init): scaffold Vite + React + TS + Tailwind project`
  - Files: `package.json, vite.config.ts, tsconfig.json, index.html, src/main.tsx, src/styles/main.css`
  - Pre-commit: `npm run build`

- [x] 2. Design System & Brand Tokens

  **What to do**:
  - Create `src/styles/design-tokens.css` with CSS custom properties:
    - Colors: `--color-black: #000000`, `--color-white: #FFFFFF`, `--color-mint: #A1D6CA`, `--color-mint-light: #A1D6CA33` (mint at 20% opacity for subtle backgrounds)
    - Font families: `--font-heading: 'Cormorant Garamond', Georgia, serif`, `--font-body: 'Roboto', 'Trebuchet MS', sans-serif`
    - Font sizes: `--text-h1: clamp(2.5rem, 5vw, 4rem)`, `--text-h2: clamp(1.5rem, 3vw, 2.25rem)`, `--text-subtitle: 1rem`, `--text-body: 1rem`, `--text-small: 0.875rem`
    - Spacing scale: `--space-xs: 0.25rem`, `--space-sm: 0.5rem`, `--space-md: 1rem`, `--space-lg: 2rem`, `--space-xl: 4rem`, `--space-2xl: 6rem`
    - Border radius: `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 16px`
    - Transitions: `--transition-fast: 150ms ease`, `--transition-normal: 300ms ease`, `--transition-slow: 600ms ease`
  - Import `design-tokens.css` in `src/styles/main.css`
  - Extend Tailwind via `@theme` directive in main.css to register brand tokens as Tailwind utilities
  - Create `src/styles/typography.css` with heading/body typographic styles matching brand manual hierarchy (H1=400%+, H2=150%+, leading 100-120%)
  - Create `src/components/ui/Button.tsx` — elegant CTA button component: black background, white text, mint hover state, uppercase tracking, no aggressive styling
  - Create `src/components/ui/Card.tsx` — base visual card component for step option cards: image area + label, subtle border, hover elevation, selection state (mint border + check)
  - Ensure NO bold variant used for heading font, NO italic for body font

  **Must NOT do**:
  - NO bright/aggressive color additions beyond the 3 brand colors
  - NO rounded-full buttons — keep elegant, minimal border radius
  - NO drop shadows heavier than `0 2px 8px rgba(0,0,0,0.08)`
  - NO forcing bold on Cormorant Garamond or italic on Roboto

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Design system creation requires visual design expertise + code implementation
  - **Skills**: [`tailwind-patterns`, `react-patterns`]
    - `tailwind-patterns`: Tailwind v4 @theme configuration, design token integration
    - `react-patterns`: Reusable component patterns for Button/Card

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 1 completes)
  - **Parallel Group**: Wave 1 (with Tasks 3, 4, 5)
  - **Blocks**: Tasks 6-22 (all components use design system)
  - **Blocked By**: Task 1 (needs project to exist)

  **References**:
  - Brand colors: Black #000000 (60%), White #FFFFFF (30%), Mint #A1D6CA (10%)
  - Heading font: Cormorant Garamond, 400+400i only (NO bold)
  - Body font: Roboto, 400+700 only (NO italic)
  - Typography hierarchy: H1=400%+ of body, H2=150%+, Subtitle=100%, Leading=100-120%
  - Brand tone: premium, calm, editorial — NO aggressive styling
  - Tailwind v4 theming: uses `@theme` directive in CSS, not JS config file

  **Acceptance Criteria**:

  ```
  Scenario: Design tokens render correctly
    Tool: Playwright
    Preconditions: Dev server running on localhost:5173, create a temporary test page that uses tokens
    Steps:
      1. Navigate to localhost:5173
      2. Inspect computed styles on an element using --color-black
      3. Verify heading font-family includes 'Cormorant Garamond'
      4. Verify body font-family includes 'Roboto'
      5. Screenshot the test page
    Expected Result: Colors match #000000/#FFFFFF/#A1D6CA, fonts load from Google Fonts
    Failure Indicators: Fallback fonts used without Google Fonts loading, wrong hex values
    Evidence: .sisyphus/evidence/task-2-tokens.png

  Scenario: Button component renders with brand styling
    Tool: Playwright
    Preconditions: Button component exists and is rendered on a test page
    Steps:
      1. Navigate to test page with Button
      2. Assert button has black background (rgb(0, 0, 0))
      3. Assert button text is white and uppercase
      4. Hover button, assert mint-related hover state appears
      5. Screenshot default + hover state
    Expected Result: Button matches luxury editorial style — black bg, white text, subtle hover
    Failure Indicators: Wrong colors, rounded-full shape, aggressive shadow
    Evidence: .sisyphus/evidence/task-2-button.png

  Scenario: Card component shows selection state
    Tool: Playwright
    Preconditions: Card component rendered with onClick handler
    Steps:
      1. Render Card in default state, screenshot
      2. Click Card
      3. Assert mint border (#A1D6CA) appears on selected state
      4. Screenshot selected state
    Expected Result: Unselected = subtle border; Selected = mint border with check indicator
    Failure Indicators: No visual selection feedback, wrong border color
    Evidence: .sisyphus/evidence/task-2-card.png
  ```

  **Commit**: YES
  - Message: `feat(design): add brand design system tokens, typography, and base UI components`
  - Files: `src/styles/design-tokens.css, src/styles/typography.css, src/styles/main.css, src/components/ui/Button.tsx, src/components/ui/Card.tsx`
  - Pre-commit: `npm run build`

- [x] 3. TypeScript Types & Data Schema

  **What to do**:
  - Create `src/types/steps.ts` with all step data types:
    - `EventType`: union of 8 occasion values (`'opera' | 'romantic_dinner' | 'restaurant_date' | 'theater_premiere' | 'cocktail' | 'vernissage' | 'wedding_guest' | 'special_occasion'`)
    - `StyleMood`: union of 5 style values (`'elegant_regal' | 'dramatic_artistic' | 'feminine_romantic' | 'modern_minimalist' | 'statement_couture'`)
    - `Silhouette`: union of 5 values
    - `Structure`: union of 4 values
    - `DetailElement`: union of 5 garment details
    - `AccessoryPreference`: union of 4 accessories
    - `CustomizationLevel`: `'adjusted' | 'made_to_measure' | 'bespoke'`
    - `FittingPreference`: `'showroom' | 'online' | 'remote'`
    - `ContactMethod`: `'phone' | 'email' | 'whatsapp'`
  - Create `src/types/user.ts`:
    - `UserSelections`: object with all step selections (event_type, style_primary, style_secondary, silhouette_preference, structure_preference, detail_elements[], accessory_preferences[], customization_level, fitting_preference, personalization_notes)
    - `LeadData`: { firstName: string, email: string, phone: string, contactMethod?: ContactMethod }
  - Create `src/types/dress.ts`:
    - `Dress`: { id: string, name: string, collection: string, imageUrl: string, description: string, tags: { eventTypes: EventType[], styleMoods: StyleMood[], silhouettes: Silhouette[], structures: Structure[], details: DetailElement[] }, price_range?: string }
    - `Recommendation`: { dress: Dress, matchPercentage: number, matchReasons: string[] }
  - Create `src/types/index.ts` barrel export

  **Must NOT do**:
  - NO `any` types
  - NO optional fields that should be required
  - NO overly generic names (data, item, result)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Pure TypeScript type definitions, no creative decisions
  - **Skills**: [`typescript-expert`]
    - `typescript-expert`: Precise union types, proper type modeling

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2, 4, 5)
  - **Blocks**: Tasks 8-16 (components and engine use these types)
  - **Blocked By**: None (pure type definitions)

  **References**:
  - Step data fields from draft: `event_type`, `style_primary`, `style_secondary`, `silhouette_preference`, `structure_preference`, `detail_elements[]`, `accessory_preferences[]`, `customization_level`, `fitting_preference`, `personalization_notes`
  - Step options: See draft file sections "Step 1" through "Step 7" for exact option lists
  - Recommendation output: 3 curated looks with match %, per Digital Atelier spec

  **Acceptance Criteria**:

  ```
  Scenario: Types compile without errors
    Tool: Bash
    Preconditions: Type files created
    Steps:
      1. Run `npx tsc --noEmit`
      2. Check exit code is 0
    Expected Result: Zero TypeScript errors
    Failure Indicators: Type errors, missing exports
    Evidence: .sisyphus/evidence/task-3-typecheck.txt

  Scenario: Types are importable and usable
    Tool: Bash
    Preconditions: Types exist, barrel export configured
    Steps:
      1. Create a temporary test file that imports all types: `import { UserSelections, Dress, Recommendation } from './types'`
      2. Declare a variable of each type with valid data
      3. Run `npx tsc --noEmit`
    Expected Result: All types importable and constructable
    Failure Indicators: Import errors, missing properties
    Evidence: .sisyphus/evidence/task-3-imports.txt
  ```

  **Commit**: YES (groups with Task 4)
  - Message: `feat(types): add TypeScript types and data schema for all steps and dresses`
  - Files: `src/types/steps.ts, src/types/user.ts, src/types/dress.ts, src/types/index.ts`
  - Pre-commit: `npx tsc --noEmit`

- [x] 4. Dress Catalog Placeholder Data

  **What to do**:
  - Create `src/data/dresses.ts` with 12-15 hard-coded placeholder dresses
  - Each dress must have: id, name (Romanian/French style names), collection name, placeholder imageUrl (use `/placeholder-dress-{N}.svg` or a gradient placeholder), description in Romanian, comprehensive tags for recommendation matching
  - Ensure dresses span multiple event types, style moods, silhouettes, and structures for diverse recommendations
  - Include at least 2-3 dresses per major event type so recommendations always return results
  - Create `src/data/step-options.ts` with all step option definitions:
    - Each option: { value: string (the type union value), label: string (Romanian display text), description?: string, imageUrl?: string (placeholder gradient) }
    - Step 1 options (8 occasions), Step 2 options (5 moods), Step 3 options (5 silhouettes), Step 4 options (4 structures), Step 5A options (5 details), Step 5B options (4 accessories), Step 6 options (3 customization levels + 3 fitting preferences)

  **Must NOT do**:
  - NO real product data — everything is placeholder
  - NO external API calls for images
  - NO lorem ipsum — use actual descriptive Romanian placeholder text

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Data entry task, well-defined structure
  - **Skills**: []
    - No specialized skills needed — straightforward data creation

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2, 3, 5)
  - **Blocks**: Tasks 15, 16 (recommendation engine and reveal page)
  - **Blocked By**: None (but uses types from Task 3 — if parallel, just define inline types temporarily)

  **References**:
  - Step options (Romanian text): See draft file sections "Step 1" through "Step 6" for exact labels
  - Step 1 occasion options: Operă, Cină romantică, Restaurant Date, Premieră de teatru, Cocktail, Vernisaj, Invitată la nuntă, Ocazie specială
  - Step 2 style options: Elegant & regal, Dramatic & artistic, Feminin & romantic, Modern & minimalist, Statement couture
  - Step 3 silhouette options: Couture structurată, Eleganță croită, Siluetă fluidă, Talie sculptată, Statement relaxat
  - Step 4 structure options: Structurată & sculpturală, Structură elegantă, Fluidă & în mișcare, Ușoară & delicată
  - Step 5 detail options: Broderii, Pietre, Perle, Finisaje minimaliste, Mâneci statement
  - Step 5 accessory options: Brâu, Guler sculptural, Diademă, Cercei statement
  - Step 6 customization: Piesă ajustată, Made-to-measure, Bespoke design
  - Step 6 fitting: Showroom, Online, Remote

  **Acceptance Criteria**:

  ```
  Scenario: Dress data imports and has correct shape
    Tool: Bash
    Preconditions: dress data file and types exist
    Steps:
      1. Run `npx tsc --noEmit`
      2. Verify dresses.ts exports an array of at least 12 items
    Expected Result: Types check pass, array length >= 12
    Failure Indicators: Type errors, fewer than 12 dresses
    Evidence: .sisyphus/evidence/task-4-dresses.txt

  Scenario: Step options cover all required values
    Tool: Bash
    Preconditions: step-options.ts exists
    Steps:
      1. Run `npx tsc --noEmit`
      2. Count options per step: Step 1 = 8, Step 2 = 5, Step 3 = 5, Step 4 = 4, Step 5A = 5, Step 5B = 4, Step 6 customization = 3, Step 6 fitting = 3
    Expected Result: All option counts match specification
    Failure Indicators: Missing options, wrong labels
    Evidence: .sisyphus/evidence/task-4-options.txt
  ```

  **Commit**: YES (groups with Task 3)
  - Message: `feat(data): add placeholder dress catalog and step option definitions`
  - Files: `src/data/dresses.ts, src/data/step-options.ts`
  - Pre-commit: `npx tsc --noEmit`

- [x] 5. Zustand Store for Step Flow State

  **What to do**:
  - Create `src/store/useAtelierStore.ts` using Zustand:
    - State: `currentStep: number` (0=Welcome, 1-6=Steps, 7=LeadCapture, 8=Loading, 9=Reveal)
    - State: `selections: Partial<UserSelections>` — accumulated user choices
    - State: `leadData: LeadData | null`
    - State: `recommendations: Recommendation[] | null`
    - State: `isComplete: boolean`
    - Actions: `nextStep()`, `prevStep()`, `goToStep(n)`, `setSelection(key, value)`, `setLeadData(data)`, `setRecommendations(recs)`, `reset()`
    - `nextStep()` should NOT advance past step 7 without lead data being set
    - `setSelection` should handle both single values and arrays (for multi-select steps)
    - On `setLeadData`: also save to localStorage as `zestal_lead_{timestamp}`
    - On `reset`: clear all state back to initial
  - Create `src/store/index.ts` barrel export
  - Ensure store is typed — `useAtelierStore` returns fully typed state

  **Must NOT do**:
  - NO Redux, NO Context API — Zustand only
  - NO persisting full state to localStorage — only lead data
  - NO complex middleware — keep store simple

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Single file, well-defined Zustand store pattern
  - **Skills**: [`react-state-management`]
    - `react-state-management`: Zustand store patterns and best practices

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1 (with Tasks 1, 2, 3, 4)
  - **Blocks**: Tasks 7-14 (step layout and all step components use store)
  - **Blocked By**: None (but uses types from Task 3)

  **References**:
  - UserSelections type: see Task 3 / `src/types/user.ts`
  - Flow: 0=Welcome → 1-6=Steps → 7=LeadCapture → 8=Loading → 9=Reveal
  - Lead capture saves to localStorage per interview decision
  - Zustand docs: https://zustand.docs.pmnd.rs/

  **Acceptance Criteria**:

  ```
  Scenario: Store initializes with correct defaults
    Tool: Bash
    Preconditions: Store file exists, types exist
    Steps:
      1. Run `npx tsc --noEmit`
      2. Write a quick node script that imports the store, calls getState(), verifies currentStep=0, selections={}, leadData=null
    Expected Result: Initial state matches expected defaults
    Failure Indicators: Type errors, wrong initial values
    Evidence: .sisyphus/evidence/task-5-store-init.txt

  Scenario: Step navigation works correctly
    Tool: Bash
    Preconditions: Store created
    Steps:
      1. Import store, call nextStep() 3 times
      2. Verify currentStep = 3
      3. Call prevStep()
      4. Verify currentStep = 2
      5. Call goToStep(7)
      6. Verify currentStep = 7
    Expected Result: Navigation methods update currentStep correctly
    Failure Indicators: Step doesn't increment/decrement, goToStep fails
    Evidence: .sisyphus/evidence/task-5-store-nav.txt
  ```

  **Commit**: YES
  - Message: `feat(store): add Zustand step flow store with navigation and selections`
  - Files: `src/store/useAtelierStore.ts, src/store/index.ts`
  - Pre-commit: `npx tsc --noEmit`

### Wave 2 — Core Components (depend on Wave 1, MAX PARALLEL)

- [x] 6. Welcome / Hero Screen

  **What to do**:
  - Create `src/components/Welcome.tsx` — full-viewport welcome screen:
    - ZESTAL logo centered (text-based or SVG placeholder)
    - Headline: "Descoperă-ți stilul Zestal" (or similar from brand manual)
    - Subtext: "Această experiență de styling durează mai puțin de 2 minute."
    - CTA button: "Începe Experiența de Styling" — uses Button component from Task 2
    - Subtle entrance animation: fade-in from bottom with Framer Motion (opacity 0→1, y 20→0, duration 0.8s)
    - Background: solid black or very subtle gradient
    - Slogan at bottom: "Inspirate de trecut, create pentru viitor" in mint or white, small size
  - On CTA click: call `nextStep()` from Zustand store to advance to Step 1
  - Typography: heading in Cormorant Garamond (--font-heading), body in Roboto (--font-body)

  **Must NOT do**:
  - NO busy hero images — keep it minimal and luxurious
  - NO multiple CTAs — single clear action
  - NO auto-play video or heavy media

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Brand-compliant visual design with animations
  - **Skills**: [`react-patterns`, `tailwind-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 7-13)
  - **Blocks**: Task 18 (integration)
  - **Blocked By**: Tasks 1, 2 (project + design system)

  **References**:
  - Brand slogan: "Inspirate de trecut, create pentru viitor"
  - Session note from Digital Atelier PDF: "This styling experience takes less than 2 minutes"
  - Button component: `src/components/ui/Button.tsx` (from Task 2)
  - Store: `useAtelierStore` `nextStep()` (from Task 5)
  - Color ratio: 60% black background, white text, mint accent sparingly

  **Acceptance Criteria**:

  ```
  Scenario: Welcome screen renders with brand elements
    Tool: Playwright
    Preconditions: Dev server running, Welcome component mounted as initial view
    Steps:
      1. Navigate to localhost:5173
      2. Assert page contains text "Descoperă" (part of headline)
      3. Assert page contains text "2 minute" (timing note)
      4. Assert CTA button is visible with text containing "Styling" or "Experiența"
      5. Assert slogan "Inspirate de trecut" is visible
      6. Screenshot full page
    Expected Result: Welcome screen renders with all brand elements, black bg, white/mint text
    Failure Indicators: Missing text, wrong colors, broken layout
    Evidence: .sisyphus/evidence/task-6-welcome.png

  Scenario: CTA advances to Step 1
    Tool: Playwright
    Preconditions: Welcome screen visible
    Steps:
      1. Click the CTA button
      2. Wait 500ms for animation
      3. Assert welcome screen is no longer visible
      4. Assert Step 1 content appears (text "Unde va avea loc")
    Expected Result: Clicking CTA transitions from Welcome to Step 1
    Failure Indicators: Nothing happens on click, no transition, Step 1 doesn't appear
    Evidence: .sisyphus/evidence/task-6-cta-click.png
  ```

  **Commit**: YES
  - Message: `feat(welcome): add hero/welcome landing screen with brand styling`
  - Files: `src/components/Welcome.tsx`
  - Pre-commit: `npm run build`

- [x] 7. Step Layout Shell + Progress Bar

  **What to do**:
  - Create `src/components/StepLayout.tsx` — wrapper component for all steps:
    - Full-viewport layout (100vh)
    - Step title area at top (centered, Cormorant Garamond heading)
    - Subtitle below title (Roboto, lighter weight/smaller)
    - Content area in middle (where step cards go — passed as children)
    - Navigation: "Înapoi" (back) text link on left, "Continuă" (continue) button on right
    - "Continuă" button disabled until a selection is made (pass `canProceed` prop)
    - Framer Motion AnimatePresence for step transitions: slide-left-in for forward, slide-right-in for backward
    - Background: subtle blurred gradient (use a CSS radial gradient with low opacity mint/white on black)
  - Create `src/components/ProgressBar.tsx`:
    - Horizontal bar fixed at bottom of viewport
    - Total width = 100%, fills proportionally: step 1 = ~14%, step 6 = ~86%, step 7 = 100%
    - Color: mint (#A1D6CA) fill on transparent/dark track
    - Smooth width transition animation (CSS transition or Framer Motion)
    - Shows current step number: "Pasul {n} din 7"
  - StepLayout uses `currentStep` from Zustand store for progress bar value
  - Navigation buttons call `nextStep()` / `prevStep()` from store
  - Back button hidden on Step 1

  **Must NOT do**:
  - NO stepper dots/circles — horizontal fill bar only
  - NO numbered step indicators in the bar — just the fill + small label
  - NO vertical layout for progress — horizontal bar at bottom only

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Layout + animation + responsive design
  - **Skills**: [`react-patterns`, `tailwind-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 6, 8-13)
  - **Blocks**: Tasks 8-14, 17, 18 (all steps use this layout)
  - **Blocked By**: Tasks 1, 2, 5 (project + design + store)

  **References**:
  - Digital Atelier PDF: "Progress bar: horizontal, bottom of screen, fills progressively"
  - Store: `currentStep`, `nextStep()`, `prevStep()` from `useAtelierStore`
  - Design tokens: `--color-mint`, `--transition-normal`, `--font-heading`, `--font-body`
  - Button component: `src/components/ui/Button.tsx`
  - Flow: steps are 1-6 (styling) + 7 (lead capture) = 7 total progress segments

  **Acceptance Criteria**:

  ```
  Scenario: Step layout renders with title and navigation
    Tool: Playwright
    Preconditions: Dev server running, StepLayout mounted with sample content
    Steps:
      1. Navigate to page showing StepLayout
      2. Assert title area exists at top
      3. Assert "Continuă" button visible at bottom-right
      4. Assert progress bar visible at very bottom
      5. Screenshot
    Expected Result: Full-viewport layout with title, content area, nav buttons, progress bar
    Failure Indicators: Missing sections, overflow, progress bar not at bottom
    Evidence: .sisyphus/evidence/task-7-layout.png

  Scenario: Progress bar fills proportionally
    Tool: Playwright
    Preconditions: App running with step navigation
    Steps:
      1. At Step 1: measure progress bar fill width (expect ~14%)
      2. Navigate to Step 3: measure fill width (expect ~43%)
      3. Navigate to Step 6: measure fill width (expect ~86%)
      4. Assert progress bar color is mint (#A1D6CA or rgb(161,214,202))
    Expected Result: Bar fills proportionally, mint colored, smooth transition
    Failure Indicators: Bar doesn't fill, wrong color, jumps instead of animating
    Evidence: .sisyphus/evidence/task-7-progress.png

  Scenario: Back button hidden on Step 1, visible on Step 2+
    Tool: Playwright
    Preconditions: App at Step 1
    Steps:
      1. At Step 1: assert "Înapoi" is NOT visible
      2. Navigate to Step 2
      3. Assert "Înapoi" IS visible
      4. Click "Înapoi"
      5. Assert returned to Step 1
    Expected Result: Back button correctly shows/hides based on step
    Failure Indicators: Back visible on Step 1, back missing on Step 2+
    Evidence: .sisyphus/evidence/task-7-back-nav.png
  ```

  **Commit**: YES
  - Message: `feat(layout): add step layout shell with progress bar and navigation`
  - Files: `src/components/StepLayout.tsx, src/components/ProgressBar.tsx`
  - Pre-commit: `npm run build`

- [x] 8. Step 1 — The Occasion

  **What to do**:
  - Create `src/components/steps/Step1Occasion.tsx`:
    - Title: "Unde va avea loc momentul tău Zestal?"
    - Subtitle: "Alege contextul care reflectă cel mai bine evenimentul pentru care te pregătești."
    - Grid of 8 visual cards (2 rows × 4 cols on desktop, 2 cols on mobile) using Card component
    - Options: Operă, Cină romantică, Restaurant Date, Premieră de teatru, Cocktail, Vernisaj, Invitată la nuntă, Ocazie specială
    - Each card: gradient placeholder image + Romanian label
    - Single select — clicking one deselects the previous
    - On selection: call `setSelection('event_type', value)` on store
    - Wrap in StepLayout with canProceed = selection exists
    - Import options from `src/data/step-options.ts`

  **Must NOT do**:
  - NO dropdown select — visual cards only
  - NO multi-select — single choice for occasion

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Visual card grid with interaction states
  - **Skills**: [`react-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 6, 7, 9-13)
  - **Blocks**: Task 18 (integration)
  - **Blocked By**: Tasks 2, 3, 5, 7 (design system, types, store, layout)

  **References**:
  - Title/subtitle: from draft "Step 1: The Occasion" section
  - Options: 8 occasions from `src/data/step-options.ts` (Task 4)
  - Card component: `src/components/ui/Card.tsx` (Task 2)
  - StepLayout: `src/components/StepLayout.tsx` (Task 7)
  - Store: `setSelection('event_type', value)` (Task 5)

  **Acceptance Criteria**:

  ```
  Scenario: Step 1 renders 8 occasion cards
    Tool: Playwright
    Preconditions: Dev server, navigated to Step 1
    Steps:
      1. Assert title "Unde va avea loc" is visible
      2. Count card elements — expect exactly 8
      3. Assert text "Operă" visible on one card
      4. Assert text "Cocktail" visible on another card
      5. Screenshot
    Expected Result: 8 visual cards in grid layout with Romanian labels
    Failure Indicators: Wrong count, missing labels, broken grid
    Evidence: .sisyphus/evidence/task-8-step1-render.png

  Scenario: Single select works — clicking deselects previous
    Tool: Playwright
    Preconditions: Step 1 rendered
    Steps:
      1. Click "Operă" card — assert it shows selected state (mint border)
      2. Click "Cocktail" card — assert "Cocktail" selected, "Operă" deselected
      3. Assert "Continuă" button is now enabled (not disabled)
    Expected Result: Only one card selected at a time, CTA enables on selection
    Failure Indicators: Multiple selections, CTA stays disabled
    Evidence: .sisyphus/evidence/task-8-step1-select.png
  ```

  **Commit**: YES (groups with Tasks 9-13)
  - Message: `feat(steps): add Step 1 — The Occasion`
  - Files: `src/components/steps/Step1Occasion.tsx`
  - Pre-commit: `npm run build`

- [x] 9. Step 2 — Style Mood

  **What to do**:
  - Create `src/components/steps/Step2StyleMood.tsx`:
    - Title: "Ce energie vrei să transmită ținuta ta?"
    - Subtitle: "Alege stilurile care te reprezintă cel mai bine. Poți selecta maximum două opțiuni."
    - 5 visual cards in a row (or 2+3 grid on narrower screens)
    - Options: Elegant & regal, Dramatic & artistic, Feminin & romantic, Modern & minimalist, Statement couture
    - **MAX 2 selections**: clicking a 3rd card should either replace the oldest or show a subtle "maximum 2" message
    - First selection = `style_primary`, second = `style_secondary`
    - On selection: call `setSelection('style_primary', first)` and `setSelection('style_secondary', second)` on store
    - canProceed = at least 1 selected (second is optional)

  **Must NOT do**:
  - NO more than 2 selections — enforce max
  - NO confusing UX when max reached — clear feedback

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`react-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with Tasks 6-8, 10-13)
  - **Blocks**: Task 18
  - **Blocked By**: Tasks 2, 3, 5, 7

  **References**:
  - Title/subtitle: from draft "Step 2: Style Mood" section
  - Options: 5 moods from `src/data/step-options.ts`
  - Max 2 selection logic: "Poți selecta maximum două opțiuni"
  - Card component: `src/components/ui/Card.tsx`

  **Acceptance Criteria**:

  ```
  Scenario: Max 2 selections enforced
    Tool: Playwright
    Steps:
      1. Click "Elegant & regal" — selected (1/2)
      2. Click "Dramatic & artistic" — selected (2/2)
      3. Click "Modern & minimalist" — assert max feedback OR oldest deselected
      4. Assert no more than 2 cards show selected state simultaneously
    Expected Result: Maximum 2 selections at any time
    Evidence: .sisyphus/evidence/task-9-step2-max.png

  Scenario: Can proceed with 1 selection
    Tool: Playwright
    Steps:
      1. Select 1 card
      2. Assert "Continuă" is enabled
    Expected Result: 1 selection is sufficient to proceed
    Evidence: .sisyphus/evidence/task-9-step2-one.png
  ```

  **Commit**: YES (groups with Steps 1, 3-6)
  - Message: `feat(steps): add Step 2 — Style Mood with max-2 selection`
  - Files: `src/components/steps/Step2StyleMood.tsx`
  - Pre-commit: `npm run build`

- [x] 10. Step 3 — Silhouette

  **What to do**:
  - Create `src/components/steps/Step3Silhouette.tsx`:
    - Title: "Ce tip de siluetă rezonează cel mai bine cu tine?"
    - Subtitle: "Alege forma care se potrivește cel mai natural stilului și preferințelor tale."
    - 5 visual cards, single select
    - Options: Couture structurată, Eleganță croită, Siluetă fluidă, Talie sculptată, Statement relaxat
    - On selection: `setSelection('silhouette_preference', value)`

  **Must NOT do**: NO multi-select, NO dropdown

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`react-patterns`]

  **Parallelization**: Wave 2, parallel with 6-9, 11-13. Blocks 18. Blocked by 2, 3, 5, 7.

  **References**: Draft "Step 3: Silhouette", step-options.ts, Card.tsx, StepLayout.tsx

  **Acceptance Criteria**:

  ```
  Scenario: Step 3 renders 5 silhouette cards with single select
    Tool: Playwright
    Steps:
      1. Navigate to Step 3
      2. Assert 5 cards visible
      3. Click "Siluetă fluidă" — assert selected
      4. Click "Talie sculptată" — assert previous deselected, new selected
    Expected Result: 5 cards, single select behavior
    Evidence: .sisyphus/evidence/task-10-step3.png
  ```

  **Commit**: YES (groups with all steps)
  - Message: `feat(steps): add Step 3 — Silhouette`
  - Files: `src/components/steps/Step3Silhouette.tsx`

- [x] 11. Step 4 — Structure & Movement

  **What to do**:
  - Create `src/components/steps/Step4Structure.tsx`:
    - Title: "Cum ți-ai dori să se simtă ținuta atunci când o porți?"
    - Subtitle: "Diferite siluete creează tipuri diferite de structură și mișcare..."
    - 4 visual cards, single select
    - Options: Structurată & sculpturală, Structură elegantă, Fluidă & în mișcare, Ușoară & delicată
    - On selection: `setSelection('structure_preference', value)`

  **Must NOT do**: NO multi-select, NO dropdown

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`react-patterns`]

  **Parallelization**: Wave 2, parallel with 6-10, 12-13. Blocks 18. Blocked by 2, 3, 5, 7.

  **References**: Draft "Step 4: Structure & Movement", step-options.ts, Card.tsx, StepLayout.tsx

  **Acceptance Criteria**:

  ```
  Scenario: Step 4 renders 4 structure cards with single select
    Tool: Playwright
    Steps:
      1. Navigate to Step 4
      2. Assert 4 cards visible
      3. Select one, assert selected state
    Expected Result: 4 cards, single select, correct labels
    Evidence: .sisyphus/evidence/task-11-step4.png
  ```

  **Commit**: YES (groups with all steps)
  - Message: `feat(steps): add Step 4 — Structure & Movement`
  - Files: `src/components/steps/Step4Structure.tsx`

- [x] 12. Step 5 — Signature Details & Accessories

  **What to do**:
  - Create `src/components/steps/Step5Details.tsx`:
    - Title: "Care sunt elementele de detaliu cu care rezonezi cel mai bine?"
    - Two sections with labels:
      - **Section A — "Detalii rochie"**: 5 visual cards, MULTI-SELECT
        - Options: Broderii, Pietre, Perle, Finisaje minimaliste, Mâneci statement
        - On selection: `setSelection('detail_elements', selectedArray)`
      - **Section B — "Accesorii"**: 4 visual cards, MULTI-SELECT
        - Options: Brâu, Guler sculptural, Diademă, Cercei statement
        - On selection: `setSelection('accessory_preferences', selectedArray)`
    - canProceed = at least 1 detail OR 1 accessory selected (either section)
    - Section headers in Cormorant Garamond italic

  **Must NOT do**: NO single-select — this step is multi-select for both sections

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`react-patterns`]

  **Parallelization**: Wave 2, parallel with 6-11, 13. Blocks 18. Blocked by 2, 3, 5, 7.

  **References**: Draft "Step 5: Signature Details & Accessories", step-options.ts, Card.tsx with multi-select state

  **Acceptance Criteria**:

  ```
  Scenario: Multi-select works in both sections
    Tool: Playwright
    Steps:
      1. Navigate to Step 5
      2. In Section A: click "Broderii" + "Perle" — both selected
      3. In Section B: click "Brâu" — selected
      4. Assert all 3 show selected state simultaneously
      5. Assert "Continuă" is enabled
    Expected Result: Multiple selections allowed within each section
    Evidence: .sisyphus/evidence/task-12-step5.png

  Scenario: Can proceed with selection in only one section
    Tool: Playwright
    Steps:
      1. Select nothing in Section A
      2. Select "Diademă" in Section B
      3. Assert "Continuă" is enabled
    Expected Result: Selection in either section is sufficient
    Evidence: .sisyphus/evidence/task-12-step5-one-section.png
  ```

  **Commit**: YES (groups with all steps)
  - Message: `feat(steps): add Step 5 — Signature Details & Accessories (multi-select)`
  - Files: `src/components/steps/Step5Details.tsx`

- [x] 13. Step 6 — Personalization Level

  **What to do**:
  - Create `src/components/steps/Step6Personalization.tsx`:
    - Title: "Cum ai vrea să fie realizată piesa ta Zestal?"
    - **Section A — Customization Level**: 3 visual cards, SINGLE SELECT
      - Options: Piesă ajustată, Made-to-measure, Bespoke design
      - On selection: `setSelection('customization_level', value)`
    - **Section B — Fitting Preference**: 3 smaller cards or radio-style, SINGLE SELECT
      - Options: Showroom, Online, Remote
      - On selection: `setSelection('fitting_preference', value)`
    - **Section C — Optional text field**:
      - Label: "Dorești să adaugi detalii suplimentare?" or similar
      - Textarea, optional, max 500 chars
      - On change: `setSelection('personalization_notes', value)`
    - canProceed = customization_level selected AND fitting_preference selected (text is optional)

  **Must NOT do**: NO dropdown for fitting preference — cards or radio-style visual elements

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
  - **Skills**: [`react-patterns`]

  **Parallelization**: Wave 2, parallel with 6-12. Blocks 18. Blocked by 2, 3, 5, 7.

  **References**: Draft "Step 6: Personalization Level", step-options.ts, Card.tsx, StepLayout.tsx

  **Acceptance Criteria**:

  ```
  Scenario: All three sections render and interact correctly
    Tool: Playwright
    Steps:
      1. Navigate to Step 6
      2. Select "Bespoke design" in Section A — assert selected
      3. Select "Showroom" in Section B — assert selected
      4. Type "Vreau broderie florală" in text area
      5. Assert "Continuă" is enabled
    Expected Result: All sections work, CTA enabled when both required selections made
    Evidence: .sisyphus/evidence/task-13-step6.png

  Scenario: CTA disabled without both required selections
    Tool: Playwright
    Steps:
      1. Select customization level only (no fitting preference)
      2. Assert "Continuă" is disabled
      3. Select fitting preference
      4. Assert "Continuă" now enabled
    Expected Result: Both selections required for progression
    Evidence: .sisyphus/evidence/task-13-step6-validation.png
  ```

  **Commit**: YES (groups with all steps)
  - Message: `feat(steps): add Step 6 — Personalization Level with optional notes`
  - Files: `src/components/steps/Step6Personalization.tsx`

### Wave 3 — Lead Capture + Recommendation Engine

- [x] 14. Step 7 — Lead Capture Form

  **What to do**:
  - Create `src/components/steps/Step7LeadCapture.tsx`:
    - Title: "Propunerea ta de styling Zestal este aproape pregătită."
    - Subtitle: "Completează datele tale pentru a descoperi selecția personalizată."
    - Form fields (styled inputs, NOT standard HTML — elegant underline or minimal border style):
      - **Prenume** (First Name): text input, required
      - **Email**: email input, required, basic email validation (contains @ and .)
      - **Telefon** (Phone): tel input, required, Romanian format hint (+40...)
      - **Metodă preferată de contact**: 3 small selectable chips/cards (Telefon, Email, WhatsApp) — optional
    - CTA button: "Descoperă selecția mea Zestal"
    - On submit:
      1. Validate all required fields
      2. Call `setLeadData({ firstName, email, phone, contactMethod })` — this saves to localStorage
      3. Call `nextStep()` to advance to loading transition (step 8)
    - Inline validation: show subtle error states (mint-red or just text under field)
    - Form should feel like part of the styling experience, not a corporate form

  **Must NOT do**:
  - NO standard browser form styling — custom styled inputs
  - NO CAPTCHA or complex validation
  - NO separate terms/privacy checkbox (not needed for MVP)
  - NO submit without email validation

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Form design requires visual styling to match luxury brand
  - **Skills**: [`react-patterns`, `tailwind-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 15, 16, 17)
  - **Blocks**: Task 18 (integration)
  - **Blocked By**: Tasks 2, 5, 7 (design system, store, layout)

  **References**:
  - Title/subtitle: from draft "Step 7: Lead Capture" section
  - CTA text: "Descoperă selecția mea Zestal" (from Digital Atelier PDF)
  - Store: `setLeadData()`, `nextStep()` from `useAtelierStore`
  - Recommendations only appear AFTER contact details submitted (Digital Atelier spec)
  - Lead data format: `{ firstName, email, phone, contactMethod? }`

  **Acceptance Criteria**:

  ```
  Scenario: Form validates and submits correctly
    Tool: Playwright
    Preconditions: Navigate to Step 7
    Steps:
      1. Leave all fields empty, click submit
      2. Assert validation errors appear (at least for required fields)
      3. Fill: Prenume="Maria", Email="maria@test.com", Telefon="+40721123456"
      4. Click "Descoperă selecția mea Zestal"
      5. Assert transition to loading screen (step 8)
    Expected Result: Validation blocks empty submit, filled form advances
    Failure Indicators: Form submits empty, no validation feedback, doesn't advance
    Evidence: .sisyphus/evidence/task-14-lead-form.png

  Scenario: Lead data saved to localStorage
    Tool: Playwright
    Preconditions: Form submitted successfully
    Steps:
      1. After submit, check localStorage for key starting with "zestal_lead_"
      2. Parse the stored JSON
      3. Assert it contains firstName="Maria", email="maria@test.com"
    Expected Result: Lead data persisted in localStorage with timestamp key
    Failure Indicators: No localStorage entry, wrong data shape
    Evidence: .sisyphus/evidence/task-14-lead-storage.txt

  Scenario: Invalid email rejected
    Tool: Playwright
    Steps:
      1. Fill Prenume="Test", Email="not-an-email", Telefon="+40721123456"
      2. Click submit
      3. Assert email field shows error state
      4. Assert form does NOT advance
    Expected Result: Invalid email blocked with visual feedback
    Evidence: .sisyphus/evidence/task-14-lead-invalid.png
  ```

  **Commit**: YES
  - Message: `feat(lead): add lead capture form (Step 7) with validation and localStorage`
  - Files: `src/components/steps/Step7LeadCapture.tsx`
  - Pre-commit: `npm run build`

- [x] 15. Recommendation Engine

  **What to do**:
  - Create `src/engine/recommend.ts`:
    - Export function: `getRecommendations(selections: UserSelections, dresses: Dress[]): Recommendation[]`
    - Rule-based matching logic:
      1. For each dress, calculate a match score (0-100) based on tag overlap:
         - `event_type` match: +30 points if dress.tags.eventTypes includes user's event_type
         - `style_primary` match: +20 points, `style_secondary` match: +10 points
         - `silhouette_preference` match: +20 points
         - `structure_preference` match: +10 points
         - `detail_elements` match: +2 points per matching detail (max +10)
      2. Generate match reasons in Romanian for each scoring factor that matched
      3. Sort dresses by score descending
      4. Return top 3 as `Recommendation[]` with `matchPercentage` (the score) and `matchReasons`
      5. If fewer than 3 dresses match above 30%, still return 3 (include best available with lower scores)
    - Handle edge cases: empty selections, no matching dresses (return top 3 by most partial matches)
  - Create `src/engine/index.ts` barrel export
  - Lead scoring helper (separate export): `getLeadPriority(selections, leadData): 'high' | 'medium' | 'low'`
    - High: bespoke + showroom + (gala/opera event)
    - Medium: made-to-measure OR showroom
    - Low: everything else

  **Must NOT do**:
  - NO ML or AI-based matching — pure rule-based
  - NO external API calls — all local computation
  - NO reference to "algorithm" or "AI" in code comments either — use "curation logic" or "styling engine"

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Business logic requiring careful scoring design and edge case handling
  - **Skills**: [`typescript-expert`]
    - `typescript-expert`: Type-safe function signatures, proper generics

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 14, 16, 17)
  - **Blocks**: Tasks 16, 18, 20 (reveal page, integration, tests)
  - **Blocked By**: Tasks 3, 4 (types and dress data)

  **References**:
  - Types: `UserSelections`, `Dress`, `Recommendation` from `src/types/`
  - Dress data: `src/data/dresses.ts`
  - Scoring weights: event_type=30, style_primary=20, style_secondary=10, silhouette=20, structure=10, details=2each (max 10)
  - Lead scoring: from Digital Atelier PDF "Lead Scoring" section
  - Output: 3 recommendations with matchPercentage and matchReasons[]

  **Acceptance Criteria**:

  ```
  Scenario: Engine returns 3 recommendations sorted by score
    Tool: Bash
    Preconditions: Engine and dress data exist
    Steps:
      1. Create test script: import getRecommendations and dresses
      2. Call with sample selections: { event_type: 'opera', style_primary: 'elegant_regal', silhouette_preference: 'structured_couture', structure_preference: 'structured_sculptural', detail_elements: ['embroidery'] }
      3. Assert result is array of length 3
      4. Assert result[0].matchPercentage >= result[1].matchPercentage >= result[2].matchPercentage
      5. Assert each result has matchReasons array with at least 1 reason
    Expected Result: 3 recommendations, descending score order, each with reasons
    Failure Indicators: Wrong count, unsorted, missing reasons
    Evidence: .sisyphus/evidence/task-15-engine-basic.txt

  Scenario: Engine handles minimal selections gracefully
    Tool: Bash
    Steps:
      1. Call with only event_type set (all other fields empty/undefined)
      2. Assert still returns 3 recommendations (may have lower scores)
      3. Assert no runtime errors
    Expected Result: Graceful degradation with partial input
    Failure Indicators: Runtime error, empty result, crash
    Evidence: .sisyphus/evidence/task-15-engine-minimal.txt

  Scenario: Lead priority scoring works
    Tool: Bash
    Steps:
      1. Call getLeadPriority with bespoke + showroom + opera → expect 'high'
      2. Call with made_to_measure + online → expect 'medium'
      3. Call with adjusted + remote + restaurant → expect 'low'
    Expected Result: Priority levels match business rules
    Evidence: .sisyphus/evidence/task-15-lead-priority.txt
  ```

  **Commit**: YES
  - Message: `feat(engine): add rule-based recommendation engine with lead scoring`
  - Files: `src/engine/recommend.ts, src/engine/index.ts`
  - Pre-commit: `npx tsc --noEmit`

- [x] 16. Recommendation Reveal Page

  **What to do**:
  - Create `src/components/Recommendation.tsx`:
    - Title: "Propunerea ta de styling Zestal" (centered, Cormorant Garamond)
    - Display 3 recommended dresses in elegant card layout:
      - Each card: dress image (placeholder), dress name, collection, match percentage as elegant badge, brief description, outfit composition
      - Match percentage displayed as "92% compatibilitate" with mint accent
      - Match reasons shown as subtle tags below each card
    - Cards layout: horizontal row on desktop (3 columns), stacked on mobile
    - Primary CTA at bottom: "Programează-te în showroom" — large, prominent, black bg, mint hover
      - Links to `#programare` (placeholder URL)
    - Secondary CTA: "Explorează colecția completă" — text link style, underneath
      - Links to `#colectie` (placeholder URL)
    - Subtle Framer Motion entrance: cards stagger in from bottom (0.2s delay each)
    - User's name displayed: "Maria, iată propunerea ta de styling" (using stored firstName)

  **Must NOT do**:
  - NO "algorithm" or "AI" language — use "atelierul Zestal" framing
  - NO aggressive pricing display
  - NO "Buy Now" style CTAs — "Programează-te" (Book appointment) is the action

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: High-impact visual page with animations and brand compliance
  - **Skills**: [`react-patterns`, `tailwind-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 15 engine is done)
  - **Parallel Group**: Wave 3 (with Tasks 14, 15, 17)
  - **Blocks**: Task 18 (integration)
  - **Blocked By**: Tasks 2, 4, 15 (design system, dress data, recommendation engine)

  **References**:
  - Title: "Propunerea ta de styling Zestal"
  - Primary CTA: "Programează-te în showroom" → "Rezervă sesiunea ta de styling"
  - Secondary CTA: "Explorează colecția completă"
  - Personalization: Use firstName from store's leadData
  - Recommendation data: `Recommendation[]` from store (set by engine in Task 15)
  - Staggered animation: Framer Motion `staggerChildren: 0.2`

  **Acceptance Criteria**:

  ```
  Scenario: Reveal page shows 3 dress recommendations
    Tool: Playwright
    Preconditions: Full flow completed, recommendations in store
    Steps:
      1. Navigate to reveal page (step 9)
      2. Assert title "Propunerea ta de styling" visible
      3. Count recommendation cards — expect 3
      4. Assert each card shows dress name, match percentage, and description
      5. Assert "Programează-te în showroom" CTA visible
      6. Assert "Explorează colecția completă" secondary link visible
      7. Screenshot
    Expected Result: 3 dress cards with match %, both CTAs visible, elegant layout
    Failure Indicators: Wrong card count, missing CTAs, broken layout
    Evidence: .sisyphus/evidence/task-16-reveal.png

  Scenario: Personalized greeting uses user's name
    Tool: Playwright
    Steps:
      1. After submitting lead form with firstName="Maria"
      2. On reveal page, assert text containing "Maria" is visible
    Expected Result: Page shows personalized greeting with user's first name
    Evidence: .sisyphus/evidence/task-16-reveal-name.png
  ```

  **Commit**: YES
  - Message: `feat(reveal): add recommendation reveal page with 3 curated looks and CTAs`
  - Files: `src/components/Recommendation.tsx`
  - Pre-commit: `npm run build`

- [x] 17. Loading Transition Animation

  **What to do**:
  - Create `src/components/LoadingTransition.tsx`:
    - Full-screen overlay/page shown for 2-3 seconds after lead form submit
    - Message: "Pregătim propunerea ta de styling Zestal…" (centered, Cormorant Garamond)
    - Elegant loading indicator: NOT a spinner. Use one of:
      - Pulsing ZESTAL text
      - Three elegant dots animating
      - Subtle fade-in/out of the message text
      - Minimal progress line animating across screen
    - Background: solid black
    - After 2.5s timeout: automatically advance to reveal page (step 9)
    - During this time, call `getRecommendations()` with current selections and set results in store

  **Must NOT do**:
  - NO generic spinner — luxury brand, not a loading screen
  - NO progress percentage — keep it mysterious and premium
  - NO "Loading..." text — use the Romanian brand-specific message

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Animation design for premium brand feel
  - **Skills**: [`react-patterns`]

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 3 (with Tasks 14, 15, 16)
  - **Blocks**: Task 18 (integration)
  - **Blocked By**: Tasks 2, 7 (design system, layout)

  **References**:
  - Message: "Pregătim propunerea ta de styling Zestal…" from Digital Atelier PDF
  - Duration: 2-3 seconds (spec says 2-3 sec)
  - Premium feel: Framer Motion for text animation
  - After transition: call `getRecommendations()` and `setRecommendations()` on store

  **Acceptance Criteria**:

  ```
  Scenario: Loading transition displays and auto-advances
    Tool: Playwright
    Preconditions: Lead form submitted, arrived at loading screen
    Steps:
      1. Assert "Pregătim propunerea ta" text is visible
      2. Assert background is black
      3. Wait 3 seconds
      4. Assert loading screen is gone
      5. Assert reveal page (recommendations) is now visible
    Expected Result: 2-3 second elegant transition, then auto-advance to reveal
    Failure Indicators: Stuck on loading, instant skip, no animation
    Evidence: .sisyphus/evidence/task-17-loading.png

  Scenario: No generic spinner visible
    Tool: Playwright
    Steps:
      1. On loading screen, search for any element with role="progressbar" or class containing "spinner"
      2. Assert none found
    Expected Result: No spinner elements — premium animation only
    Evidence: .sisyphus/evidence/task-17-no-spinner.txt
  ```

  **Commit**: YES
  - Message: `feat(transition): add elegant loading transition between lead capture and reveal`
  - Files: `src/components/LoadingTransition.tsx`
  - Pre-commit: `npm run build`

### Wave 4 — Integration + Polish + Deploy

- [x] 18. Full Flow Integration + Routing

  **What to do**:
  - Update `src/App.tsx` to orchestrate the full flow:
    - Read `currentStep` from Zustand store
    - Render the correct component based on step:
      - 0 → Welcome
      - 1 → Step1Occasion
      - 2 → Step2StyleMood
      - 3 → Step3Silhouette
      - 4 → Step4Structure
      - 5 → Step5Details
      - 6 → Step6Personalization
      - 7 → Step7LeadCapture
      - 8 → LoadingTransition
      - 9 → Recommendation
    - Wrap step transitions in Framer Motion `AnimatePresence` with `mode="wait"` for smooth crossfades
    - NO React Router — use Zustand step state for "routing" (SPA, single page)
    - Ensure the recommendation engine is called during LoadingTransition (step 8):
      - Import `getRecommendations` from engine
      - Import `dresses` from data
      - Call `setRecommendations(getRecommendations(selections, dresses))` in store
  - Update `src/main.tsx` to render App with proper structure
  - Ensure back navigation works across all steps (browser back button NOT required — only in-app back)
  - Test the entire flow end-to-end: Welcome → Steps 1-6 → Lead Capture → Loading → Reveal

  **Must NOT do**:
  - NO React Router or URL-based routing — step state only
  - NO page reload between steps
  - NO skipping the loading transition

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Integration of all components, flow logic, state coordination
  - **Skills**: [`react-patterns`, `senior-frontend`]
    - `react-patterns`: AnimatePresence, component switching patterns
    - `senior-frontend`: Full application wiring expertise

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on all prior tasks)
  - **Parallel Group**: Wave 4 — sequential start
  - **Blocks**: Tasks 19-22 (all polish tasks)
  - **Blocked By**: Tasks 6-17 (ALL components must exist)

  **References**:
  - All components: Welcome, Step1-6, Step7LeadCapture, LoadingTransition, Recommendation
  - Store: `currentStep`, all navigation and setter actions
  - Engine: `getRecommendations()` from `src/engine/recommend.ts`
  - Data: `dresses` from `src/data/dresses.ts`
  - AnimatePresence: Framer Motion `mode="wait"` for exit-before-enter

  **Acceptance Criteria**:

  ```
  Scenario: Complete flow from Welcome to Reveal
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Navigate to localhost:5173
      2. Assert Welcome screen visible
      3. Click CTA to start
      4. Step 1: select "Operă", click Continuă
      5. Step 2: select "Elegant & regal", click Continuă
      6. Step 3: select "Couture structurată", click Continuă
      7. Step 4: select "Structurată & sculpturală", click Continuă
      8. Step 5: select "Broderii" + "Brâu", click Continuă
      9. Step 6: select "Bespoke design" + "Showroom", click Continuă
      10. Step 7: fill Prenume="Elena", Email="elena@test.com", Telefon="+40721000000", click submit
      11. Assert loading transition appears with "Pregătim propunerea"
      12. Wait 3s
      13. Assert recommendation reveal page shows 3 dress cards
      14. Assert "Programează-te în showroom" CTA visible
      15. Screenshot each major step
    Expected Result: Full flow completes without errors, all transitions smooth
    Failure Indicators: Any step fails to render, transition breaks, recommendations missing
    Evidence: .sisyphus/evidence/task-18-full-flow.png

  Scenario: Back navigation works through all steps
    Tool: Playwright
    Steps:
      1. Navigate to Step 4
      2. Click "Înapoi" — assert Step 3 visible
      3. Click "Înapoi" — assert Step 2 visible
      4. Previous selections should be preserved (cards still selected)
    Expected Result: Back nav works, selections preserved
    Evidence: .sisyphus/evidence/task-18-back-nav.png
  ```

  **Commit**: YES
  - Message: `feat(integration): wire complete flow with AnimatePresence transitions`
  - Files: `src/App.tsx, src/main.tsx`
  - Pre-commit: `npm run build`

- [x] 19. Responsive Adaptation (Mobile)

  **What to do**:
  - Review and adapt ALL components for mobile (320px — 768px):
    - Welcome: stack layout, smaller heading, CTA fills width
    - Step cards: 2 columns on mobile (instead of 4), smaller card size
    - Step 5 sections: single column stack
    - Step 6: stack all sections vertically
    - Lead capture form: full-width inputs, larger tap targets (min 44px)
    - Recommendation cards: stack vertically (1 column), full-width cards
    - Progress bar: stays at bottom, same behavior
    - Navigation buttons: full-width on mobile, stacked if needed
  - Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`)
  - Test at breakpoints: 320px, 375px, 768px, 1024px, 1440px
  - Ensure no horizontal overflow on any screen size
  - Ensure touch targets are at least 44×44px for accessibility

  **Must NOT do**:
  - NO hiding content on mobile — all info must remain accessible
  - NO separate mobile components — use responsive CSS only
  - NO horizontal scrolling

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Responsive design across breakpoints
  - **Skills**: [`tailwind-patterns`, `senior-frontend`]

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 18)
  - **Parallel Group**: Wave 4 (with Tasks 20, 21, 22)
  - **Blocks**: Final verification
  - **Blocked By**: Task 18 (integration must be complete)

  **References**:
  - Interview decision: desktop-first, adapt to mobile
  - Tailwind breakpoints: sm=640px, md=768px, lg=1024px
  - Touch target minimum: 44×44px (WCAG)
  - Digital Atelier spec: mobile must work

  **Acceptance Criteria**:

  ```
  Scenario: Mobile layout at 375px width
    Tool: Playwright
    Preconditions: Dev server running
    Steps:
      1. Set viewport to 375×812 (iPhone SE)
      2. Navigate through full flow
      3. At Step 1: assert cards are 2 columns (not 4)
      4. At Step 7: assert inputs are full-width
      5. At Reveal: assert cards are stacked vertically
      6. Assert no horizontal scrollbar at any point
      7. Screenshot each step at mobile size
    Expected Result: All steps render correctly at 375px, no overflow
    Failure Indicators: Horizontal scroll, cards too small, text overflow
    Evidence: .sisyphus/evidence/task-19-mobile-375.png

  Scenario: Desktop layout at 1440px width
    Tool: Playwright
    Steps:
      1. Set viewport to 1440×900
      2. Navigate through flow
      3. Assert Step 1 cards are 4 columns
      4. Assert Reveal cards are 3 columns
    Expected Result: Desktop layout uses wider grid
    Evidence: .sisyphus/evidence/task-19-desktop-1440.png
  ```

  **Commit**: YES
  - Message: `feat(responsive): add mobile responsive adaptation for all components`
  - Files: Various component files
  - Pre-commit: `npm run build`

- [x] 20. Vitest Setup + Critical Path Tests

  **What to do**:
  - Configure Vitest in `vite.config.ts`:
    - Add `test` config: environment = 'jsdom', globals = true, setupFiles
    - Create `src/test/setup.ts` with @testing-library/jest-dom matchers
  - Create test files:
    - `src/engine/__tests__/recommend.test.ts`:
      - Test: returns exactly 3 recommendations
      - Test: recommendations sorted by match percentage descending
      - Test: opera + elegant_regal selections match opera-tagged dresses highest
      - Test: handles empty/partial selections without crashing
      - Test: match reasons are in Romanian and non-empty
      - Test: lead priority returns 'high' for bespoke + showroom + opera
    - `src/store/__tests__/useAtelierStore.test.ts`:
      - Test: initial state is correct (currentStep=0, empty selections)
      - Test: nextStep/prevStep navigation
      - Test: setSelection updates state correctly
      - Test: setLeadData saves to store AND localStorage
      - Test: reset clears all state
  - Add `"test": "vitest run"` to package.json scripts

  **Must NOT do**:
  - NO testing UI components (too complex for MVP — Playwright handles that in QA)
  - NO snapshot tests
  - NO mocking external APIs (there are none)

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: Test design requires understanding of business logic
  - **Skills**: [`javascript-testing-patterns`]
    - `javascript-testing-patterns`: Vitest patterns, assertion strategies

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 18)
  - **Parallel Group**: Wave 4 (with Tasks 19, 21, 22)
  - **Blocks**: Final verification
  - **Blocked By**: Tasks 15, 18 (engine and integration must exist)

  **References**:
  - Engine: `src/engine/recommend.ts` — `getRecommendations()`, `getLeadPriority()`
  - Store: `src/store/useAtelierStore.ts`
  - Types: `src/types/`
  - Vitest docs: https://vitest.dev/config/

  **Acceptance Criteria**:

  ```
  Scenario: All tests pass
    Tool: Bash
    Steps:
      1. Run `npx vitest run`
      2. Assert exit code 0
      3. Assert all test suites pass
    Expected Result: All tests green, 0 failures
    Failure Indicators: Any test failure, configuration error
    Evidence: .sisyphus/evidence/task-20-tests.txt

  Scenario: Engine tests cover edge cases
    Tool: Bash
    Steps:
      1. Run `npx vitest run src/engine`
      2. Assert at least 6 tests pass for engine
    Expected Result: Engine has comprehensive test coverage
    Evidence: .sisyphus/evidence/task-20-engine-tests.txt
  ```

  **Commit**: YES
  - Message: `test(engine,store): add Vitest setup and critical path tests`
  - Files: `vite.config.ts, src/test/setup.ts, src/engine/__tests__/recommend.test.ts, src/store/__tests__/useAtelierStore.test.ts`
  - Pre-commit: `npx vitest run`

- [x] 21. Vercel Deployment Config + Deploy

  **What to do**:
  - Create `vercel.json`:
    ```json
    {
      "buildCommand": "npm run build",
      "outputDirectory": "dist",
      "framework": "vite",
      "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
    }
    ```
  - Verify `npm run build` produces correct output in `dist/`
  - Add `.gitignore` with: node_modules, dist, .env, .sisyphus/evidence/
  - Initialize git: `git init && git add . && git commit -m "initial commit"`
  - Test Vercel CLI deployment: `npx vercel --prod` (if Vercel CLI available) OR just verify build output is correct for manual Vercel connect
  - Ensure index.html has proper meta tags:
    - `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
    - `<meta name="description" content="ZESTAL Digital Atelier — Descoperă-ți stilul Zestal">`
    - Open Graph tags for social sharing (og:title, og:description)

  **Must NOT do**:
  - NO complex Vercel config — minimal setup
  - NO environment variables needed (no backend)
  - NO custom domains (user handles that)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Standard Vercel deployment, well-documented
  - **Skills**: [`vercel-deployment`]

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 18)
  - **Parallel Group**: Wave 4 (with Tasks 19, 20, 22)
  - **Blocks**: Final verification
  - **Blocked By**: Task 18 (need complete app to deploy)

  **References**:
  - Vercel Vite deployment: https://vercel.com/docs/frameworks/vite
  - SPA rewrite rule: catch-all to index.html
  - Build output: `dist/` directory

  **Acceptance Criteria**:

  ```
  Scenario: Build succeeds and output is deployable
    Tool: Bash
    Steps:
      1. Run `npm run build`
      2. Assert `dist/index.html` exists
      3. Assert `dist/assets/` contains .js and .css files
      4. Verify vercel.json exists with correct config
    Expected Result: Clean build output ready for Vercel
    Failure Indicators: Build fails, missing output files
    Evidence: .sisyphus/evidence/task-21-build.txt

  Scenario: Git repo initialized with clean history
    Tool: Bash
    Steps:
      1. Assert `.git` directory exists
      2. Run `git log --oneline` — assert at least 1 commit
      3. Assert `node_modules` is NOT tracked (in .gitignore)
    Expected Result: Clean git repo ready for Vercel connect
    Evidence: .sisyphus/evidence/task-21-git.txt
  ```

  **Commit**: YES
  - Message: `chore(deploy): add Vercel config, meta tags, and git initialization`
  - Files: `vercel.json, .gitignore, index.html`
  - Pre-commit: `npm run build`

- [x] 22. Accessibility & SEO Meta

  **What to do**:
  - Add ARIA attributes to interactive elements across all components:
    - Cards: `role="radio"` (single select) or `role="checkbox"` (multi-select), `aria-checked`, `aria-label`
    - Progress bar: `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label="Progres styling"`
    - Form inputs: proper `<label>` elements, `aria-required`, `aria-invalid` for validation
    - Step transitions: `aria-live="polite"` on content area for screen reader announcements
    - Buttons: descriptive `aria-label` where text alone is insufficient
  - Add focus management:
    - On step change, focus moves to step title (for keyboard/screen reader users)
    - Focus ring visible on keyboard navigation (`:focus-visible` only, not on click)
  - SEO meta in `index.html`:
    - Structured data (JSON-LD): LocalBusiness or Organization type for ZESTAL
    - Canonical URL placeholder
    - Language: `<html lang="ro">`
  - Color contrast: verify all text meets WCAG AA contrast ratio (black on white = ✓, white on black = ✓, mint text needs verification)

  **Must NOT do**:
  - NO over-engineering ARIA — only where needed
  - NO focus trapping (not a modal)
  - NO skip navigation link (single-page flow, not multi-section)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Additive changes to existing components
  - **Skills**: [`fixing-accessibility`]
    - `fixing-accessibility`: ARIA patterns, focus management, WCAG compliance

  **Parallelization**:
  - **Can Run In Parallel**: YES (after Task 18)
  - **Parallel Group**: Wave 4 (with Tasks 19, 20, 21)
  - **Blocks**: Final verification
  - **Blocked By**: Task 18 (all components must exist)

  **References**:
  - WCAG 2.1 AA guidelines
  - Card ARIA: `role="radio"` for single-select, `role="checkbox"` for multi-select
  - Progress bar ARIA: `role="progressbar"` with value attributes
  - Form a11y: label association, required markers, error announcements

  **Acceptance Criteria**:

  ```
  Scenario: ARIA attributes present on interactive elements
    Tool: Playwright
    Preconditions: Full app running
    Steps:
      1. At Step 1: assert cards have role="radio" and aria-checked attributes
      2. At Step 5: assert cards have role="checkbox"
      3. Assert progress bar has role="progressbar" and aria-valuenow
      4. At Step 7: assert form inputs have associated labels
    Expected Result: All interactive elements have proper ARIA
    Failure Indicators: Missing roles, missing aria attributes
    Evidence: .sisyphus/evidence/task-22-aria.txt

  Scenario: Keyboard navigation works
    Tool: Playwright
    Steps:
      1. Press Tab to navigate through Step 1 cards
      2. Assert focus ring visible on focused card
      3. Press Enter/Space on focused card — assert selection
    Expected Result: Full keyboard operability
    Evidence: .sisyphus/evidence/task-22-keyboard.png
  ```

  **Commit**: YES
  - Message: `feat(a11y): add accessibility attributes and SEO meta tags`
  - Files: Various component files, index.html
  - Pre-commit: `npm run build`

---

## Final Verification Wave

> 4 review agents run in PARALLEL. ALL must APPROVE. Rejection → fix → re-run.

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read file, check DOM). For each "Must NOT Have": search codebase for forbidden patterns — reject with file:line if found. Check evidence files exist in `.sisyphus/evidence/`. Compare deliverables against plan.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  Run `npx tsc --noEmit` + linter + `npx vitest run`. Review all changed files for: `as any`/`@ts-ignore`, empty catches, console.log in prod, commented-out code, unused imports. Check for AI slop: excessive comments, over-abstraction, generic names.
  Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [N pass/N fail] | Files [N clean/N issues] | VERDICT`

- [ ] F3. **Real QA — Playwright Full Flow** — `unspecified-high` (+ `playwright` skill)
  Start dev server. Navigate through entire flow: Welcome → Step 1-6 → Lead Capture → Recommendation. Verify every step renders correctly, selections work, progress bar fills, animations play, recommendations appear. Test edge cases: back navigation, re-selection, empty form submission. Save screenshots for every step to `.sisyphus/evidence/final-qa/`.
  Output: `Steps [8/8 pass] | Interactions [N/N] | Edge Cases [N tested] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  For each task: read "What to do", read actual code. Verify 1:1 — everything in spec was built, nothing beyond spec was built. Check "Must NOT Have" compliance: search for AI/algorithm references, dropdown elements, quiz-like UI. Flag any unaccounted changes.
  Output: `Tasks [N/N compliant] | Guardrails [N/N clean] | Unaccounted [CLEAN/N files] | VERDICT`

---

## Commit Strategy

| Wave | Commit | Message | Files |
|------|--------|---------|-------|
| 1 | 1 | `chore(init): scaffold Vite + React + TS + Tailwind project` | package.json, vite.config.ts, tsconfig.json, tailwind.config.ts, index.html |
| 1 | 2 | `feat(design): add brand design system tokens and custom fonts` | tailwind.config.ts, src/styles/, public/fonts/ |
| 1 | 3 | `feat(types): add TypeScript types and dress catalog data` | src/types/, src/data/dresses.ts |
| 1 | 4 | `feat(store): add Zustand step flow store` | src/store/ |
| 2 | 5 | `feat(welcome): add hero/welcome landing screen` | src/components/Welcome.tsx |
| 2 | 6 | `feat(layout): add step layout shell with progress bar` | src/components/StepLayout.tsx, src/components/ProgressBar.tsx |
| 2 | 7 | `feat(steps): add Steps 1-6 components` | src/components/steps/ |
| 3 | 8 | `feat(lead): add lead capture form (Step 7)` | src/components/LeadCapture.tsx |
| 3 | 9 | `feat(engine): add rule-based recommendation engine` | src/engine/recommend.ts |
| 3 | 10 | `feat(reveal): add recommendation reveal page with transition` | src/components/Recommendation.tsx, src/components/LoadingTransition.tsx |
| 4 | 11 | `feat(integration): wire full flow with routing` | src/App.tsx, src/main.tsx |
| 4 | 12 | `feat(responsive): add mobile responsive adaptation` | various component files |
| 4 | 13 | `test(engine): add Vitest tests for recommendation engine and flow` | src/__tests__/ |
| 4 | 14 | `chore(deploy): configure Vercel deployment` | vercel.json |
| 4 | 15 | `feat(a11y): add accessibility attributes and SEO meta` | index.html, various |

---

## Success Criteria

### Verification Commands
```bash
npm run build          # Expected: Build succeeds with 0 errors
npm run dev            # Expected: Dev server starts on localhost
npx tsc --noEmit       # Expected: 0 TypeScript errors
npx vitest run         # Expected: All tests pass
```

### Final Checklist
- [ ] All 6 steps render with visual image cards
- [ ] Progress bar fills from ~16% to 100% across steps
- [ ] Lead capture form validates and saves to localStorage
- [ ] 3 recommendations shown with match percentages
- [ ] "Programează-te în showroom" CTA visible on recommendation page
- [ ] Custom ZESTAL fonts load (fallback to Cormorant Garamond/Roboto)
- [ ] Brand colors: Black 60%, White 30%, Mint 10%
- [ ] All UI copy in Romanian
- [ ] No references to AI/algorithm in UI
- [ ] No dropdown selects in any step
- [ ] Smooth Framer Motion animations between steps
- [ ] Responsive on mobile (320px+)
- [ ] Vercel deployment succeeds
