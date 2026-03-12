# Learnings — Zestal Lead Magnet

## [2026-03-12] Project Initialized
- Project root: /Users/armin/Desktop/zestal-lead-magnet/
- No git repo, no package.json — greenfield
- PDFs already extracted into plan
- Tailwind CSS v4 uses @tailwindcss/vite plugin (NOT PostCSS), @theme directive in CSS
- Custom ZESTAL fonts not yet available — use Google Fonts fallbacks (Cormorant Garamond + Roboto)
- Step numbering: 0=Welcome, 1-6=Steps, 7=LeadCapture, 8=Loading, 9=Reveal

## [2026-03-12] Vite + React + TypeScript Scaffolding Complete

### Setup Process
- Used `npm create vite@latest` in temp directory, then copied files to preserve PDFs and .sisyphus/
- Installed production deps: tailwindcss, @tailwindcss/vite, framer-motion, zustand
- Installed dev deps: vitest, @testing-library/react, @testing-library/jest-dom, jsdom, @playwright/test

### Configuration
- vite.config.ts: Added @tailwindcss/vite plugin (Tailwind v4 uses Vite plugin, NOT PostCSS)
- src/styles/main.css: Single line `@import "tailwindcss";` (replaces old @tailwind directives)
- index.html: lang="ro", title="ZESTAL — Digital Atelier", Google Fonts (Cormorant Garamond + Roboto)
- src/main.tsx: Updated to import './styles/main.css'

### Directory Structure Created
- src/components/{steps,ui}/ — Component organization
- src/{data,engine,store,types}/ — Feature modules
- public/fonts/ — Custom fonts (with .gitkeep)
- src/styles/ — CSS files

### Build & Dev Verification
- `npm run build` ✓ Succeeds (193.91 kB JS, 7.57 kB CSS gzipped)
- `npm run dev` ✓ Starts on http://localhost:5173/
- No TypeScript errors
- All dependencies installed (271 packages total)

### Key Decisions
- Tailwind v4 @tailwindcss/vite plugin is the modern approach (no tailwind.config.js needed)
- Google Fonts used as fallback until custom ZESTAL fonts are available
- Zustand for state management (lightweight, no boilerplate)
- Framer Motion for animations (already installed)
- Vitest + Testing Library for testing infrastructure


## [2026-03-12] Design System (Task 2) Complete

### Files Created
- `src/styles/design-tokens.css` — CSS custom properties for colors, fonts, spacing, radius, transitions, shadows
- `src/styles/typography.css` — Heading (h1-h3) and body text styles using design tokens
- `src/styles/main.css` — Updated with @import for tokens + typography, @theme directive for Tailwind v4
- `src/components/ui/Button.tsx` — 3 variants (primary/secondary/ghost), 3 sizes (sm/md/lg)
- `src/components/ui/Card.tsx` — Selection card with selected state, checkmark, keyboard a11y
- `src/components/ui/index.ts` — Barrel export

### Key Learnings
- TypeScript `verbatimModuleSyntax` is enabled in tsconfig — must use `import type` for type-only imports
- Tailwind v4 @theme directive registers CSS custom properties as Tailwind utility classes (e.g. `bg-mint`, `text-gray-600`)
- Design tokens live in `:root` CSS variables; @theme mirrors them for Tailwind class generation
- Brand colors: Black (60%), White (30%), Mint #A1D6CA (10%) — strict ratio
- Cormorant Garamond: 400 + 400i ONLY (no bold); Roboto: 400 + 700 ONLY (no italic)
- Build output: 12.01 kB CSS (3.34 kB gzip), 193.91 kB JS (60.94 kB gzip)

## [2026-03-12] Zustand Store (Task 5) Complete
- Store shape: currentStep, selections, leadData, recommendations, isComplete
- Actions: nextStep (guarded at step 7), prevStep, goToStep, setSelection, setLeadData (localStorage), setRecommendations, reset
- localStorage key pattern: zestal_lead_{submittedAt}
- Zustand v5.0.11 — uses `create` from 'zustand' (no middleware needed for MVP)
- setSelection uses generic `<K extends keyof UserSelections>` for type-safe partial updates
- setLeadData wraps localStorage.setItem in try/catch for resilience
- setRecommendations also sets isComplete=true in same set() call
- Barrel export at src/store/index.ts re-exports useAtelierStore only
- Build output unchanged: 12.06 kB CSS, 193.91 kB JS (store tree-shaken until used)

## [2026-03-12] Welcome Screen (Task 6) Complete
- Framer Motion variants used for staggered entrance (containerVariants + itemVariants)
- `ease: 'easeOut'` must use `as const` to satisfy framer-motion's Easing type — plain string is not assignable
- `npx tsc --noEmit` passes but `tsc -b` (used by `npm run build`) runs stricter composite build — always verify with `npm run build`
- Button primary variant (bg-black text-white border-black) is invisible on black background — added `!border-white/20` for subtle visibility
- Store import from `'../store'` works via barrel export
- Build output unchanged: 13.09 kB CSS (3.56 kB gzip), 193.91 kB JS (60.94 kB gzip)

## [2026-03-12] StepLayout + ProgressBar (Task 7) Complete
- ProgressBar: fixed bottom, 2px height, white/10% track, mint fill, Framer Motion width animation
- StepLayout: top bar with step counter + ghost back button, children centered, ProgressBar at bottom
- Ghost Button on dark background: override with `!text-white/50 hover:!text-white/80 hover:!border-white/20`
- Step counter: Roboto, white/50%, text-xs, tracking-[0.3em], uppercase — matches editorial tone
- ProgressBar uses z-50 to stay above content; position fixed so it persists outside layout flow
- StepLayout does NOT use Framer Motion itself — each step component handles its own entrance animation
- Build output stable: 13.78 kB CSS (3.66 kB gzip), 193.91 kB JS (60.94 kB gzip)

## [2026-03-12] Step3Silhouette (Task 10) Complete
- Exact Step1Occasion pattern replicated — same imports, animation, Card/Button usage
- Grid: `grid-cols-2 gap-4 md:grid-cols-3` (5 items fit 2-col mobile / 3-col desktop)
- Store field: `selections.silhouette_preference` (Silhouette | undefined)
- Data source: `silhouetteOptions` from step-options.ts (5 items)
- Single-select toggle: clicking selected card deselects (sets undefined)
- Romanian heading with HTML entities: "Ce siluet&#259; te face s&#259; te sim&#539;i regin&#259;?"
- Build passes clean: 15.07 kB CSS (3.93 kB gzip), 193.91 kB JS (60.94 kB gzip)

## [2026-03-12] Step2StyleMood (Task) Complete
- Multi-select pattern: style_primary + style_secondary fields, up to 2 selections
- Selection logic order: deselect primary → deselect secondary → fill primary → fill secondary → no-op
- Helper `isSelected(value)` checks against both primary and secondary for Card's `selected` prop
- Hint text uses: Roboto, rgba(255,255,255,0.4), text-xs, tracking-widest, uppercase — between heading and grid
- Heading uses mb-2 (not mb-8) to make room for hint text; hint text uses mb-8
- Grid: 2-col mobile, 3-col desktop (vs Step1's 2-col/4-col) since only 5 options
- Button disabled when neither primarySelected nor secondarySelected: `disabled={!primarySelected && !secondarySelected}`
- HTML entities used for Romanian diacritics: &#259; (ă), &#226; (â)
- Build clean: zero TS errors, same output size

## [2026-03-12] Step4Structure (Task 11) Complete
- Exact clone of Step1Occasion pattern with substitutions: structureOptions, Structure type, structure_preference, stepNumber=4
- Heading: "Ce spui despre structura piesei?"
- 4 items → grid-cols-2 mobile / grid-cols-4 desktop works perfectly (1 row on desktop)
- No Romanian HTML entities needed in heading (no special chars requiring encoding)
- Build passes clean, zero changes to existing files

## [2026-03-12] Step5Details (Task 12) Complete
- First multi-sub-step component: useState<'details' | 'accessories'> for local sub-step tracking
- AnimatePresence mode="wait" wraps both sub-steps with key={subStep} for re-animation on transition
- Sub-step A (details): multi-select with no max — toggle in/out of array via filter/spread
- Sub-step B (accessories): single-select stored as single-element array (UserSelections field is `accessory_preferences: AccessoryPreference[]`, NOT singular)
- CRITICAL: Task spec said `accessory_preference` (singular) but actual UserSelections type uses `accessory_preferences` (plural, array) — always verify against user.ts, not just task spec
- Single-select on array field: store `[value]` or `[]`, read via `(array ?? [])[0]`
- Sub-step A "Continuă" advances to sub-step B (setSubStep), does NOT call nextStep
- Sub-step B "Continuă" calls nextStep() to advance to Step 6
- exit animation: `{ opacity: 0, y: -20 }` — slides up on exit, slides down on enter
- Grid layouts: 5 items → grid-cols-2/md:grid-cols-3; 4 items → grid-cols-2/md:grid-cols-4
- Build passes clean: 15.71 kB CSS (4.05 kB gzip), 193.91 kB JS (60.94 kB gzip)

## [2026-03-12] Step6Personalization (Task 13) Complete
- First multi-section single-screen step: 2 single-selects + 1 optional textarea on same screen
- Section headings: Cormorant Garamond, text-xl (not text-3xl like main step headings), mb-4
- Grid for 3 items: `grid-cols-1 gap-3 md:grid-cols-3` — stacks on mobile, row on desktop
- Stagger offset: Section A cards start at delay=0, Section B cards at delay=0.18 (0.06*3), textarea at 0.36
- Textarea styling: bg white/4%, border white/20%, Roboto, rounded, p-3, min-h-[80px], resize-none, outline-none
- Optional field label pattern: heading text + `<span style={{ color: 'rgba(255,255,255,0.4)' }}>(opțional)</span>`
- Button disabled requires BOTH selects: `disabled={!customizationSelected || !fittingSelected}`
- Romanian HTML entities: &#226; (â), &#259; (ă), &#238; (î), &#539; (ț), &#537; (ș)
- Step6 file has zero TS errors — concurrent Step5Details.tsx had pre-existing typo (accessory_preference vs accessory_preferences) that blocked full build
- setSelection for textarea: `setSelection('personalization_notes', e.target.value)` — store accepts string directly

## [2026-03-12] Step7LeadCapture (Task 14) Complete
- First form-based step: 3 required text inputs (firstName, email, phone) + optional contact method chips
- Store's `setLeadData` does NOT call `nextStep()` — must call `nextStep()` manually after `setLeadData()`
- `LeadData` type requires `submittedAt: string` — generate via `new Date().toISOString()` at submit time
- Store guard: `nextStep()` at step 7 requires `leadData` to be set — so `setLeadData()` MUST be called before `nextStep()`
- StepLayout has NO `canProceed`, `title`, or `subtitle` props — only `children`, `stepNumber`, `totalSteps?`, `showBack?`
- Form uses `<form onSubmit>` with `e.preventDefault()` for Enter-key submission support (a11y improvement over bare button onClick)
- Input focus state management: `focusedField` state + `onFocus`/`onBlur` handlers to toggle mint border color dynamically
- Inline styles can't target `::placeholder` — used Tailwind `placeholder:text-white/30` class alongside inline styles (no conflict since pseudo-element has separate specificity)
- Contact method chips: `<button type="button">` prevents form submission; toggle select/deselect via comparing current contactMethod value
- Validation clears per-field errors on input change (not just on resubmit) for responsive UX
- Error text color: `#f87171` (Tailwind red-400 equivalent) for inline error messages
- `import type { FormEvent } from 'react'` needed for form handler typing (React not in global scope with react-jsx transform)
- Stagger delays: fields at 0.1/0.18/0.26, chips at 0.34, submit button at 0.42 — 0.08s increments for smooth cascade
- totalSteps set to 7 (steps 1-7 are user-interactive; steps 8-9 are loading/reveal with no step counter) — note Steps 1-6 still default to totalSteps=6 (pre-existing inconsistency)
- Build output unchanged: 16.12 kB CSS (4.11 kB gzip), 193.91 kB JS (60.94 kB gzip) — step component tree-shaken until wired

## [2026-03-12] Recommendation Reveal Page (Task) Complete
- Full-page layout (no StepLayout) — step 9 is the final reveal, not a step in the wizard
- Type alias: `import type { Recommendation as RecommendationType }` to avoid naming conflict with the component export
- DressCard extracted as a private (non-exported) sub-component for card rendering — keeps main component focused
- Image placeholder: styled `<div>` with aspect-ratio 3/4, dark gradient bg, "ZESTAL" text in mint at 40% opacity — elegant, no broken `<img>`
- Match percentage badge: Roboto, mint color, text-xs, tracking-wider, uppercase — "X% compatibilitate"
- Match reasons: `<span>` pills with `border: 1px solid rgba(255,255,255,0.2)`, 9999px border-radius, Roboto text-xs
- Stagger animation: containerVariants with `staggerChildren: 0.2`, itemVariants with `y: 40 → 0` — separate headerVariants with `y: 20` for header text
- CTA section uses delayed entrance (`delay: 1.2`) to appear after cards finish animating in
- Button `!border-white/20` override needed (same as Welcome.tsx) since primary variant's black border is invisible on black bg
- Hover on mint: `hover:!bg-[var(--color-mint)]` uses arbitrary value syntax with CSS variable
- Reset button: `<button type="button">` with `onClick={reset}` — subtle white/20% text, no border, no background
- Null guard: returns `null` when `recommendations` is null or empty — handles pre-data state
- firstName fallback: `leadData?.firstName ?? ''` — graceful when leadData is null
- Build output: 17.11 kB CSS (4.28 kB gzip), 193.91 kB JS (60.94 kB gzip)

## App.tsx Flow Orchestrator (2026-03-12)
- `src/App.tsx` replaced from Vite template to full step orchestrator
- `src/App.css` deleted — no longer needed
- `main.tsx` already had correct imports (no `App.css` reference), no changes needed
- All 10 step components (0-9) wired via `stepComponents` Record mapping
- `AnimatePresence mode="wait"` + `motion.div key={currentStep}` provides crossfade transitions
- Store import: `useAtelierStore` from `'./store'` barrel — works correctly
- Build passes clean: `tsc -b && vite build` with 450 modules, zero errors
- No `import type` needed in App.tsx — all imports are value imports (components, functions)
